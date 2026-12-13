-- Zaban Land: content schema for Supabase (Postgres).
-- Run ONCE in the Supabase SQL Editor, before seed.sql.
--
-- Design rules:
--   * Everything a learner may see (lesson text, questions, options) lives in "public" tables.
--   * Everything that gives answers away (answer keys, teacher notes) lives in "private" tables.
--     Private tables have Row Level Security turned on with NO policies and all privileges revoked
--     from anon/authenticated, so only the server (service_role key) can read them.
--   * The website's server reads content and grades answers; the browser never talks to Supabase.

begin;

-- ---------------------------------------------------------------------------------------------
-- Lessons (today one lesson per unit, so a unit and its lesson share one row)
-- ---------------------------------------------------------------------------------------------
create table public.lessons (
  id text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  level text not null check (level in ('A1', 'A2', 'B1')),
  position integer not null check (position > 0),          -- order inside the level
  title text not null,
  description text not null default '',
  icon text not null default '',
  skill text not null check (skill in ('listening', 'speaking', 'reading', 'writing')),
  explanation text not null,                                -- the lesson text
  examples text[] not null default '{}',
  task text not null default '',
  published boolean not null default true,
  updated_at timestamptz not null default now()
);
create index lessons_level_position_idx on public.lessons (level, position);

create table public.lesson_vocabulary (
  lesson_id text not null references public.lessons (id) on update cascade on delete cascade,
  position integer not null check (position > 0),
  word text not null,
  meaning text not null,
  example text not null default '',
  chunk text not null default '',
  primary key (lesson_id, position)
);

create table public.lesson_activities (
  lesson_id text not null references public.lessons (id) on update cascade on delete cascade,
  position integer not null check (position > 0),
  kind text not null check (kind in ('choice', 'writing', 'speaking')),
  prompt text not null,
  options text[],                                           -- choice activities only
  display_text text,                                        -- sentence shown to the learner (writing, speaking)
  primary key (lesson_id, position),
  check (kind <> 'choice' or (options is not null and array_length(options, 1) >= 2))
);

-- PRIVATE: correct answer and the explanation shown after answering, for every activity
create table public.lesson_activity_keys (
  lesson_id text not null,
  position integer not null,
  answer text not null,
  feedback text not null default '',
  primary key (lesson_id, position),
  foreign key (lesson_id, position)
    references public.lesson_activities (lesson_id, position) on update cascade on delete cascade
);

-- ---------------------------------------------------------------------------------------------
-- Exams (one exam per lesson)
-- ---------------------------------------------------------------------------------------------
create table public.exams (
  lesson_id text primary key references public.lessons (id) on update cascade on delete cascade,
  title text not null,
  level text not null check (level in ('A1', 'A2', 'B1')),
  suggested_minutes text not null default '',
  description text not null default '',
  learner_instructions text[] not null default '{}',
  interpretation jsonb not null default '[]',               -- [{ key, heading, text }]
  published boolean not null default true
);

-- PRIVATE: material for teachers only
create table public.exam_teacher_material (
  lesson_id text primary key references public.exams (lesson_id) on update cascade on delete cascade,
  teacher_notes text[] not null default '{}',
  general_speaking_rubric jsonb not null default '[]',
  scoring_principle text not null default '',
  quality_checklist jsonb not null default '[]',
  scientific_note text not null default ''
);

create table public.exam_questions (
  lesson_id text not null references public.exams (lesson_id) on update cascade on delete cascade,
  number integer not null check (number > 0),
  skill text not null check (skill in ('written', 'listening', 'speaking')),
  type text not null check (type in ('choice', 'match', 'fill', 'trueFalse', 'order', 'speaking')),
  title text not null,
  points numeric(5, 2) not null check (points > 0),
  instructions text not null default '',
  script_mode text check (script_mode in ('perItem', 'dialogue')),
  teacher_script text[],                                    -- what the audio says (listening)
  primary key (lesson_id, number)
);

create table public.exam_items (
  lesson_id text not null,
  question_number integer not null,
  position integer not null check (position > 0),
  prompt text not null,
  options text[],
  primary key (lesson_id, question_number, position),
  foreign key (lesson_id, question_number)
    references public.exam_questions (lesson_id, number) on update cascade on delete cascade
);

create table public.exam_rubric (
  lesson_id text not null,
  question_number integer not null,
  position integer not null check (position > 0),
  criterion text not null,
  points numeric(5, 2) not null check (points > 0),
  primary key (lesson_id, question_number, position),
  foreign key (lesson_id, question_number)
    references public.exam_questions (lesson_id, number) on update cascade on delete cascade
);

-- PRIVATE: correct answer of every exam item
create table public.exam_item_keys (
  lesson_id text not null,
  question_number integer not null,
  position integer not null,
  answer text not null,
  primary key (lesson_id, question_number, position),
  foreign key (lesson_id, question_number, position)
    references public.exam_items (lesson_id, question_number, position)
    on update cascade on delete cascade
);

-- PRIVATE: keys that belong to a whole question
create table public.exam_question_keys (
  lesson_id text not null,
  question_number integer not null,
  answer_order integer[],                                   -- order questions: item positions in the right order
  teacher_note text,
  primary key (lesson_id, question_number),
  foreign key (lesson_id, question_number)
    references public.exam_questions (lesson_id, number) on update cascade on delete cascade
);

-- ---------------------------------------------------------------------------------------------
-- Security: Row Level Security
-- ---------------------------------------------------------------------------------------------

-- Public tables: readable by anyone, but only when the lesson (and exam) is published.
alter table public.lessons enable row level security;
create policy "Published lessons are public" on public.lessons
  for select to anon, authenticated using (published);

alter table public.lesson_vocabulary enable row level security;
create policy "Vocabulary of published lessons is public" on public.lesson_vocabulary
  for select to anon, authenticated
  using (exists (select 1 from public.lessons l where l.id = lesson_vocabulary.lesson_id and l.published));

alter table public.lesson_activities enable row level security;
create policy "Activities of published lessons are public" on public.lesson_activities
  for select to anon, authenticated
  using (exists (select 1 from public.lessons l where l.id = lesson_activities.lesson_id and l.published));

alter table public.exams enable row level security;
create policy "Published exams are public" on public.exams
  for select to anon, authenticated
  using (published and exists (select 1 from public.lessons l where l.id = exams.lesson_id and l.published));

alter table public.exam_questions enable row level security;
create policy "Questions of published exams are public" on public.exam_questions
  for select to anon, authenticated
  using (exists (
    select 1 from public.exams e join public.lessons l on l.id = e.lesson_id
    where e.lesson_id = exam_questions.lesson_id and e.published and l.published));

alter table public.exam_items enable row level security;
create policy "Items of published exams are public" on public.exam_items
  for select to anon, authenticated
  using (exists (
    select 1 from public.exams e join public.lessons l on l.id = e.lesson_id
    where e.lesson_id = exam_items.lesson_id and e.published and l.published));

alter table public.exam_rubric enable row level security;
create policy "Rubrics of published exams are public" on public.exam_rubric
  for select to anon, authenticated
  using (exists (
    select 1 from public.exams e join public.lessons l on l.id = e.lesson_id
    where e.lesson_id = exam_rubric.lesson_id and e.published and l.published));

-- Nobody but the server may change anything.
revoke insert, update, delete, truncate on
  public.lessons, public.lesson_vocabulary, public.lesson_activities,
  public.exams, public.exam_questions, public.exam_items, public.exam_rubric
from anon, authenticated;

-- Privileges. New Supabase projects give new tables no privileges, so each one is granted on purpose.
-- 1. Public content: the website's public roles may only READ it (and Row Level Security
--    still limits them to published rows).
grant usage on schema public to anon, authenticated;
grant select on
  public.lessons,
  public.lesson_vocabulary,
  public.lesson_activities,
  public.exams,
  public.exam_questions,
  public.exam_items,
  public.exam_rubric
to anon, authenticated;

-- 2. The server (service_role key) reads everything, including the private answer keys.
--    Only the server ever holds that key. anon and authenticated get NOTHING on the private tables.
grant select on
  public.lessons,
  public.lesson_vocabulary,
  public.lesson_activities,
  public.lesson_activity_keys,
  public.exams,
  public.exam_teacher_material,
  public.exam_questions,
  public.exam_items,
  public.exam_rubric,
  public.exam_item_keys,
  public.exam_question_keys
to service_role;

-- Private tables: RLS on, no policies, no privileges. Only the service_role key can read them.
alter table public.lesson_activity_keys enable row level security;
alter table public.exam_teacher_material enable row level security;
alter table public.exam_item_keys enable row level security;
alter table public.exam_question_keys enable row level security;

revoke all on
  public.lesson_activity_keys, public.exam_teacher_material,
  public.exam_item_keys, public.exam_question_keys
from anon, authenticated;

commit;
