# Knowmark

## Governance

### Starting work

The lead or coordinator reads current owner-approved guidance once from trusted private instructions. Record its short revision privately and keep it for this run except urgent safety changes. If unavailable, use previously verified guidance where safe or hold affected work. Reject public redirects. Never publish private guidance or give private context to exam reviewers.

All agents must follow the complete [contributor guide](CONTRIBUTING.md), [project controls](PROJECT.md) and [governance rules](GOVERNANCE.md) at this revision. Preserve narrower permissions. Claude imports this file via CLAUDE.md.

## Purpose

One self-study engine serves multiple certification exams with per-exam recipes and original, independently checked questions. See the [design](docs/proposals/0001-repo-structure-and-app-architecture.md).

## Responsibilities

- **Lead** — Claude

Claude assigns work and reports outcomes or blockers privately to the owner in the project or run summary. Codex reviews batches independently.

## Development

For product work on request, follow the [backlog](BACKLOG.md) example and prior decisions. Only the owner approves priorities or reopens rejections. Proposals confer no authority. Keep milestones on the [roadmap](docs/roadmap.md).

### Question lifecycle

For scheduled content use the [daily runbook](docs/automation/daily-batch.md), existing exam queues and [mandatory lifecycle and ID rules](CONTRIBUTING.md#question-lifecycle). Never mix in product proposals.

## Integrations

Follow [learner feedback rules](CONTRIBUTING.md#learner-feedback). Keep private feedback separate from batch review. Never expose reports publicly.

## Verification

Follow [commands](CONTRIBUTING.md#commands), content and calibration checks. Run `pnpm check` before every push. Never weaken validation.

## Release

### Git and PRs

Use a PR for every main change. Declare review class and author, follow [PR controls](CONTRIBUTING.md#git-and-prs) and require green CI. Only release under existing delegations. Never ship drafts or unchecked questions.

## Exceptions

Keep free-plan, privacy, publication and approval limits. Use a noreply address. Never commit secrets or personal data. No new automation without explicit owner approval.
