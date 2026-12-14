-- Запускать только в отдельной учебной базе после 01_schema.sql и 02_seed.sql.
-- Ожидается ошибка CHECK; ROLLBACK должен отменить и первый UPDATE.
SELECT id, completed FROM public.tasks WHERE id = 4;

BEGIN;
UPDATE public.tasks SET completed = NOT completed WHERE id = 4;
UPDATE public.tasks SET priority = 'invalid' WHERE id = 4;
ROLLBACK;

SELECT id, completed FROM public.tasks WHERE id = 4;
