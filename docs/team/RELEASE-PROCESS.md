# Kaui release process

How a Kaui release moves from a build to our clients. Owner: Release team.

## Versions and lines
- We ship on two version lines: **4.0** (maintenance) and **4.1** (current).
- A release is named by its version, for example `4.0.3`. Patch releases on a line keep the same screens unless the release notes say otherwise.
- Every release has a fix version in Jira with the same name. Tickets in that fix version are "what changed".

## Environments
| Client | Environment | Purpose |
|---|---|---|
| Client A | QA | First client to take a new 4.0.x patch |
| Client B | UAT | Early adopter of the 4.1 line |

The pipeline reports every deploy (environment and version) to the QA platform, so test runs follow what is really deployed.

## Before a release goes to a client
1. The release build is deployed to the client's staging environment.
2. The regression suite runs against that environment.
3. Any failing test is either fixed (the app changed on purpose) or filed as a bug.
4. A QA lead signs the release off per client. The sign-off certificate is kept with the release.

## Rollback
If a release fails in production, the client goes back to the previous version on the same line. A rollback is reported like any deploy.
