---
name: hands-of-horus
description: Hands of Horus — Kingmaker's sovereign device-control layer (renamed Peekaboo): ambient pattern observation on the owner's device, proactive takeover offers for recurring routines, execution through already-granted Accessibility/Screen Recording permissions that persist across updates and are never re-asked, finished work waiting for owner pick/approval, receipt per action. Interaction model distilled from @marc.kaz reel Dgu3JCQMNOW (Demi AI ad, 2026-12-09) at Robbie's order "This is how hands of Horus should be" (2026-12-15). Use when Kingmaker must drive native apps/windows with no API, notice a recurring manual routine and offer to take it over, or prove device-control readiness.
---

# Hands of Horus — Distilled Skillset

Distilled 2026-12-15 from @marc.kaz (Marc Kaz) reel
Dgu3JCQMNOW (shortcode verified in returned permalink
`https://www.instagram.com/reel/Dgu3JCQMNOW/`; posted
2026-12-09, 55.9s, 210 likes / 14 comments / 16,453 plays
at fetch, caption marked #ad, referral-code funnel,
tagged @officialdemiai). The reel is a paid promotion for
"Demi AI," an invite-only Mac assistant. Robbie's ruling
on it: "This is how hands of Horus should be." This
skillset is that interaction model mapped onto Kingmaker's
own device control — not an endorsement of, or dependency
on, the advertised product. Every product claim below is
unverified (see Walls).

## What the reel shows (claims as presented, unverified)

- An assistant that "lives on this Mac" and "comes to
  you" — the user does not go to it or type prompts
  ("haven't typed a prompt in days").
- It noticed a recurring manual routine — every morning
  digging through GitHub, Hacker News, and X for trending
  repos — and offered to take the whole thing over.
- No setup: "I never set it up. No prompts, no
  workflows."
- The finished output (a shortlist of top repos, what's
  blowing up and why) is already waiting when he returns;
  he just picks one.
- Screen recordings show the app interface, automated
  daily reports, and settings for proactive takeover
  offers. Mac-only, invite-only, referral code.

## The distilled sequence (the Hands of Horus model)

1. **Resident, not summoned.** The hands live on the
   device, already permitted, already watching. Control
   is a standing capability, not a session the owner
   starts and configures each time.
2. **Notice the routine.** Repeated manual patterns on
   the device (same apps, same morning dig, same
   copy-paste chain) are detected locally and named.
3. **Offer the takeover.** Kingmaker proposes taking the
   routine over — one conversational offer, semantic
   yes/no, never a workflow-builder form. The offer is
   the setup.
4. **Execute with granted hands.** On yes, the routine
   runs through Hands of Horus device control (type,
   windows, apps, signed-in surfaces when no API) under
   permissions Robbie already granted. No re-ask, ever;
   the grant persists across updates by code, not by
   Robbie re-clicking allow.
5. **Work waiting, owner picks.** Output lands finished
   — shortlist, draft, prepared action — and the owner
   picks/approves. Conversation is the control plane;
   approval is semantic, never a hardcoded phrase.
6. **Receipt or it didn't happen.** Every device action
   leaves a local receipt: what was driven, what changed,
   proof screenshot/state read-back. Readiness is proven
   by a harmless local action, not by a status flag.

## Components (each independently callable)

- `readiness-proof` — prove the hands actually work on
  a named machine: helper present, Accessibility/Screen
  Recording grant read from the OS (not inferred),
  one harmless local-app action executed and read back,
  receipt filed. A helper error response is a NOT-READY
  verdict, never silently treated as ready (the
  2026-12-12 bug, below).
- `permission-persistence` — grants survive updates,
  reinstalls of Kingmaker copies, and machine copies:
  stable helper identity/signing, grant state verified
  in code at startup, self-repair path that uses
  already-granted access instead of asking Robbie.
- `routine-notice` — local pattern detection over device
  activity (apps, windows, repeated sequences, time of
  day) producing a named routine candidate with evidence
  count. Observation stays on device; only the distillate
  (the offer) travels.
- `takeover-offer` — the conversational offer: what was
  noticed, what Kingmaker will do instead, what the
  owner still decides. One offer per routine; a no is
  recorded and not re-pitched on a drip.
- `device-execute` — drive native apps/windows through
  Hands of Horus when no API exists: Kingmaker decides
  and verifies, hands manipulate. In-app assignment makes
  controls available; it does not authorize every action —
  NEVER-list actions (third-party sends, deploys,
  payments, owner-data deletion, permission/account
  changes) still stop for Robbie's explicit yes.
- `waiting-work` — finished output presented for pick/
  approval (shortlist with why, draft ready to send,
  action prepared), batched, no notification drip:
  unasked contact only for money, fires, a decision only
  Robbie can make, or a requested result.
- `action-receipt` — per-action local ledger: machine,
  app/window, action, before/after state, proof. The
  method loop closes here: conduct → evaluate → write
  the improved method → conduct again.

## Rules

- **Permissions already granted are granted.** Robbie
  granted Accessibility/Screen Recording on multiple
  copies and machines including the studio (2026-12-12).
  Never re-ask, never send him to click an allow button,
  never let a helper's not-granted report override his
  grant — fix the code so it persists.
- **Exact seat attribution.** Dot has full device access
  on the studio Ultra, including credentials; Hoid/Muse
  does not. Say which seat holds access; a readiness
  claim names the machine it was proven on.
- **Sovereign / local.** Observation, pattern detection,
  receipts, and control stay on the owner's device and
  local network. Internet legs go through Scripture
  Armor's handshake against the accepted-handoffs
  allowlist; unknown endpoint = deny + report. No
  personal data leaves the device to learn a routine.
- **Proactive ≠ autonomous.** Framing is "one command,
  many actions": the offer and the finished work come to
  Robbie; the decision stays his. Deterministic workers
  run the taken-over routine the same way every time,
  and checking shortens as the work shortens.
- **No prompt/workflow burden.** If Robbie has to type
  the prompt, build the workflow, or configure the
  schedule, the takeover failed. Noticing + offer +
  waiting work is the whole interface.
- **API first, hands when no API.** Hands of Horus is
  the device-level fallback that makes "no API" a
  non-answer, not the default route where a governed
  connector exists.

## Gap vs current state (2026-12-12 readiness bug)

- Dot found the bug: the studio helper reports
  Accessibility/Screen Recording not granted, but
  Kingmaker's readiness check ignores that response
  because it is flagged as an error and treats
  unavailable screen controls as ready. That is the
  exact inverse of this model: the hands claim ready
  while unable to act, and the failure surfaces as
  Robbie being asked for permissions he already gave.
- Toggle state on the studio was never verified either
  way (remote view could not see System Settings);
  patch, harmless-action receipt, and production push
  were all still pending at last record. Nothing here
  is proven until `readiness-proof` passes on the
  studio seat, by Dot.
- No job-dispatch route with receipts yet on the studio
  (Dot, 2026-12-12): desktop controls exist, the
  dispatch + receipt loop in this skillset does not.

## Proof

- Readiness: OS-read grant state + harmless local action
  + read-back, receipted, per machine. A status flag
  alone is fixture-grade.
- Persistence: update/reinstall Kingmaker, hands still
  work with zero permission prompts to Robbie.
- Takeover: a real recurring routine noticed, offered,
  accepted, run deterministically, finished work waiting
  — end to end on the real device, receipts attached.
- Sovereign: routine learning with network denied still
  notices and offers; internet legs show handshake
  receipts.

## Walls / unverified

- Demi AI claims are ad claims: "noticed and offered,"
  "no prompts, no workflows," days without typing —
  no independent reproduction, no pricing/privacy/
  data-flow disclosure in the reel, invite-only funnel
  with referral code. How it observes (screen, browser,
  app telemetry), where observation data goes, and what
  permissions it holds are unstated. Nothing is adopted
  from the product; only the interaction model Robbie
  pointed at.
- Whether proactive observation can run within macOS
  permission surfaces without degrading into
  screen-scraping everything is an engineering question
  for the build, answered by the proof gates above —
  not assumed from the ad.
- Studio readiness remains unproven until Dot's patch +
  receipt land; this skillset does not claim otherwise.

## Registration

Ronin library: `~/workspace/custom-skills/hands-of-horus/`
(indexed in `~/workspace/custom-skills/INDEX.md`).
Spec: `~/workspace/your_files/hands-of-horus-spec-2026-12-15.md`.
CRM methods registration queued — see
`~/workspace/custom-skills/REGISTRATION-QUEUE.md`; this
file is the distilled source of truth until the CRM
entry lands and points back here.
