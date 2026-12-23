# Drill 3: team drill

Teams of 5 or 6, mixing tech, creative and corporate members, build a small static page in `team/`: `index.html`, `style.css`, `members.json`. The whole team works on **one fork**, owned by one member (the captain).

Replace `<captain>` with the captain's username and `<you>` with yours.

## Captain: set up the team repo

1. Use your fork (fork now if you have none). Press **Sync fork** on its GitHub page.
2. **Turn on Issues** (off by default on forks): **Settings → General → Features → Issues**.
3. **Invite the team:** **Settings → Collaborators → Add people**. Members accept by email or at `https://github.com/<captain>/git-collab-drill/invitations`.
4. **Protect `main`:** **Settings → Branches → Add classic branch protection rule**
   - Branch name pattern: `main`
   - Tick **Require a pull request before merging** and **Require approvals** (1)
   - Tick **Do not allow bypassing the above settings**
   - Click **Create**
5. Create one issue per task and assign each to one person:

Nobody needs to know HTML or CSS: each task changes one line or block. The last column is only a suggestion.

| # | Issue | File | What to change | Suggested for |
|---|-------|------|----------------|---------------|
| 1 | Name the team | `team/index.html` | the `<h1>` heading | creative |
| 2 | List the members | `team/members.json` | one entry per teammate (ask in the issue comments) | corporate |
| 3 | Pick a warm accent colour | `team/style.css` | the `--accent` line | tech |
| 4 | Pick a cool accent colour | `team/style.css` | the `--accent` line | creative |
| 5 | Describe the team | `team/index.html` | the "about" paragraph | corporate |
| 6 | Style the member cards | `team/style.css` | the `.member` rule (skip in a team of 5) | tech |

Tasks 3 and 4 are the **planned conflict**.

## Everyone (captain too): do your task

```bash
git clone https://github.com/<captain>/git-collab-drill.git team-drill
cd team-drill
git switch -c add/<you>
```

Run this `clone` from outside your own `git-collab-drill` folder. In this clone, `origin` is the **team** repo.

Edit only what your issue asks, then:

```bash
git diff
git add team
git commit -m "Describe what you changed"
git push -u origin add/<you>
```

Open a PR. **Careful:** GitHub preselects `im-shourya/git-collab-drill` as the base. Change **base repository** to `<captain>/git-collab-drill`, base `main`.

Write `Closes #3` (your issue number) in the description so the issue closes on merge.

## Review and merge

- Every PR needs one approval from a teammate. You cannot approve your own.
- Reviewer: open **Files changed → Review changes**, comment, then **Approve** or **Request changes**.
- After approval, the author clicks **Merge pull request**.

## The planned conflict

Tasks 3 and 4 both branch before either is merged. Merge one. The other PR now conflicts. Its author runs:

```bash
git switch add/<you>
git pull --no-rebase origin main
```

Agree on a colour together, edit `team/style.css`, delete the marker lines, then:

```bash
git add team/style.css
git commit --no-edit
git push
```

Get the PR approved again if asked, and merge.

## See the page

Browsers block loading `members.json` from a double-clicked file, so start a local server:

```bash
git switch main
git pull origin main
cd team
python3 -m http.server 8000      # Windows: python -m http.server 8000
```

Open <http://localhost:8000>. Stop with `Ctrl+C`. No Python? Use the **Live Server** extension in VS Code.

**Done when** all issues are closed and the page shows your team.
