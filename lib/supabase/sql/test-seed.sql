do $$
declare
  v_quiz_id uuid;
  v_q_id uuid;
begin
  -- Deactivate older placement quizzes
  update public.quizzes set is_active = false where is_active = true;

  -- Create the new 3-part placement quiz
  insert into public.quizzes (title, is_active)
  values ('English Placement Test (3-Part)', true)
  returning id into v_quiz_id;

  -- =========================================================================
  -- PART 1: GRAMMAR & VOCABULARY (Questions 1–14: MCQ + Word Bank)
  -- =========================================================================

  -- Q1 (A1 - MCQ)
  insert into public.questions (quiz_id, position, level, section, question_type, prompt)
  values (v_quiz_id, 1, 'beginner', 'grammar', 'mcq', 'She ___ from Baku, and she speaks three languages.')
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'is', true),
    (v_q_id, 2, 'are', false),
    (v_q_id, 3, 'am', false),
    (v_q_id, 4, 'be', false);

  -- Q2 (A1 - Word Bank)
  insert into public.questions (quiz_id, position, level, section, question_type, prompt, word_bank, correct_sentence)
  values (
    v_quiz_id, 2, 'beginner', 'grammar', 'word_bank',
    'Put the words in the right order to make a question.',
    array['you', 'Where', 'live', 'do', '?'],
    'Where do you live ?'
  );

  -- Q3 (A1 - MCQ)
  insert into public.questions (quiz_id, position, level, section, question_type, prompt)
  values (v_quiz_id, 3, 'beginner', 'grammar', 'mcq', 'We usually have dinner ___ seven o’clock in the evening.')
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'at', true),
    (v_q_id, 2, 'on', false),
    (v_q_id, 3, 'in', false),
    (v_q_id, 4, 'to', false);

  -- Q4 (A1 - Word Bank)
  insert into public.questions (quiz_id, position, level, section, question_type, prompt, word_bank, correct_sentence)
  values (
    v_quiz_id, 4, 'beginner', 'grammar', 'word_bank',
    'Build the sentence using all the words.',
    array['coffee', 'never', 'drinks', 'My', 'brother'],
    'My brother never drinks coffee'
  );

  -- Q5 (A2 - MCQ)
  insert into public.questions (quiz_id, position, level, section, question_type, prompt)
  values (v_quiz_id, 5, 'elementary', 'grammar', 'mcq', 'I ___ my keys yesterday morning and arrived late to work.')
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'lost', true),
    (v_q_id, 2, 'lose', false),
    (v_q_id, 3, 'have lose', false),
    (v_q_id, 4, 'was losing', false);

  -- Q6 (A2 - Word Bank)
  insert into public.questions (quiz_id, position, level, section, question_type, prompt, word_bank, correct_sentence)
  values (
    v_quiz_id, 6, 'elementary', 'grammar', 'word_bank',
    'Arrange the words to make a correct past-tense sentence.',
    array['went', 'the', 'We', 'cinema', 'last', 'to', 'night'],
    'We went to the cinema last night'
  );

  -- Q7 (A2 - MCQ)
  insert into public.questions (quiz_id, position, level, section, question_type, prompt)
  values (v_quiz_id, 7, 'elementary', 'grammar', 'mcq', 'This train is much ___ than the bus, so we will arrive earlier.')
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'faster', true),
    (v_q_id, 2, 'more fast', false),
    (v_q_id, 3, 'fastest', false),
    (v_q_id, 4, 'fast', false);

  -- Q8 (A2 - MCQ)
  insert into public.questions (quiz_id, position, level, section, question_type, prompt)
  values (v_quiz_id, 8, 'elementary', 'grammar', 'mcq', 'There isn’t ___ milk left in the fridge. Could you buy some?')
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'any', true),
    (v_q_id, 2, 'some', false),
    (v_q_id, 3, 'many', false),
    (v_q_id, 4, 'a few', false);

  -- Q9 (B1/B2 - MCQ)
  insert into public.questions (quiz_id, position, level, section, question_type, prompt)
  values (v_quiz_id, 9, 'intermediate', 'grammar', 'mcq', 'If I ___ more free time this weekend, I would help you paint the flat.')
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'had', true),
    (v_q_id, 2, 'have', false),
    (v_q_id, 3, 'would have', false),
    (v_q_id, 4, 'will have', false);

  -- Q10 (B1/B2 - Word Bank)
  insert into public.questions (quiz_id, position, level, section, question_type, prompt, word_bank, correct_sentence)
  values (
    v_quiz_id, 10, 'intermediate', 'grammar', 'word_bank',
    'Put the words in the right order.',
    array['since', 'lived', 'has', 'here', 'She', '2021'],
    'She has lived here since 2021'
  );

  -- Q11 (B1/B2 - MCQ)
  insert into public.questions (quiz_id, position, level, section, question_type, prompt)
  values (v_quiz_id, 11, 'intermediate', 'grammar', 'mcq', 'The meeting had to be ___ until Thursday because the director was ill.')
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'put off', true),
    (v_q_id, 2, 'taken up', false),
    (v_q_id, 3, 'given in', false),
    (v_q_id, 4, 'turned down', false);

  -- Q12 (C1 - MCQ)
  insert into public.questions (quiz_id, position, level, section, question_type, prompt)
  values (v_quiz_id, 12, 'advanced', 'grammar', 'mcq', 'Not only ___ the deadline, but she also spotted two critical errors in the report.')
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'did she meet', true),
    (v_q_id, 2, 'she met', false),
    (v_q_id, 3, 'she did meet', false),
    (v_q_id, 4, 'had she been met', false);

  -- Q13 (C1 - Word Bank)
  insert into public.questions (quiz_id, position, level, section, question_type, prompt, word_bank, correct_sentence)
  values (
    v_quiz_id, 13, 'advanced', 'grammar', 'word_bank',
    'Build the formal conditional sentence.',
    array['earlier', 'Had', 'known', 'I', 'would', 'I', 'have', 'called'],
    'Had I known earlier I would have called'
  );

  -- Q14 (C1 - MCQ)
  insert into public.questions (quiz_id, position, level, section, question_type, prompt)
  values (v_quiz_id, 14, 'advanced', 'grammar', 'mcq', 'Her explanation sounded plausible at first, yet it did not stand up to close ___.')
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'scrutiny', true),
    (v_q_id, 2, 'lenience', false),
    (v_q_id, 3, 'negligence', false),
    (v_q_id, 4, 'apathy', false);

  -- =========================================================================
  -- PART 2: READING COMPREHENSION (Questions 15–22: Passages + Questions)
  -- =========================================================================

  -- Q15 (A1 - Reading)
  insert into public.questions (quiz_id, position, level, section, question_type, passage, prompt)
  values (
    v_quiz_id, 15, 'beginner', 'reading', 'mcq',
    'Notice: The library is open Monday to Friday from 9:00 AM to 6:00 PM. On Saturdays it closes at 2:00 PM. It is closed on Sundays.',
    'When does the library close on Saturday?'
  )
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'At 2:00 PM', true),
    (v_q_id, 2, 'At 6:00 PM', false),
    (v_q_id, 3, 'At 9:00 AM', false),
    (v_q_id, 4, 'It is closed all day', false);

  -- Q16 (A1 - Reading)
  insert into public.questions (quiz_id, position, level, section, question_type, passage, prompt)
  values (
    v_quiz_id, 16, 'beginner', 'reading', 'mcq',
    'Hi Sam, I am waiting outside the station near the flower shop. My bus was ten minutes late, so I just arrived. See you soon! — Maya',
    'Where is Maya right now?'
  )
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'Outside the station', true),
    (v_q_id, 2, 'On the bus', false),
    (v_q_id, 3, 'Inside a café', false),
    (v_q_id, 4, 'At home', false);

  -- Q17 (A2 - Reading)
  insert into public.questions (quiz_id, position, level, section, question_type, passage, prompt)
  values (
    v_quiz_id, 17, 'elementary', 'reading', 'mcq',
    'Last summer, David decided to cycle to work instead of driving. At first, the twenty-minute ride felt tiring, especially on windy mornings. After two weeks, however, he noticed he had more energy and saved money on fuel.',
    'Why did David continue cycling to work?'
  )
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'He felt more energetic and spent less on fuel.', true),
    (v_q_id, 2, 'His car broke down permanently.', false),
    (v_q_id, 3, 'The ride took less than five minutes.', false),
    (v_q_id, 4, 'His office moved closer to his house.', false);

  -- Q18 (A2 - Reading)
  insert into public.questions (quiz_id, position, level, section, question_type, passage, prompt)
  values (
    v_quiz_id, 18, 'elementary', 'reading', 'mcq',
    'Please do not leave bicycles in front of the main entrance. There is a covered bicycle rack behind the building next to the staff car park.',
    'Where should people park their bicycles?'
  )
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'Behind the building', true),
    (v_q_id, 2, 'In front of the main entrance', false),
    (v_q_id, 3, 'Inside the reception area', false),
    (v_q_id, 4, 'Across the street', false);

  -- Q19 (B1/B2 - Reading)
  insert into public.questions (quiz_id, position, level, section, question_type, passage, prompt)
  values (
    v_quiz_id, 19, 'intermediate', 'reading', 'mcq',
    'Many people assume that working longer hours automatically leads to higher output. Yet studies consistently show that after roughly fifty hours a week, productivity drops sharply and mistakes become far more common.',
    'What is the main point of the paragraph?'
  )
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'Working excessively long hours reduces efficiency and increases errors.', true),
    (v_q_id, 2, 'Most employees prefer working fifty hours a week.', false),
    (v_q_id, 3, 'Mistakes happen mostly during the first hour of the day.', false),
    (v_q_id, 4, 'Companies rarely measure employee productivity.', false);

  -- Q20 (B1/B2 - Reading)
  insert into public.questions (quiz_id, position, level, section, question_type, passage, prompt)
  values (
    v_quiz_id, 20, 'intermediate', 'reading', 'mcq',
    'Urban community gardens have grown in popularity over the past decade. Beyond supplying fresh vegetables, they give neighbours who might otherwise never speak a shared space to collaborate.',
    'According to the text, what is an additional benefit of community gardens?'
  )
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'They help neighbours connect and work together.', true),
    (v_q_id, 2, 'They replace all local supermarkets.', false),
    (v_q_id, 3, 'They require no maintenance during winter.', false),
    (v_q_id, 4, 'They are funded exclusively by private restaurants.', false);

  -- Q21 (C1 - Reading)
  insert into public.questions (quiz_id, position, level, section, question_type, passage, prompt)
  values (
    v_quiz_id, 21, 'advanced', 'reading', 'mcq',
    'While digital archives have democratised access to historical documents, historians warn that relying solely on keyword searches can distort research by stripping sources of their broader editorial context.',
    'What concern do historians raise about digital archives?'
  )
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'Searching only by keywords can obscure the surrounding context of a source.', true),
    (v_q_id, 2, 'Too few historical records have been digitised so far.', false),
    (v_q_id, 3, 'Printed archives are more expensive to store than digital ones.', false),
    (v_q_id, 4, 'Readers no longer trust primary historical sources.', false);

  -- Q22 (C1 - Reading)
  insert into public.questions (quiz_id, position, level, section, question_type, passage, prompt)
  values (
    v_quiz_id, 22, 'advanced', 'reading', 'mcq',
    'The committee’s endorsement of the proposal was lukewarm at best; several members privately expressed reservations about whether the timeline was realistic given current staffing constraints.',
    'How did the committee feel about the proposal?'
  )
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'Unenthusiastic and doubtful about the schedule.', true),
    (v_q_id, 2, 'Unanimously eager to begin immediately.', false),
    (v_q_id, 3, 'Confident that staffing levels were more than adequate.', false),
    (v_q_id, 4, 'Completely opposed to the project’s goals.', false);

  -- =========================================================================
  -- PART 3: LISTENING COMPREHENSION (Questions 23–30: Spoken Clips + Questions)
  -- =========================================================================

  -- Q23 (A1 - Listening)
  insert into public.questions (quiz_id, position, level, section, question_type, passage, prompt)
  values (
    v_quiz_id, 23, 'beginner', 'listening', 'mcq',
    'Excuse me, how much is this blue notebook? It is four dollars and fifty cents.',
    'How much does the blue notebook cost?'
  )
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, '$4.50', true),
    (v_q_id, 2, '$5.40', false),
    (v_q_id, 3, '$14.50', false),
    (v_q_id, 4, '$4.15', false);

  -- Q24 (A1 - Listening)
  insert into public.questions (quiz_id, position, level, section, question_type, passage, prompt)
  values (
    v_quiz_id, 24, 'beginner', 'listening', 'mcq',
    'Good morning! Flight 402 to London is now boarding at Gate 14.',
    'Which gate should passengers go to?'
  )
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'Gate 14', true),
    (v_q_id, 2, 'Gate 40', false),
    (v_q_id, 3, 'Gate 4', false),
    (v_q_id, 4, 'Gate 2', false);

  -- Q25 (A2 - Listening)
  insert into public.questions (quiz_id, position, level, section, question_type, passage, prompt)
  values (
    v_quiz_id, 25, 'elementary', 'listening', 'mcq',
    'Hi Alex, it’s Sara. I won’t be able to meet at noon because my dentist appointment is taking longer than expected. Can we push lunch to one thirty instead?',
    'Why does Sara want to change the time?'
  )
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'Her dentist appointment is running late.', true),
    (v_q_id, 2, 'She already ate lunch at noon.', false),
    (v_q_id, 3, 'The restaurant is closed until one thirty.', false),
    (v_q_id, 4, 'She forgot her wallet at home.', false);

  -- Q26 (A2 - Listening)
  insert into public.questions (quiz_id, position, level, section, question_type, passage, prompt)
  values (
    v_quiz_id, 26, 'elementary', 'listening', 'mcq',
    'Expect light rain across the city this afternoon, clearing up by evening with a cool breeze from the north.',
    'What will the weather be like in the evening?'
  )
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'Clear and cool', true),
    (v_q_id, 2, 'Heavy rain all night', false),
    (v_q_id, 3, 'Hot and humid', false),
    (v_q_id, 4, 'Snowy', false);

  -- Q27 (B1/B2 - Listening)
  insert into public.questions (quiz_id, position, level, section, question_type, passage, prompt)
  values (
    v_quiz_id, 27, 'intermediate', 'listening', 'mcq',
    'When I first moved abroad, I avoided speaking unless I was certain my grammar was spotless. Eventually I realised that making mistakes is actually the fastest way to build confidence.',
    'What did the speaker learn after moving abroad?'
  )
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'Speaking despite making errors helps you gain confidence.', true),
    (v_q_id, 2, 'You should master all grammar rules before speaking.', false),
    (v_q_id, 3, 'Living abroad makes grammar less important.', false),
    (v_q_id, 4, 'Native speakers never make mistakes.', false);

  -- Q28 (B1/B2 - Listening)
  insert into public.questions (quiz_id, position, level, section, question_type, passage, prompt)
  values (
    v_quiz_id, 28, 'intermediate', 'listening', 'mcq',
    'We originally planned to launch the website on Monday, but the design team asked for two extra days to test it on mobile screens.',
    'When will the website launch now?'
  )
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'Wednesday', true),
    (v_q_id, 2, 'Monday', false),
    (v_q_id, 3, 'Saturday', false),
    (v_q_id, 4, 'Next month', false);

  -- Q29 (C1 - Listening)
  insert into public.questions (quiz_id, position, level, section, question_type, passage, prompt)
  values (
    v_quiz_id, 29, 'advanced', 'listening', 'mcq',
    'On paper, the merger looked like a guaranteed win for both companies, yet cultural clashes between the two management teams stalled progress for nearly a year.',
    'What slowed down progress after the merger?'
  )
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'Differences in workplace culture between the management teams.', true),
    (v_q_id, 2, 'A sudden drop in customer demand.', false),
    (v_q_id, 3, 'Regulatory delays before the merger was signed.', false),
    (v_q_id, 4, 'Lack of financial investment.', false);

  -- Q30 (C1 - Listening)
  insert into public.questions (quiz_id, position, level, section, question_type, passage, prompt)
  values (
    v_quiz_id, 30, 'advanced', 'listening', 'mcq',
    'Far from discouraging the researchers, the unexpected test results prompted them to rethink their original hypothesis and uncover a much simpler explanation.',
    'How did the researchers react to the unexpected results?'
  )
  returning id into v_q_id;
  insert into public.options (question_id, position, text, is_correct) values
    (v_q_id, 1, 'They revised their theory and found a clearer explanation.', true),
    (v_q_id, 2, 'They abandoned the experiment altogether.', false),
    (v_q_id, 3, 'They ignored the data that contradicted their theory.', false),
    (v_q_id, 4, 'They repeated the exact same test without changes.', false);

end $$;
