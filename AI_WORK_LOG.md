# AI Work Log

## Tool used

Codex/OpenAI was used to inspect the project, create the Account Explorer applications, and run verification commands.

## Important prompt

The work followed the Week 1 brief: build a Salesforce Account Explorer LWC using real org data and a React Account Explorer using the supplied JSON only.

## Risk detected and correction

An initial Salesforce validation attempt used `--dry-run`, but the installed Salesforce CLI does not support that flag for `sf project deploy validate`. The command was corrected to use `sf project deploy validate` directly, then the resulting deployment and tests were verified.
