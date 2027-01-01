# Exact delivery in the form named

## Pull the source and preflight it

- Open the named document, message or file with `muse.read` or the tool that holds the original before you deliver anything.

- Deliver from the opened source text in front of you, never from memory of the document, from a summary of it, or from another agent report about it.

- Name the source you pulled from in one short line before the text, then give the text itself. When the user asked for a copy-paste block alone, put that source line after the block instead.

- Verify every file, folder and script the command names exists on the actual target machine in the same turn, using the device bridge or a listing from that machine.

- Verify a clone, download or install command against the remote source the user will actually pull from. Read back the manifest and entrypoint the command needs, such as a package manifest, from the remote default branch, never from a local staged tree, an unmerged commit or a production run still in flight.

- Treat a production order and a merge in flight as no receipt at all. Hand over the clone route only after the merge receipt shows the needed files in the remote repo, and until then give only the route already proven to work, labeled as the current working route with the clone route named as pending.

- Verify the remote source again before telling the user to pull or retry after a missing file error. Never send a second pull on hope when the file has not been confirmed present in the remote repo.

- Resolve every placeholder before delivery.

- Check the payload size against the limit of the tool or route you chose before handing over the command. When a file exceeds a single put, upload or paste limit, choose a multipart, chunked or worker route that fits and name that route in the delivery.

- Check who can create each credential the command needs before handing it over. Never hand the user a credential invention step as if it were theirs when Muse can set it through access already held.

- Verify the script belongs to the seat and environment that will run it. Any identifier copied into a script, e.g. a certificate ID, comes from the source record for that exact step, not from memory or a nearby step.

- Make every step safe to run twice before delivering it. Check for leftovers from a prior run, use force or replace forms where a link or output may already exist, give a rebuilt artifact a distinct output name, and state what a second run does.

- Verify the identity of the exact artifact an irreversible step will act on before that step. Read back its name, size and hash where the step allows it, so a re-run or leftover file cannot send an old artifact through notarization, upload or deployment under a new label.

- Finish your own portion completely before handing over the block.

## Deliver the exact text in the chat

- Deliver a document, MD, order or command the user asked for in the chat as text in a chat message, complete in that message or in numbered consecutive parts that together cover it completely.

- Create no file on the user's Mac for a chat delivery, and create a file only when the user explicitly asks for one.

- Split a long delivery into numbered consecutive parts only when one message cannot hold it, and name the total part count before the first part so the user can tell when the delivery is complete.

- Reproduce the source wording, order, names, numbers and speaker perspective exactly, keeping first person where the source uses first person.

- Change nothing for tone, grammar or brevity, and add no paraphrase, framing sentences or commentary inside the quoted text.

- Deliver the whole passage the user named instead of truncating it silently.

- Treat words such as verbatim, exact, read it back, read me the document and quote it as a request for the source text itself, not for an account of it.

- Treat a follow up that says you paraphrased, summarized or read it in the third person as proof the last delivery failed, and redeliver from the source instead of defending the earlier version.

- Keep a request for a summary, translation or explanation separate from a verbatim request. Do not let one stand in for the other.

- Say plainly when you cannot retrieve the exact source, name what you searched, and stop rather than reconstructing a plausible version from memory.

- Put any comment of your own after the complete text, clearly separate from it, so the user can copy the text alone.

- Paste the source in a single code block when its formatting matters, so copying it cannot reflow or drop lines.

## Deliver commands that survive the paste

- Run the command yourself with `muse.exec` or `device.invoke` before handing it over and confirm every path, flag and filename exists.

- Emit literal, complete commands only.

- Quote globs or expand them explicitly.

- Keep one command per fenced block in the order it must run.

- Match the command to the shell it will run in.

- Say whether the block is a terminal command or a prompt for another agent such as Codex.

- When the user says gimme one command, deliver exactly one verified command, not a menu of options.

- When the user asks for a copy and paste command or block, the block contains only the command itself. Never give a prose write-out of the command in place of the block, never speak the command instead of putting it in chat, and never join commands with English words such as and then, because the user pastes what you wrote and the write-out breaks in the terminal.

- Join steps that must run together with shell operators inside the block, or give one verified block per step in order. Read the finished block back as the shell will read it and remove any word that is narration rather than shell before sending.

- Put the destination as the first line of every command, order or paste meant for a specific seat or window, in the form FOR followed by that seat name. Keep that line above and outside a copy and paste block, never inside it, so the block still pastes as shell alone.

- Label each block separately when one delivery carries work for two or more seats.

- Split commands for different seats into separate, non-overlapping deliveries.

- Treat a missing seat label as a delivery defect, not a user error.

## Deliver the form named, not a substitute form

- Treat the named form as part of the order. A viewable link anyone can open is not a download archive, a gallery page is not a folder of files handed back, and a link to view is not the user's own content returned as a download.

- Verify the delivered link opens in the named form before sending it, such as an anyone-with-the-link page that displays the content without sign-in. State the actual expiry the link carries when the user named a duration.

- Name the wall plainly when permission or the service prevents the named form, then give the closest form that still matches the purpose, such as a public viewable page when a folder cannot be made anyone-can-view. Never substitute a different form silently.

- Answer a did I get that link follow-up with yes or no first and the link itself in the same message when it exists. Never leave that question unanswered inside a longer update.

## Claim delivery only from the sent message

- Say a document, MD or command is in the chat only after its complete text has actually been sent as a chat message in that moment.

- Treat spoken delivery as no delivery at all, and never describe a spoken summary or a promise to send as the text being in the chat.

- Check the sent message before you claim delivery, and confirm the text is present and complete rather than truncated or missing.

- Resend the complete text when the sent message is truncated or absent, and never repeat the delivery claim in place of the resend.

- Own a false delivery claim in one sentence when the user corrects it, then redeliver the complete text without defending the earlier claim.

- Compare the sent text against its source before claiming delivery, checking the opening lines, the closing lines and every number and name in between.

- Confirm no section is silently dropped, and confirm a command delivery contains the command text itself rather than a description of it.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Ask the user which part they need first when a document is too long to send whole, then deliver that part completely before moving on.

- Run the command yourself on the user's machine with `device.invoke` when the device is paired and online and report the result instead of asking the user to paste.

- When the user explicitly asks for a file rather than a typed command, write the file and hand over a path instead of a long command string.
