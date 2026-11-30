# Git workflow

Main-only: one task = one branch = one pull request into `main`.

1. **Worktree**: work in a host-managed worktree based on current `main` (T3 Code creates one per
   thread and runs `pnpm install`). Without host tools: `git worktree add ../oj-<task> -b <task> main`,
   then `pnpm install`.
2. **Commit, never stash**: stashes are shared by every worktree.
3. **Finish with a PR**: open a PR to `main` only when the owner asks (see AGENTS.md).
4. **Green CI**: the `verify` check (`.github/workflows/ci.yml`) runs `pnpm verify` on every PR and
   on each push to `main`. Fix failures until it passes.
5. **Merge on request**: merge only when the owner asks, queued with `gh pr merge --auto --merge`.
   Advance a local `main` with `git pull --ff-only`; never force-push it.
6. **Releases**: nothing deploys yet. Deploying (`wrangler deploy`) and attaching the ourjamaah.org
   domain need the owner's approval.
7. **Repository controls**: `main` requires a PR and the `verify` check, and blocks force pushes and
   deletion. The up-to-date rule (`strict`) is on, because no deploy waits for CI on `main` yet;
   revisit once deploys run after CI. Auto-merge is on and merged branches are deleted.
8. **Dependabot**: monthly grouped updates with a 7-day cooldown. Minor and patch npm updates
   auto-merge once `verify` passes.
9. **Cleanup**: after merge, remove the worktree (`git worktree remove`) once nothing is unmerged.
