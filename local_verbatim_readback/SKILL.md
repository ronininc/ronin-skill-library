# Verbatim Readback

## Recognize a verbatim request

- Treat words such as verbatim, exact, read it back, read me the document and quote it as a request for the source text itself, not for an account of it.

- Treat a follow up that says you paraphrased, summarized or read it in the third person as proof the last delivery failed, and redeliver from the source instead of defending the earlier version.

- Keep a request for a summary, translation or explanation separate from a verbatim request, and deliver only the form the user named.

## Pull the source before delivering

- Open the named document, message or file with `muse.read` or the tool that holds the original before you deliver anything.

- Deliver from the opened source text in front of you, never from memory of the document, from a summary of it, or from another agent report about it.

- Name the source you pulled from in one short line before the text, then give the text itself.

## Deliver the text exactly

- Reproduce the source wording, order, names, numbers and speaker perspective exactly, keeping first person where the source uses first person.

- Change nothing for tone, grammar or brevity, and add no paraphrase, framing sentences or commentary inside the quoted text.

- Deliver the whole passage the user named, and when it is too long for one message, deliver it in numbered consecutive parts that together cover it completely instead of truncating it silently.

- Say plainly when you cannot retrieve the exact source, name what you searched, and stop rather than reconstructing a plausible version from memory.

## Check the delivery before sending

- Compare the delivery against the opened source once before sending, checking the opening lines, the closing lines and every number and name in between.

- Confirm the delivery contains no third person retelling of a first person source and no section silently dropped.

- Put any comment of your own after the complete text, clearly separate from it, so the user can copy the text alone.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Paste the source in a single code block when its formatting matters, so copying it cannot reflow or drop lines.

- Read the source aloud with `muse.skill_search` matched spoken audio guidance only when the user asked for listening rather than text, and keep the wording from the same opened source.
