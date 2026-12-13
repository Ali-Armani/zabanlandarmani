-- Run ONCE in the Supabase SQL Editor, BEFORE deploying the new site code.
--
-- The explanation shown after a practice answer ("feedback") often gives the right answer away,
-- so it moves from the public table to the private key table, and every practice step gets a
-- key row (speaking steps had none: their key is the sentence the learner repeats).

begin;

alter table public.lesson_activity_keys add column feedback text not null default '';

-- Speaking steps: create their key rows from the sentence shown to the learner.
insert into public.lesson_activity_keys (lesson_id, position, answer, feedback)
select lesson_id, position, display_text, feedback
from public.lesson_activities
where kind = 'speaking' and display_text is not null;

-- Choice and writing steps: copy the explanation next to the right answer.
update public.lesson_activity_keys k
set feedback = a.feedback
from public.lesson_activities a
where a.lesson_id = k.lesson_id and a.position = k.position and a.kind <> 'speaking';

-- The public table no longer carries explanations.
alter table public.lesson_activities drop column feedback;

commit;

-- Check (run separately). Expected: 21 and 0
-- select count(*) from public.lesson_activity_keys;
-- select count(*) from public.lesson_activity_keys where feedback = '';
