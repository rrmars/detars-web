---
locale: "en"
section: "switch"
slug: "orca-eight-agents"
title: "Why a 46K-view Orca power-user guide is the best argument for switching to DeTars"
seoTitle: "Firefighting eight AIs in Orca? What a viral power-user guide reveals about Orca vs. DeTars | DeTars"
description: "An Orca power user shared a 6-step guide to running 8 AIs—and admitted week two was nonstop firefighting. Looking at the house rules, memory wipes and custom plugin he had to build makes it obvious why DeTars feels smoother out of the box."
order: 108
lane: "already"
teaser: "Everything an Orca power user had to bolt on with eight house rules, manual memory cleanups and a custom progress plugin comes built in with DeTars."
---

A few days ago, a long-form Orca field report took off on X.

Creator 数字生命king (`@shjinjn14110`) broke down how he runs eight AIs inside Orca to handle his daily workload. The post quickly crossed 46,000 views ([original post](https://x.com/shjinjn14110/status/2133866896998994408)), and in the accompanying 15-minute walkthrough video he noted that even Orca’s founder liked his setup.

Credit where it’s due: this isn’t an armchair review, and it isn’t a beginner struggling to install a tool. He genuinely uses Orca to run short-form video production, long-form articles, client records and utility scripts—and he went so far as to build and publish his own plugin in [Orca’s community plugin directory](https://orca.dev/plugins/kingkk469/orca-cloud-progress) to hold the workflow together.

Which is exactly why the candid confession at the top of his post hits so hard:

> **“Week one ran on novelty. Week two was nonstop firefighting: everything slowed to a crawl, tokens burned out of nowhere, one rule change made the bots fight each other, and once enough tasks were running I had no idea which one had stalled.”**

Read through his six-step playbook and watch the walkthrough, and something ironic jumps out:

**A viral guide meant to show how great Orca is ends up being the cleanest case for why DeTars is easier to live with.**

---

## Five layers of “company structure” he had to build for Orca by hand

Lay his firefighting checklist out side by side, and you’ll see that more than half the work went into patching a missing organizational layer with **prompt discipline, manual window hygiene and custom plugins**.

### 1. “Everything slowed down and burned tokens” → Enforcing a strict “meeting room vs. workshop” rule, plus manual relay cards

The most natural thing for a new Orca user to do is keep working inside the Bot that already knows them best. The creator has to warn viewers away from that immediately: do real work inside a Bot and within two days the context bloats, replies crawl, and every message re-reads the entire history until your token budget blows up.

So you first create a blank “Master Control” Bot and paste in a long prompt forcing it to only set direction, dispatch work, and reply with a single line (“sent”) while every real job opens in a fresh project window. When a task runs long, you also have to make it write a 25-line progress card and **manually open a brand-new window to hand off the baton**.

**With DeTars:**  
Your [Chief of Staff](/ai-team/) (watching the big picture) and your individual Cowork tasks with their own Directors (doing the work) are separated by design—not by hoping an AI remembers your prompt rules.  
And long tasks don’t break when context grows: DeTars handles context compression and continuity natively. Even if a job runs for days and builds up over 900K tokens, you can switch halfway to a model with a much smaller context window and keep going—no 25-line relay cards, no manual window swaps.

### 2. “One rule change made the bots fight each other” → Turning off built-in memory and wiping it weekly by hand

After testing it himself, the creator gives a blunt recommendation: **turn off Orca’s built-in nightly auto-memory**—it sweeps in too much noise and gets messy fast.

His fix is to build a three-tier LLM Wiki on the side, prune it manually every week, and funnel every shared rule, tone guideline and naming convention into one master rulebook so updating one Bot doesn’t leave five others contradicting it.

**With DeTars:**  
Your notes and long-term memory live on your own hard drive (notes are plain Markdown files), stay intact when you switch models, and are shared across workspaces—so you aren’t copy-pasting the same context and guardrails into eight separate windows. When you use a cloud model, only the inputs needed for the current task go to that provider; the accumulated context stays yours.  
Your Chief of Staff also reviews what DeTars remembers on a regular basis. If something drifted or you changed your mind, tell it once and it updates the record—no disabling native memory to reinvent it from scratch.

### 3. “Once enough tasks were running, I had no idea who stalled” → Broken handoffs forced him to write his own plugin

This is the most telling moment in the entire walkthrough.

In the video, he points straight at Orca’s blind spot: when one agent hands work off to another—say Antigravity finishes planning and passes execution to Codex—**you have no idea from the original thread how far Codex got, whether it’s stuck, or whether it’s done.** Things slip through the cracks, and before long you’re right back to being a human dispatcher clicking through windows hunting for status updates.

His solution? Build and open-source his own tracker ([Cloud Task Progress / `orca-cloud-progress`](https://orca.dev/plugins/kingkk469/orca-cloud-progress)) to stitch multi-agent status, elapsed time, blockers and deliverable previews into a sidebar dashboard.

Better yet, look right next to it in Orca’s own community plugin directory: you’ll find `Ensemble` (wrapping agents into a team with a lead and shared task board) and `Review Board` (isolating replies waiting for sign-off). **Wave after wave of power users are welding a lead, a task board and a review queue onto Orca themselves.**

**With DeTars:**  
The Claude Code, Codex and Antigravity already on your computer plug straight into DeTars too—as your main model or as colleagues you delegate work to.  
The difference is that handoffs don’t go dark. Each task has a Director that breaks the work down, delegates to colleagues in parallel, collects the outputs and checks them. Across tasks, your Chief of Staff surfaces blockers, conflicts and decisions that actually need your call.  
**You shouldn’t have to become a plugin developer just to see where your AIs are stuck.**

### 4. “Overnight loops burning through quota” → A wall of house rules acting as soft guardrails

To keep token bills from exploding, the creator had to codify an entire handbook of hard-won rules in prompts:

- Never let an AI do what a script can do;
- Slice every task into four tiers (L0 to L3);
- Forbid multi-model orchestration inside a Bot, or cache misses burn 100K tokens for nothing;
- Save command logs over 40 lines to disk and feed only a 15-line summary;
- Stop immediately after three failed attempts so an unattended loop doesn’t drain your quota overnight.

Every one of those lessons is real. The catch is that **prompt rules are soft guardrails**—the moment a long conversation drifts, models still slip. And every new user has to memorize, copy and tune that entire rulebook before they even start working.

**With DeTars:**  
Context compression, tool routing, specialist workflows and failure handling live in the product layer—so keeping your AIs from going off the rails isn’t a prompt-maintenance chore you carry around forever.

### 5. Running videos, articles and client ops inside a coding cockpit → Local players and four-pane juggling

Look closely at what those eight AIs are actually doing all day, and almost none of it is pure software engineering: short-form video batches, article formatting, client data verification, scripts and topic research.

Doing that inside a code-first IDE means spinning up a local web player on `127.0.0.1` just to preview a vertical video, and dragging tabs into three or four split panes to compare copy against footage.

**With DeTars:**  
Different kinds of work come with dedicated apps ([Packs](/packs/)) out of the box:

- Deep sourcing and verifiable reports live in [Content Research](/packs/research/);
- Short-form videos and talking-head cuts live in [AI Video](/packs/ai-video/) and [Video Editor](/packs/talking-head/)—built around story, pacing and text edits, with no DIY local player required;
- Long-form drafts and scripts live in [Creative Writing](/packs/creative-writing/);
- Client sheets and business tables drop straight into [Data Studio](/packs/data-studio/) for interactive charts;
- Real engineering work goes to [Programming](/packs/coding/), which maps the repo, makes changes and runs verification.

Underneath, it’s still the same model subscriptions you already pay for. Step into a different Pack, and the same brain picks up the right tools, playbook and delivery canvas—no retrofitting a coding bench into a content studio.

---

## And the part everyone loves most—no new model subscription—works the same way

A big reason people are willing to spend two weeks wrestling with Orca is simple: it doesn’t ask for another monthly AI bill.

DeTars doesn’t either:

- **Claude Code** and **Antigravity** already installed and signed in on your machine plug straight into DeTars as native models;
- Your **ChatGPT account (Codex quota)** connects directly too;
- Got credits elsewhere? DeTars supports **API keys from 20+ providers**;
- **Bring your own subscription or API key and DeTars is free to use**—or grab official DeTars credits if you’d rather skip managing keys altogether.

Away from your desk? Connect your Chief of Staff to **WeChat, Feishu/Lark, Telegram, Slack or Discord**—toss an idea in from your phone, answer a quick check-in, and get the finished work back in the chat you already keep open.

---

## Honestly: who should stick with Orca, and who will breathe easier in DeTars

Put that 46K-view field report next to this breakdown, and the line between the two tools is crystal clear.

**Stick with Orca if:**
- You genuinely enjoy tinkering—you want **MIT open source**, love writing your own plugins, and like dragging four panes around to hand-craft your cockpit;
- You need to run on **Linux** (DeTars supports macOS and Windows, not Linux yet);
- You rely heavily on Orca’s parallel git worktree racing, inline diff comments or PR integration.

**Try DeTars if you read “week two was nonstop firefighting” and thought, *I just want the work done—I don’t want to earn a degree in AI org design and plugin development first*:**
- You don’t want to police “meeting room vs. workshop” boundaries or write 25-line relay cards to hand tasks across fresh windows;
- You don’t want to disable built-in memory just to prune it manually every week, or maintain an eight-rule constitution to stop bots from contradicting each other and burning quota overnight;
- You don’t want handoffs going dark the moment one agent passes work to another—or have to build a progress plugin just to track them;
- Your real week mixes research, video, writing, data and code, and you want an AI team that **opens with a Chief of Staff, specialist roles, shared memory and real reporting already wired in**.

---

Orca hands you a bare shell and a box of top-shelf power tools. In the right hands, you can build something impressive—as long as you’re willing to spend two weeks firefighting, writing house rules and welding on plugins first.

Those two weeks are exactly what DeTars is built to skip.

[Download DeTars](/download/)—plug in the subscriptions you already pay for and get straight to work.
