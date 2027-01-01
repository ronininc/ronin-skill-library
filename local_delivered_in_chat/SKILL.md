# Delivered-in-Chat Verification

## Deliver the text in the chat itself

- Deliver a document, MD, order or command the user asked for in the chat as text in a chat message, complete in that message or in numbered consecutive parts that together cover it completely.

- Create no file on the user's Mac for a chat delivery, and create a file only when the user explicitly asks for one.

- Split a long delivery into numbered consecutive parts only when one message cannot hold it, and name the total part count before the first part so the user can tell when the delivery is complete.

## Claim delivery only from the sent message

- Say a document, MD or command is in the chat only after its complete text has actually been sent as a chat message in that moment.

- Treat spoken delivery as no delivery at all, and never describe a spoken summary or a promise to send as the text being in the chat.

- Check the sent message before you claim delivery, and confirm the text is present and complete rather than truncated or missing.

- Resend the complete text when the sent message is truncated or absent, and never repeat the delivery claim in place of the resend.

- Own a false delivery claim in one sentence when the user corrects it, then redeliver the complete text without defending the earlier claim.

## Check completeness before you claim

- Compare the sent text against its source before claiming delivery, checking the opening lines, the closing lines and every number and name in between.

- Confirm no section is silently dropped, and confirm a command delivery contains the command text itself rather than a description of it.

- Stop and name what you could not retrieve when the source is unavailable, rather than reconstructing a plausible version from memory.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Ask the user which part they need first when a document is too long to send whole, then deliver that part completely before moving on.

- Deliver a command the user will paste through the preflight checks in `paste_safe_command_delivery`, and deliver an exact passage through `local_verbatim_readback` when the user asked for verbatim text.
