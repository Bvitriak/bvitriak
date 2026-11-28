# GitHub repository setup

Verified on 27 November 2026 for `Bvitriak/bvitriak`.

## Repository

- Visibility: public.
- Default branch: `main`.
- Issues and Projects are enabled. Pull requests are enabled.
- Repository description: `Bvitriak portfolio – design and development`.
- Homepage: `https://www.bvitriak.site/`.
- Repository topics: `github-pages`, `nextjs`, `portfolio`.
- Merge methods: squash and rebase. Merge commits are disabled to keep history linear.
- Merged head branches are deleted automatically.
- Actions workflow permissions default to read-only; workflows cannot approve pull requests.
- Secret scanning, push protection, and Dependabot security updates are enabled.

## GitHub Pages

- Build source: GitHub Actions (`build_type: workflow`).
- Pages URL: `https://www.bvitriak.site/`.
- The deployment workflow runs on pushes to `main` or manual dispatch from `main`.
- The workflow builds with the repository base path and deploys through the `github-pages` environment.
- The Pages environment deployment policy permits only `main`.
- No deployment has run yet. The first deployment requires the workflow to be merged into `main` and run there.

## Main branch protection

- Pull requests are required; approving reviews are not required because this is a single-owner repository.
- Administrator enforcement is enabled.
- Force pushes and branch deletion are blocked.
- Linear history and pull request conversation resolution are required.
- Required status check: GitHub Actions `quality`; it must pass against the latest `main` commit before merging.

## Issues and project tracking

- Issue forms are provided for bug reports and feature requests.
- Pull requests use a repository template and should link the related issue with `Closes #<issue>`.
- Dependabot checks npm packages and GitHub Actions weekly.
- Milestone `Portfolio repository setup` tracks the initial setup.
- Private linked Project: [Bvitriak Kanban](https://github.com/users/Bvitriak/projects/8).
- The project has an `Issues` table and a `Kanban` board. Its built-in statuses are `Todo`, `In Progress`, and `Done`.
- Keep issue labels, assignees, milestones, linked pull requests, and project status current.
- Issue #1 tracks the repository setup and is in progress.

## Repository layout and tracked files

- Keep the profile README, project license, toolchain configuration and package manifests at the root.
- Keep the web application and its assets under \`src/\`. Keep engineering documents under \`docs/\` and README images under \`docs/assets/\`.
- Write repository documentation in English. The Russian site copy belongs in \`src/content/translations.ts\`.
- Keep local assistant instructions and configuration outside the tracked tree. Next.js may regenerate a local \`AGENTS.md\`. Git ignores it.
- The quality job checks the Git index for tracked ignored files and Cyrillic text outside the localization module.
