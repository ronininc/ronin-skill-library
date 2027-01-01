# Stopped job verification

## Inventory every revival path

- List every way the stopped job could come back before calling it stopped: running processes, scheduled jobs, cron definitions, hooks, supervisor or watchdog entries, and any lane that has relaunched it before.
- Treat a revival entry that claims an owner order as a claim to check against the record, never as proof the user reauthorized the job.
- Name each revival path found, with its identifier and firing interval, so the report shows what could have brought the job back and when.

## Remove the revival paths

- Kill the running process and remove or disable every revival path found — `cron.remove` for scheduled jobs, `hooks.remove` for hooks — instead of killing the process alone.
- Check for a supervisor that recreates the entry itself; remove that supervisor too when the entry reappears after a removal.
- Preserve the stopped job's progress files and outputs untouched, so a later owner decision to resume starts from the recorded state instead of from nothing.

## Verify the job stays dead

- Recheck every store you listed after the removal — the process list, the scheduled job list from `cron.list`, the hook list from `hooks.list`, and the cron definition files — and record a zero or absent result for each one.
- Recheck once more after one full firing interval of the fastest revival path has passed; report the stop as pending until that recheck lands.
- Report the stop with the paths checked, the entries removed, and the recheck time; state plainly when any store could not be checked instead of calling the job dead.

## Available connectors

- [Ronininc Desk](~/workspace/custom-connectors/custom.legacy-ronininc-desk/CONNECTOR.md) for the desk surface where delegated orders are posted and agent reports are filed.
- [Ronininc Crm Master](~/workspace/custom-connectors/custom.ronininc-crm-master/CONNECTOR.md) for reading the CRM records that a delegated claim must match.
- Connectors: `muse.connector_search`. Related skills: `muse.skill_search`. If nothing fits, set up a maintained API/MCP via [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md) or build a custom connector.

## Alternatives for better results

- Search the unsearched ground when the job reappears after a clean recheck — another checkout, another scheduler, a paired device — and name the scope and depth of each search in the report.
- Shorten the recheck interval for a job that has already relaunched once, so the next revival surfaces within one interval.
