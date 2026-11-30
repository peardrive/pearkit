# Workflow and releases

pearkit is used by other PearDrive apps, so `main` only ever holds released, tagged versions. All work happens on short-lived branches that land on `develop`; a release moves `develop` into `main` once the changes for that version are ready.

The shape of the flow is deliberately simple:

```
issue #42 ─▶ feat/42-segmented-control ─┐
issue #57 ─▶ design/57-light-contrast  ─┼─ squash ─▶ develop ─▶ release PR ─▶ main ─▶ tag v0.3.0
issue #63 ─▶ fix/63-tooltip-offset     ─┘                       (merge commit)       + GitHub Release
```

`main` is protected and only accepts a release PR from `develop`, or a hotfix branch. `develop` collects everything that is finished and reviewed. A working branch is one issue's work, and it is deleted after it merges.

Reading the history is easier because of that shape. `git log --oneline develop` shows one commit per issue in Conventional Commit form, and `git log --oneline --first-parent main` shows one merge per release.

## Start with an issue

Every change starts as an issue using one of the templates. A new component issue describes the name, the layer it belongs to, the Figma link and a proposed API. A design change issue links the Figma file, lists the affected components or tokens, and says whether the change is visual only, additive or breaking. A bug report includes the version, the platform and a reproduction.

Triage the issue and move it to `status: ready` when it is ready to be worked on. Give it a milestone named after the release it should ship in, such as `v0.3.0`.

## Branch from develop

Start from the latest `develop` and create a branch for the issue:

```bash
git switch develop && git pull --ff-only
git switch -c feat/42-segmented-control
```

The branch type describes the work: `feat/` for a new component or API, `design/` for a visual, token, theme or icon change, and `fix/` for a bug. There are also `docs/`, `refactor/` and `chore/` branches for the changes that do not fit the first three.

Commit as often as you like on the branch. Those commits are squashed away when the pull request merges, so they do not need to tell a perfect story.

## Add a changeset

Before opening the pull request, describe the change for the changelog:

```bash
npx changeset
```

Pick the bump and write a sentence or two for app developers. The rules are in `.changeset/README.md`, and they are intentionally conservative while pearkit is still on `0.x`. Commit the generated file with the rest of the change. A tooling or CI-only pull request can skip the changeset with the `no-changeset` label.

## Open a pull request into develop

The pull request title is in Conventional Commit form because it becomes the commit on `develop`. A feature might be `feat(SegmentedControl): add segmented control`, a fix `fix(Tooltip): keep inside viewport`, and a design change `design(theme): raise light-theme contrast`. A breaking change gets the `!` marker, for example `feat(Button)!: rename kind to tone`.

Put `Closes #42` in the body so the issue closes on merge. CI runs the verify job, the title check and the changeset check. When everything is green, use **Squash and merge** and delete the branch.

## Cut a release

When `develop` has what the milestone needs, start from the latest `develop` and run the release preparation:

```bash
git switch develop && git pull --ff-only
npm run release:prepare
```

That creates a `release/vX.Y.Z` branch, runs `changeset version` to bump `package.json`, write `CHANGELOG.md` and remove the consumed changesets, and commits `chore(release): vX.Y.Z`.

Push the release branch and open a pull request into `develop` titled `chore(release): vX.Y.Z`. Review the changelog, then squash-merge it. Next, open a pull request from `develop` to `main` titled `release: vX.Y.Z`. CI's `release-source` check confirms that it comes from `develop`, that the version is new and that no changesets are left. Merge that one with **Create a merge commit**.

The Release workflow tags the merge commit and publishes a GitHub Release with that version's changelog section. Finally, close the milestone.

After a release, GitHub may show `develop` as one commit behind `main`. That is the release merge commit, and it is expected. Do not merge `main` back into `develop`.

## Hotfixes

Normally a fix goes through `develop` and you cut a patch release right away. If `develop` holds unreleased work that cannot ship yet, start the fix from `main` instead:

```bash
git switch -c hotfix/71-crash-on-launch origin/main
```

Fix the problem and add a patch changeset. Run `npx changeset version`, then `npm install --package-lock-only`, and commit `chore(release): vX.Y.Z`. Open a pull request from the hotfix branch to `main` titled `release: vX.Y.Z` and merge it with a merge commit; the tag and GitHub Release are created automatically.

Bring the fix back to `develop` afterwards. Create a branch from `develop`, cherry-pick the hotfix commits, and open a pull request into `develop` with the `no-changeset` label.

## Versioning

pearkit follows [SemVer](https://semver.org). While it is on `0.x`, a minor bump is the breaking one, so an app pinned to `^0.2.0` only receives compatible updates. Treat a rename, a removed prop or a changed default as a reason to move the minor version.

## How apps install a release

Apps install from GitHub and are pinned to a release tag:

```bash
npm install "github:peardrive/pearkit#semver:^0.2.0"   # newest compatible release
npm install "github:peardrive/pearkit#v0.2.0"          # exact release
```

Installing without a tag installs `main`, which always points at the latest release.

## One-time GitHub setup

These steps are for the first maintainer who sets up the repository. They only need to be done once.

Push `main`, the `v0.2.0` tag and `develop`. In **Settings → General → Pull Requests**, allow merge commits and squash merging, disable rebase merging, set the squash commit message to the pull request title and description, and enable automatic branch deletion. In **Settings → Rules → Rulesets**, import `main.json`, `develop.json` and `release-tags.json` from `.github/rulesets/`. In **Settings → Actions → General → Workflow permissions**, choose read and write permissions, because the Release workflow pushes tags and creates releases. Run the **Repo setup (labels)** workflow to create the labels, and create a milestone for the next release.

When more people join the team, raise `required_approving_review_count` in the `main` and `develop` rulesets.
