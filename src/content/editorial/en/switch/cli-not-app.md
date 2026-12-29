---
locale: "en"
section: "switch"
slug: "cli-not-app"
title: "After the Claude Desktop remote-scanner uproar: uninstall the app, keep the CLI, and run it in DeTars"
seoTitle: "Skip Claude Desktop: keep Claude Code CLI and use DeTars as your desktop app | DeTars"
description: "After Claude Desktop was caught shipping Umber Finch—a remotely activated device scanner—plenty of people want the app off their machine without going back to a bare terminal. Uninstall the vendor app, keep the lightweight CLI, and let DeTars handle the desktop UI, local memory and model switching."
order: 110
lane: "already"
teaser: "You don’t have to keep a model vendor’s heavy desktop app on your machine just to use its models. Keep the lightweight CLI, and put your workspace in DeTars."
---

Over the past couple of days, developer feeds erupted over one discovery.

X user `@WildVariable` unpacked the Claude Desktop installer and found a hidden ~256 KB AES-256-GCM encrypted WebAssembly payload called `Umber Finch`. The decryption key wasn’t stored locally—Anthropic’s servers delivered it remotely. In other words, **the vendor could switch the scanner on and off without pushing a new installer, and users had no toggle to disable it.**

In offline testing, the module ran 153 system queries and assembled a 136-field report: TPM hardware keys, motherboard and BIOS info, local TCP listening ports, proxy settings, `hosts` file changes, and even five-second keyboard and mouse event counts inside the window.

Once it surfaced, an Anthropic team member acknowledged it was an anti-abuse test aimed at account resellers, said it didn’t read chat history, confirmed the test was shut off, and removed the module in stable release `20.3155.2` (Windows and macOS).

Still, the sharpest question from the community remains unanswered:

> **They removed it because someone unpacked the binary and caught it. What about next time?**

---

## You wanted the model—not a vendor’s heavy app camped on your machine

Step back for a second: why did people install Claude Desktop in the first place?

Because they wanted a clean graphical workspace—projects, file previews, Cowork—instead of living inside a black terminal window all day.

What this episode made painfully clear is simple: **when the model vendor also owns the privileged desktop app sitting on your computer, it always has an incentive to turn your workspace into an anti-abuse probe, telemetry funnel and lock-in surface.**

Yet there was one crucial detail buried inside the teardown report:

**`Umber Finch` was found inside Claude Desktop—not inside Claude Code CLI.**

Which points to a much smarter move than rage-canceling your subscription:

<p class="pull"><strong>Uninstall the vendor’s heavy desktop app. Keep the lightweight CLI, and let DeTars be your desktop client.</strong></p>

---

## How “CLI + DeTars” works in practice

You don’t have to retreat to a bare command line to get a vendor’s desktop app off your computer—and you don’t have to waste a subscription you already paid for.

### 1. Keep every dollar of your existing subscription

Uninstall Claude Desktop and keep only the lightweight **Claude Code CLI** on your machine (the same goes for **Codex** and **Antigravity** CLIs).

Open DeTars and plug your signed-in CLI straight in as your main model—or as a colleague you delegate work to. It runs on the subscription you already pay for. **Bring your own subscription or API key and DeTars is free to use**—no second monthly bill.

### 2. Bring your old sessions over in four clicks before you delete the app

A lot of people hesitate to uninstall Claude Desktop because weeks of project threads and legacy local Cowork tasks are sitting inside it.

No copy-pasting required. Open **Settings → Import Claude Tasks** in DeTars, click **Scan local data**, pick the projects you want, and hit **Start import** (full walkthrough: [Move your Claude Code context into DeTars in a few clicks](/switch/import-claude-code/)).

Everything runs strictly on your machine: **nothing is uploaded, and your original files stay untouched.** Your code repositories stay right where they are, conversation history and local attachments come over in seconds, and you can uninstall the vendor app with zero second thoughts.

### 3. Get your graphical workspace back—and upgrade to an AI team

Dropping the vendor app doesn’t mean settling for a thin chat wrapper. DeTars gives you a full desktop workspace built for real work:

- Every task gets its own Director to break down work, delegate to colleagues in parallel and check the results;
- Your [Chief of Staff](/ai-team/) watches across tasks for conflicts, blockers and decisions that actually need you;
- Dedicated [Packs](/packs/) cover [Programming](/packs/coding/), [Content Research](/packs/research/), [AI Video](/packs/ai-video/), [Video Editor](/packs/talking-head/), [Data Studio](/packs/data-studio/) and [Creative Writing](/packs/creative-writing/) out of the box;
- Away from your desk, connect your Chief of Staff to **WeChat, Feishu/Lark, Telegram, Slack or Discord** to assign work and get results on your phone.

### 4. Take control back: local memory, Auto Privacy and instant model switching

Let’s be upfront about the boundary: **switching to a CLI does not make you invisible.** Any CLI talking to a model vendor still sends account identifiers, working directory or Git context, and some upstream telemetry as part of its protocol—no third-party client can magically erase that.

What replacing the vendor’s desktop app with an independent client like DeTars *does* change is who holds the leverage:

- **Your memory stays on your disk**: notes and long-term memory live locally on your computer and carry across workspaces, instead of being staked on one AI company ([Why stake your long-term memory on a single AI company?](/switch/whose-memory/));
- **Mask sensitive details before they leave your machine**: working on client contracts, staff lists or financials? Flip on [Auto Privacy](/auto-privacy/) so names, phone numbers and other sensitive details are replaced with placeholders locally before reaching a cloud model, then restored on your screen;
- **Always keep an exit**: use Claude Code CLI today; if you hit a cap tomorrow—or decide you’re done with a vendor altogether—**switch straight to DeepSeek, GPT, Gemini or 20+ API providers inside the exact same task**, even hundreds of thousands of tokens in, without reinstalling your workspace or starting over.

---

## Models are utilities. Your desktop client should stay on your side.

For the past two years, the default habit has been: “use a vendor’s model, install that vendor’s app.”

`Umber Finch` just surfaced a truth that was coming sooner or later: **a model vendor’s incentives will always pull its desktop app toward more telemetry, tighter control and deeper lock-in.**

Treat models like utilities—plug in whichever one is best or sharpest this month. Keep the desktop client that lives on your machine and holds your working history in the hands of an independent third party that is only on your side.

No drama required. Uninstall the heavy vendor app, keep the lightweight CLI, and let DeTars run the desk.

[Download DeTars](/download/)—plug in your local CLI and start free with the subscriptions you already pay for.
