# git-collab-drill

A practice repository for learning to work as a team with Git and GitHub. You cannot break anything here: you work on your own copy (a **fork**) and send changes back with a **pull request** (PR).

**For the whole club: tech, creative and corporate.** No coding is needed: every drill is editing a line or two of text.

Git not installing? Do drill 1 in the browser: fork, open `members/_template.md` and copy its text, go to `members/`, **Add file → Create new file**, name it `<you>.md`, paste and fill in, **Commit changes → Create a new branch** `add/<you>`, then open the PR.

In every command below, replace `<you>` with your GitHub username (drop the `<` `>`).

## 1. Setup (do this before the session)

You need a [GitHub account](https://github.com/signup), Git, and ideally the GitHub CLI (`gh`).

### Install

**Windows** (PowerShell). Afterwards, use **Git Bash** for all commands in this repo.

```bash
winget install --id Git.Git -e
winget install --id GitHub.cli -e
```

**macOS** (Terminal, needs [Homebrew](https://brew.sh))

```bash
brew install git gh
```

Without Homebrew: `xcode-select --install` installs Git, and `gh` is at <https://cli.github.com>.

**Linux**

```bash
sudo apt update && sudo apt install git gh     # Ubuntu / Debian
sudo dnf install git gh                        # Fedora
```

Close and reopen the terminal, then check: `git --version`

### Tell Git who you are

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
git config --global pull.rebase false
```

The email is visible in public commit history. To keep yours private, use the `...@users.noreply.github.com` address shown at [GitHub email settings](https://github.com/settings/emails).

Optional, if you use VS Code (otherwise Git may open Vim for commit messages):

```bash
git config --global core.editor "code --wait"
```

### Sign in to GitHub (pick one)

Your GitHub password does not work for `git push`.

**Option A: GitHub CLI (easiest)**

```bash
gh auth login
```

Choose `GitHub.com` → `HTTPS` → `Yes` (authenticate Git) → `Login with a web browser`.

**Option B: SSH key**

```bash
ssh-keygen -t ed25519 -C "you@example.com"    # press Enter to accept the defaults
cat ~/.ssh/id_ed25519.pub                     # copy the whole line
```

Paste it at <https://github.com/settings/keys> → **New SSH key**, then test with `ssh -T git@github.com` (type `yes` the first time). With SSH, use `git@github.com:OWNER/git-collab-drill.git` wherever you see an `https://github.com/OWNER/git-collab-drill.git` address.

## 2. Fork workflow

`fork → clone → branch → commit → push to your fork → pull request`

**Fork** (once): click **Fork** at the top right of <https://github.com/im-shourya/git-collab-drill>, then **Create fork**.

**Clone your fork** (once):

```bash
git clone https://github.com/<you>/git-collab-drill.git
cd git-collab-drill
```

**Add the original repo as `upstream`** (once):

```bash
git remote add upstream https://github.com/im-shourya/git-collab-drill.git
git remote -v
```

`origin` is your fork. `upstream` is the original.

**Branch, commit, push** (every task):

```bash
git switch -c add/<you>
# edit files
git status
git diff
git add members/<you>.md
git commit -m "Add member file for <you>"
git push -u origin add/<you>
```

**Open a PR**: go to your fork on GitHub and click **Compare & pull request**. Check that the base is `im-shourya/git-collab-drill` `main`, fill in the template, and submit.

### Keep your fork up to date

Do this before starting every new task:

```bash
git switch main
git pull upstream main
git push origin main
```

## 3. Drills

| # | Drill | You practise |
|---|-------|--------------|
| 1 | [First pull request](drills/01-first-pr.md) | branch, commit, push, PR |
| 2 | [Merge conflict](drills/02-merge-conflict.md) | pull, read conflict markers, resolve |
| 3 | [Team drill](drills/03-team-drill.md) | issues, reviews, protected `main` |

Read [CONTRIBUTING.md](CONTRIBUTING.md) first.

**After the drills:** work on the real project in [app/](app/README.md) by picking an open issue.

## 4. Command cheat sheet

| Command | What it does |
|---------|--------------|
| `git clone <url>` | Download a repository |
| `git status` | What changed, and what branch you are on |
| `git diff` | Show unstaged changes line by line |
| `git add <file>` | Stage a file for the next commit |
| `git commit -m "msg"` | Save the staged changes |
| `git log --oneline --graph --all` | History of all branches (press `q` to quit) |
| `git branch` | List branches |
| `git switch <branch>` | Change branch (`-c` creates it) |
| `git remote -v` | List connected repositories |
| `git fetch upstream` | Download new commits without merging them |
| `git pull upstream main` | Fetch and merge the original's `main` |
| `git push -u origin <branch>` | Upload your branch to your fork |
| `git restore <file>` | Throw away unstaged changes to a file (cannot be undone) |
| `git restore --staged <file>` | Unstage a file, keeping the changes |
| `git merge --abort` | Cancel a merge that has conflicts |

## 5. Troubleshooting

| Problem | Fix |
|---------|-----|
| `Author identity unknown` | Run the `git config` commands in Setup. |
| `Authentication failed` or asks for a password | Run `gh auth login`, or use SSH. |
| `Permission ... denied` / error 403 on push | You cloned the original, not your fork. Run `git remote set-url origin https://github.com/<you>/git-collab-drill.git` |
| `remote upstream already exists` | Run `git remote set-url upstream https://github.com/im-shourya/git-collab-drill.git` |
| `not a git repository` | Run `cd git-collab-drill`. |
| `Need to specify how to reconcile divergent branches` | Use `git pull --no-rebase upstream main` |
| `Updates were rejected` | Your branch on GitHub has commits you do not. Run `git pull --no-rebase origin <branch>`, then push again. |
| Vim opened and you are stuck | Press `Esc`, type `:wq`, press Enter. |
| Committed on `main` by mistake (not pushed) | `git switch -c add/<you>` keeps the commit on a new branch. Then `git branch -f main upstream/main` |
| Merge went wrong | `git merge --abort` and try again. |

**Never commit secrets** (passwords, API keys). Put them in `.env`, which `.gitignore` excludes; commit only `.env.example` with empty values. If a secret is pushed, change it immediately: deleting the file does not remove it from history.
