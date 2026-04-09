# Project Guidelines

## gstack

Use the `/browse` skill from gstack for all web browsing. Never use `mcp__claude-in-chrome__*` tools.

### Available Skills

- `/office-hours`
- `/plan-ceo-review`
- `/plan-eng-review`
- `/plan-design-review`
- `/design-consultation`
- `/design-shotgun`
- `/review`
- `/ship`
- `/land-and-deploy`
- `/canary`
- `/benchmark`
- `/browse`
- `/connect-chrome`
- `/qa`
- `/qa-only`
- `/design-review`
- `/setup-browser-cookies`
- `/setup-deploy`
- `/retro`
- `/investigate`
- `/document-release`
- `/codex`
- `/cso`
- `/autoplan`
- `/careful`
- `/freeze`
- `/guard`
- `/unfreeze`
- `/gstack-upgrade`

## TODOS

- **Timezone standard**: Before building the schema, define UTC as the storage standard for all datetimes (departure_date, snapshot_ts, override_ts). Display in local market timezone in the UI. Catch before implementation, not after. (Added: 2026-03-31)

- **ETL monitoring**: ETL health record on each run (success/failure, rows processed, duration). /health endpoint exposes last_run_ts and status. Email/Slack alert on failure. Build before pilot launch — analysts lose trust if data silently goes stale. (Added: 2026-03-31)

- **Snapshot retention policy**: Add DELETE WHERE snapshot_ts < NOW() - INTERVAL '90 days' to the ETL cron. Not urgent for Phase 1, but add before the 6-month mark to keep context_card_snapshot lean. (Added: 2026-03-31)
