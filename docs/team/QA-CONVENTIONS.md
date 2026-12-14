# QA conventions for Kaui

Working agreements for the people who review and maintain Kaui's automated tests.

## What a good test looks like
- One user goal per test, written as a sentence a non-engineer can read ("An admin opens Payments and sees its heading").
- Tests sign in as the admin user and choose the **Default Test Tenant** before doing anything else.
- Tests read data, they do not delete it. A test that creates data names it uniquely so runs never collide.
- Screens are reached through page objects, never through raw selectors inside a test.

## Reviewing a new or repaired test
- Read the plan before the code: does it check what the ticket or screen actually promises?
- A repair (heal) should change the locator or the expected text, not the intent of the test. If the intent changed, decline it and file a ticket.
- Every merged test lives on the `demo` branch of this repository, grouped by feature folder.

## When a test fails
- First question: did the app change on purpose? Check the release notes and the Jira fix version.
- If yes, repair the test. If no, file a bug in Jira with the run link and the failing step.
- A test that fails for a reason nobody can explain is quarantined for that client, not deleted.
