# Drill 1: your first pull request

Goal: add your own file and get it merged. Everyone creates a different file, so there are no conflicts.

Before you start: finish Setup, fork, clone and `upstream` from the [README](../README.md). Replace `<you>` with your GitHub username.

1. Sync and create a branch:

   ```bash
   git switch main
   git pull upstream main
   git switch -c add/<you>
   ```

2. Copy the template and fill it in with any editor:

   ```bash
   cp members/_template.md members/<you>.md
   ```

3. Check, commit and push:

   ```bash
   git status
   git add members/<you>.md
   git commit -m "Add member file for <you>"
   git push -u origin add/<you>
   ```

4. On GitHub, open your fork and click **Compare & pull request**. Base: `im-shourya/git-collab-drill` `main`. Fill in the template and click **Create pull request**.

5. If a reviewer asks for a change, edit the file, then `git add`, `git commit` and `git push` again. The PR updates by itself.

6. After it is merged, sync:

   ```bash
   git switch main
   git pull upstream main
   git push origin main
   ```

**Done when** your file appears in `members/` on the original repo.
