import { cookies } from 'next/headers';

import { isLevel } from '@/features/level-test/levels';
import action from '@/lib/handlers/action';
import handleError from '@/lib/handlers/errors';
import { NotFoundError, throwPostgresError } from '@/lib/http-errors';
import { createClient } from '@/lib/supabase/server';
import { shuffle } from '@/lib/utils';
import type { ActionResponse, ErrorResponse } from '@/types/global';

const SECTION_ORDER: readonly TestSection[] = [
  'grammar',
  'reading',
  'listening',
];

const SECTION_LABELS: Record<TestSection, string> = {
  grammar: 'Grammar & Vocabulary',
  reading: 'Reading Comprehension',
  listening: 'Listening Comprehension',
};

function isSection(value: string | null | undefined): value is TestSection {
  return SECTION_ORDER.includes(value as TestSection);
}

function normalizeSentence(value: string) {
  return value.trim().replace(/\s+/g, ' ').toLowerCase();
}

export async function getPlacementTest(): Promise<
  ActionResponse<{
    quizId: string;
    questions: TestQuestion[];
    sectionGroups: QuestionSectionGroup[];
  }>
> {
  const validationResult = await action({ authorize: true });

  if (validationResult instanceof Error) {
    return handleError(validationResult) as ErrorResponse;
  }

  try {
    const supabase = createClient(await cookies());

    const { data, error } = await supabase
      .from('quizzes')
      .select(
        'id, questions(id, prompt, level, section, question_type, passage, audio_url, word_bank, position, options(id, text, position))',
      )
      .eq('is_active', true)
      .order('position', { referencedTable: 'questions', ascending: true })
      .order('position', {
        referencedTable: 'questions.options',
        ascending: true,
      })
      .limit(1)
      .maybeSingle();

    if (error) throwPostgresError(error, 'Test');
    if (!data) throw new NotFoundError('Test');

    const rawQuestions: TestQuestion[] = (data.questions ?? []).map(
      (question) => ({
        id: question.id,
        prompt: question.prompt,
        level: isLevel(question.level) ? question.level : 'beginner',
        section: isSection(question.section) ? question.section : 'grammar',
        questionType:
          question.question_type === 'word_bank' ? 'word_bank' : 'mcq',
        passage: question.passage ?? null,
        audioUrl: question.audio_url ?? null,
        wordBank: Array.isArray(question.word_bank)
          ? shuffle([...question.word_bank])
          : [],
        options: shuffle(
          (question.options ?? []).map((option) => ({
            id: option.id,
            text: option.text,
          })),
        ),
      }),
    );

    if (rawQuestions.length === 0) throw new NotFoundError('Test');

    const questions = [...rawQuestions].sort(
      (a, b) =>
        SECTION_ORDER.indexOf(a.section) - SECTION_ORDER.indexOf(b.section),
    );

    const sectionGroups: QuestionSectionGroup[] = SECTION_ORDER.map((sec) => ({
      section: sec,
      label: SECTION_LABELS[sec],
      items: questions
        .map((question, index) => ({ question, index }))
        .filter(({ question }) => question.section === sec),
    })).filter((group) => group.items.length > 0);

    return {
      success: true,
      data: { quizId: data.id, questions, sectionGroups },
    };
  } catch (error) {
    return handleError(error) as ErrorResponse;
  }
}

export async function getLatestAttempt(): Promise<
  ActionResponse<{
    score: number;
    total: number;
    level: string;
    previousLevel: string | null;
    completedAt: string;
    breakdown: SectionBreakdown[];
    materials: RecommendedMaterial[];
  }>
> {
  const validationResult = await action({ authorize: true });

  if (validationResult instanceof Error) {
    return handleError(validationResult) as ErrorResponse;
  }

  const { user } = validationResult;

  try {
    const supabase = createClient(await cookies());

    const { data: attempts, error } = await supabase
      .from('quiz_attempts')
      .select('id, quiz_id, score, total, level_result, answers, completed_at')
      .eq('student_id', user!.id)
      .order('completed_at', { ascending: false })
      .limit(2);

    if (error) throwPostgresError(error, 'Attempt');

    const latest = attempts?.[0];
    if (!latest) throw new NotFoundError('Attempt');

    const previous = attempts?.[1] ?? null;

    const [questionsRes, materialsRes] = await Promise.all([
      supabase
        .from('questions')
        .select(
          'id, section, question_type, correct_sentence, options(id, is_correct)',
        )
        .eq('quiz_id', latest.quiz_id),
      supabase
        .from('materials')
        .select('id, title, kind, level')
        .is('class_id', null)
        .eq('level', latest.level_result)
        .limit(3),
    ]);

    const answerList = Array.isArray(latest.answers)
      ? (latest.answers as {
          question_id: string;
          option_id?: string;
          text_answer?: string;
        }[])
      : [];

    const materials = (materialsRes.data ?? []) as RecommendedMaterial[];

    // Guard against legacy attempts taken before structured answers were stored
    if (
      questionsRes.error ||
      !questionsRes.data?.length ||
      answerList.length === 0
    ) {
      return {
        success: true,
        data: {
          score: latest.score,
          total: latest.total,
          level: latest.level_result,
          previousLevel: previous?.level_result ?? null,
          completedAt: latest.completed_at,
          breakdown: [],
          materials,
        },
      };
    }

    const answerMap = new Map(answerList.map((a) => [a.question_id, a]));
    const counts = new Map<TestSection, { correct: number; total: number }>();
    for (const sec of SECTION_ORDER) counts.set(sec, { correct: 0, total: 0 });

    for (const q of questionsRes.data) {
      const sec: TestSection = isSection(q.section) ? q.section : 'grammar';
      const bucket = counts.get(sec)!;
      bucket.total += 1;

      const ans = answerMap.get(q.id);
      if (!ans) continue;

      if (q.question_type === 'word_bank') {
        if (
          ans.text_answer &&
          q.correct_sentence &&
          normalizeSentence(ans.text_answer) ===
            normalizeSentence(q.correct_sentence)
        ) {
          bucket.correct += 1;
        }
      } else {
        const isRight = (q.options ?? []).some(
          (opt) => opt.id === ans.option_id && opt.is_correct,
        );
        if (isRight) bucket.correct += 1;
      }
    }

    const breakdown: SectionBreakdown[] = [];
    for (const sec of SECTION_ORDER) {
      const bucket = counts.get(sec)!;
      if (bucket.total > 0) {
        breakdown.push({
          section: sec,
          label: SECTION_LABELS[sec],
          ...bucket,
        });
      }
    }

    return {
      success: true,
      data: {
        score: latest.score,
        total: latest.total,
        level: latest.level_result,
        previousLevel: previous?.level_result ?? null,
        completedAt: latest.completed_at,
        breakdown,
        materials,
      },
    };
  } catch (error) {
    return handleError(error) as ErrorResponse;
  }
}
