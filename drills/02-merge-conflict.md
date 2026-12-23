# Drill 2: merge conflict

Goal: cause a merge conflict on purpose and fix it. A conflict is normal: two people changed the same line, and Git asks you which version to keep.

Replace `<you>` with your GitHub username.

**Important:** everyone does steps 1 and 2 **before** any of these PRs is merged. Otherwise there is no conflict.

## 1. Branch and edit

```bash
git switch main
git pull upstream main
git switch -c add/<you>-motto
```

Open `shared/motto.txt` and replace its one line with your own motto.

## 2. Commit, push, open a PR

```bash
git add shared/motto.txt
git commit -m "Change motto to <you>'s version"
git push -u origin add/<you>-motto
```

Open a PR to `im-shourya/git-collab-drill` `main`. Then wait: the instructor merges **one** PR.

## 3. Pull and hit the conflict

Everyone whose PR was not merged now sees "This branch has conflicts". Fix it on your computer, on your branch:

```bash
git switch add/<you>-motto
git pull --no-rebase upstream main
```

Git says:

```
CONFLICT (content): Merge conflict in shared/motto.txt
Automatic merge failed; fix conflicts and then commit the result.
```

## 4. Read the markers

Open `shared/motto.txt`:

```
<<<<<<< HEAD
Your motto
=======
The motto that was merged first
>>>>>>> 1a2b3c4...
```

- `<<<<<<< HEAD` to `=======`: your branch.
- `=======` to `>>>>>>>`: what you pulled in.

## 5. Resolve

Edit the file so it holds exactly the line you want (yours, theirs, or a mix). **Delete all three marker lines.** Then:

```bash
git add shared/motto.txt
git status
git commit --no-edit
git push
```

Your PR updates and the conflict warning disappears.

Want to start the merge over? Before committing, run `git merge --abort`.

If another PR gets merged before yours, you may conflict again. Repeat steps 3 to 5.
