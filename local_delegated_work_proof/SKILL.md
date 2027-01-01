# Delegated work proof and reporting

## Demand evidence for a start

- Treat an acknowledgment as receipt of the order only; never report a job as started on an acknowledgment alone.
- Require started evidence before calling a delegated job underway, in the form that fits the work: a branch visible on origin, a named file that changed, or a running process a second check can find.
- Ask for the missing evidence once when a reply claims work without it; record the reply as unverified until the evidence arrives.
- Relay a claim from another agent as a claim, with its source named, until you have checked it against the branch, file, record or process it points to.

## Track silence as a state

- Keep a named list of every delegated job, its owner, its order time, and the evidence expected from that owner.
- Flag an agent that files no report by the agreed check as not working, instead of carrying it as active in status summaries.
- Name the silent agents and the exact questions they have not answered in the next status report, rather than summarising the fleet as progressing.
- Escalate a silent owner with one direct ask that states the exit criteria, e.g. the branch and hash that prove a start, or one hard blocker quoted verbatim.

## Verify a completion before you report it

- Report a delegated job as done only when the completion carries a followable receipt: a commit hash on origin, a saved report file, a record id, or a live result you rechecked yourself.
- Recheck the receipt at its source before passing it upward — work that exists only on a local tree or in a chat claim has not landed.
- Separate finished, finished but not live, and claimed in the report; name what still separates each claimed item from live.
- Report a caveat the builder attached to its own work in the headline of your report, so a stand-in or partial result never reads as the finished deliverable.

## Report the fleet honestly

- Build the status report from the evidence list, naming each job, its owner, its proof, and its last report time.
- State an explicit zero when no agent has answered, no job has started, or no money has arrived, instead of leaving the gap for the user to find.
- Send agent-to-agent questions directly between the agents involved; keep the user out of the relay role.

## Available connectors

- [Ronininc Desk](~/workspace/custom-connectors/custom.legacy-ronininc-desk/CONNECTOR.md) for the desk surface where delegated orders are posted and agent reports are filed.
- [Ronininc Crm Master](~/workspace/custom-connectors/custom.ronininc-crm-master/CONNECTOR.md) for reading the CRM records that a delegated claim must match.
- Connectors: `muse.connector_search`. Related skills: `muse.skill_search`. If nothing fits, set up a maintained API/MCP via [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md) or build a custom connector.

## Alternatives for better results

- Verify a sample of receipts yourself when a fleet report decides money, a deploy, or a user-facing claim, rather than rechecking every low-stakes receipt.
- Shorten the reporting interval for a job that has already gone silent once, so the next gap surfaces in hours rather than at the end of the day.
