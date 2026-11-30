-- 1. Extend questions table for 3 sections + audio + drag-and-drop word bank
alter table public.questions
  add column if not exists section text not null default 'grammar'
    check (section in ('grammar', 'reading', 'listening')),
  add column if not exists question_type text not null default 'mcq'
    check (question_type in ('mcq', 'word_bank')),
  add column if not exists passage text,
  add column if not exists audio_url text,
  add column if not exists word_bank text[],
  add column if not exists correct_sentence text;

-- 2. Store structured answers + skill breakdown on quiz_attempts
alter table public.quiz_attempts
  add column if not exists answers jsonb;

-- 3. Replace submit_level_test RPC to grade both MCQ (option_id) and Word Bank (tokens[])
create or replace function public.submit_level_test(
  p_quiz_id uuid,
  p_answers jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_student_id uuid := auth.uid();
  v_total int := 0;
  v_score int := 0;
  v_pct numeric;
  v_level text;
begin
  if v_student_id is null then
    raise exception 'Not authenticated';
  end if;

  select count(*)
    into v_total
    from public.questions
   where quiz_id = p_quiz_id;

  if v_total = 0 then
    raise exception 'Test has no questions';
  end if;

  -- Count correct MCQ and Word Bank answers
  select count(*)
    into v_score
    from public.questions q
    join jsonb_array_elements(p_answers) ans
      on (ans->>'question_id')::uuid = q.id
   where q.quiz_id = p_quiz_id
     and (
       (
         q.question_type = 'mcq'
         and exists (
           select 1
             from public.options o
            where o.id = (ans->>'option_id')::uuid
              and o.question_id = q.id
              and o.is_correct = true
         )
       )
       or (
         q.question_type = 'word_bank'
         and lower(trim(regexp_replace(coalesce(ans->>'text_answer', ''), '\s+', ' ', 'g')))
           = lower(trim(regexp_replace(coalesce(q.correct_sentence, ''), '\s+', ' ', 'g')))
       )
     );

  v_pct := (v_score::numeric / v_total::numeric) * 100;

  if v_pct >= 80 then
    v_level := 'advanced';
  elsif v_pct >= 55 then
    v_level := 'intermediate';
  elsif v_pct >= 30 then
    v_level := 'elementary';
  else
    v_level := 'beginner';
  end if;

  insert into public.quiz_attempts (
    student_id,
    quiz_id,
    score,
    total,
    level_result,
    answers
  )
  values (
    v_student_id,
    p_quiz_id,
    v_score,
    v_total,
    v_level,
    p_answers
  );

  update public.profiles
     set level = v_level
   where id = v_student_id;

  return jsonb_build_object(
    'score', v_score,
    'total', v_total,
    'level', v_level
  );
end;
$$;
