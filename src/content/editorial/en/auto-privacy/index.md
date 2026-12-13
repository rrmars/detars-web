---
locale: "en"
section: "auto-privacy"
slug: "index"
title: "Auto Privacy in DeTars"
seoTitle: "Auto Privacy in DeTars: let AI review contracts without exposing real names"
description: "DeTars Auto Privacy swaps names and other sensitive text for aliases on your computer before anything reaches the model, then restores them in your own view. How it differs from redaction, five use cases, and how privacy models compare."
order: 0
---

**Hide the names. Keep the story straight.**

Before asking AI to compare two contracts, you save a scratch copy. You swap the companies for letters and the people for numbers. Nine clauses in, the answer comes back: “Payment responsibility has moved from Company B to Company A.”

You spend the next ten minutes flipping back through your decoder ring, muttering one question:

**Who on earth is Company A?**

## Auto Privacy and redaction are two different jobs

You redact a document to hand it to someone else. DeTars Auto Privacy exists so AI can help you work—and hand back something you can actually read.

Switch on Auto Privacy before sending the first message in a supported Cowork task. Locally on your computer, DeTars swaps detected sensitive text for consistent aliases before anything reaches the model. Flip to **Model view** to inspect the exact aliases sent out. Flip back to **My view** and the real names return on your device—no decoder ring, no second manual pass.

**One agreement, two views · Fictional example, simplified aliases**

> Model view: In the old draft, Company A signs off and Company B pays. In the new draft, Company A does both.

> My view: In the old draft, Brookside Books signs off and Valley Press pays. In the new draft, Brookside Books does both.

With the real names back in place, the real question jumps off the page: **“Brookside Books only ever accepted delivery. Who agreed to stick the bookstore with the bill?”**

## Five jobs where skipping the double manual swap pays off immediately

**Lawyers and in-house counsel · Two agreements, three look-alike company names.** Compare the master contract, the addendum and the email thread to see who delivers, signs and pays. Check that company names and contacts are masked for the model while clause numbers and deadlines stay legible; what lands back on your desk is an internal table with real names and exact citations.

**Procurement and partnerships · Sometimes an ordinary word is the secret.** *Paper Plane* is an unannounced project, and your vendor uses two abbreviations in email. Add the code name, full name and both abbreviations to **Always mask** before comparing three delivery quotes; for whole sensitive passages like target pricing, formulas or strategy, bring in only the sections the comparison actually needs.

**Public service · Hide the birthday, keep the deadline.** For correspondence cleared for AI assistance, verify names, phone numbers, street addresses and dates of birth, then ask for a timeline that keeps June 12 receipt and the June 19 response deadline crystal clear. Back in My view, staff follow up by real name.

**Investigators and case teams · Three witnesses, one afternoon.** Working with authorized text records, give each witness a stable alias and map who saw what firsthand, who heard it secondhand and where two accounts collide. Verify in Model view that no stray name, birthday or phone number slipped through, then check the timeline against the originals in My view.

**At home · Sorting out a parent’s insurance mail.** You just need to know which receipt is missing and who to call tomorrow. Let detection mask names and contact details, drop any sensitive policy number into **Always mask**, and read your finished call list with real names restored.

## Already using a privacy model or redaction tool? Should you switch?

- **Stay put** if you’ve already wired a detector into your systems with a tuned vocabulary and review flow. If you’re curious how detection compares on its own, you can benchmark the open DeTars-PII model independently.
- **Stay put** with dedicated redaction and review tools whenever you’re producing an irreversibly scrubbed copy for external release. Auto Privacy keeps your originals intact, and local working drafts carry real names.
- **Switch** if you spend every week swapping real names out before prompting AI and stitching them back in after every revision. DeTars collapses detection, aliasing, inspection and local restoration into one task.

## Picking a privacy detector? Ask two opposite questions.

**What slipped through? And how many useful words got wiped out?**

Don’t pick on averages alone. Run a fictional snippet shaped like the files you actually touch—a repeated name, two look-alike companies, a date of birth, a delivery date and a project code only your team would spot:

> “Contact: Maya Brook. Date of birth: February 3, 1990. Brookside Books will deliver to Brookside Print by June 19. Project: Paper Plane. Notify Maya Brook after acceptance.”

**Published by the DeTars team · DeTars-PII 3.1**

We evaluated models across 600 newly generated synthetic documents in ten languages. Below are three models averaged across languages: **Missed** measures the share of sensitive characters left unmasked; **Overmasked per 1,000** counts ordinary characters masked per thousand input characters.

| Detector | Missed | Overmasked per 1,000 |
|:--|--:|--:|
| DeTars-PII | **4.0%** | 12.2 |
| Urchade GLiNER multi-PII | 7.2% | 31.0 |
| OpenAI Privacy Filter | 21.3% | **7.1** |

The trade-off is plain. Across this suite, DeTars-PII left the smallest share of sensitive text exposed, while OpenAI Privacy Filter preserved more ordinary text. By language, Urchade missed fewer sensitive characters than DeTars-PII in Korean and Portuguese, at the cost of masking more than twice as much ordinary text.

One scope detail matters if you work on commercial deals: this test scores company names, which OpenAI Privacy Filter doesn’t treat as a separate category. Before you commit, run a fictional sample in your own language and document format and judge with your own eyes.

[Results and test design](https://huggingface.co/DeTars/DeTars-PII) · [Compare using fictional text](https://huggingface.co/spaces/DeTars/DeTars-PII-Compare)

## Three quick checks on your first task

1. **Lock down known secrets before you send.** Put client names, abbreviations and project codes into **Always mask** up front—the preview shows what’s been caught so far, not an exhaustive audit of every attachment. Check **real-name search** settings too: company names and addresses can be searched in plain text by default, so switch those off on sensitive tasks, or simply tell the team not to search the web when comparing two documents.
2. **Feed it extractable text.** Auto Privacy works on Word, PDF, Excel and text emails—it doesn’t blur pixels inside photos or scanned pages. Keep material restricted to local-only or air-gapped use in its approved environment.
3. **Glance at the panel while working, and check the final file before sending it out.** In the task’s privacy panel, scan real terms, aliases and counts; any miss you patch applies to subsequent requests. **Before sharing externally, check the final deliverable itself**—a local working draft carries restored real names and is not a redacted copy.

[Back to the guide](/switch/#office-work) · [Download DeTars](/download/)
