---
name: checkpoint
description: Use at a natural break or when the usage limit is near, to record progress in docs/tasks.md and propose a commit
---
Record progress. Do not start new work.

1. Update `docs/tasks.md`:
   - the "Last updated" date;
   - the "Current position": what is in progress, its stage, and the next step (concrete enough that the next session can resume as-is);
   - move finished items out of tasks.md and into the top of `docs/history.md` (1-3 lines each, under a date heading). tasks.md holds only work that remains.
2. Add important decisions to `docs/decisions.md` if the file exists.
3. Run `git status --short` and propose a commit (files and message). Commit only after the user agrees. Do not push.
4. Report what you recorded in 3 lines or fewer.
5. If it is a good break, suggest the user run `/clear` before the next task.
