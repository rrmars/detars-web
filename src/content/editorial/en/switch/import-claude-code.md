---
locale: "en"
section: "switch"
slug: "import-claude-code"
title: "Need to bring your Claude Code context to another model? Move it into DeTars in a few clicks"
seoTitle: "Import Claude Code context into DeTars in a few clicks—switch models without starting over | DeTars"
description: "No copy-pasting transcripts or re-explaining half-finished work. Scan your local Claude Code sessions in DeTars, import conversations and attachments locally without touching originals, and pick up right where you left off with any model."
order: 109
lane: "already"
teaser: "Switching tools is easy. Bringing your half-finished conversation and task state with you is the hard part—until it takes a few clicks."
---

Let’s be clear up front: this isn’t a pitch to ditch Claude Code.

Claude Code is one of the best coding tools available today. If it fits your workflow, keep using it—in fact, DeTars lets you plug your signed-in Claude Code right in as a native model or a colleague you delegate work to.

Still, over the past few months, we kept hearing the same practical need from developers and small software teams:

**“I’ve built up weeks of task context in Claude Code. Now I’ve hit a usage cap, want to continue a long job on DeepSeek or GPT, or want a non-technical project manager to review progress in a visual workspace. Do I really have to copy-paste transcripts into a blank chat and explain everything from scratch?”**

Switching tools isn’t the hard part—your source code already lives in your local folders and Git repos. **What keeps people stuck is losing the conversation history, the decisions already agreed on, and the attachments and outputs tied to a task in progress.**

So we built a straightforward answer right into DeTars: **a few clicks to bring your local Claude Code sessions into DeTars, ready to continue immediately on whatever model you want.**

---

## What the actual flow looks like: four clicks, strictly local

Starting in DeTars for Mac 1.3.2, there are no migration scripts to run and no hidden JSON directories to dig through:

1. Open Settings and go to **Import Claude Tasks**;
2. Click **Scan local data** (or **Choose another folder…** if your data lives elsewhere);
3. DeTars scans your local **Claude Code CLI, Desktop Code, and legacy Cowork** folders and shows how many projects and tasks it found, along with the size of the conversation text and any attachments or outputs—select what you want, or hit **Select all**;
4. Click **Start import**, wait a few seconds, and click **Open** to jump straight into the workspace.

Everything runs strictly on your computer: **nothing is uploaded, nothing is synced, and your original Claude files are left completely untouched.** You can go right back to Claude Code whenever you like.

---

## Why picking up mid-task feels seamless

Most “importers” just dump a static Markdown transcript into a folder and call it a day—you still have to spoon-feed the context back into a fresh chat. DeTars turns imported sessions into live, resumable workspaces:

### 1. Your codebase stays right where it is

Most of the real work in a coding project already lives in your local directory and Git repository. DeTars doesn’t duplicate gigabytes of source code across your disk. It keeps your repo in place, brings in the conversation history, and copies only the local attachments and outputs tied to those tasks.

That’s why even a long-running project often needs only a few megabytes of attachments copied—so the import finishes in seconds.

### 2. Automatic routing without cluttering your workspace

Imported sessions land cleanly in new `From Claude` projects, routed to the right place automatically:

- **Code projects with a local root** open in the [Programming Pack](/packs/coding/), ready to inspect the repo, edit code, and run verification;
- **Other sessions** open in **Cowork** or a dedicated **Claude Imports** inbox, kept separate from your active tasks.

### 3. Searchable after restart, safe to re-run

Imported tasks aren’t read-only snapshots. The original conversation stays intact inside the task, remains searchable after you quit and reopen DeTars, and tracks what has already been imported.

Run a few more tasks in Claude Code next week? Hit **Rescan** and import again—**already-imported tasks are automatically skipped**, so you never end up with duplicates.

### 4. Open the thread, switch models, and keep going

This is the part people actually care about when comparing multi-provider tools: whether switching models preserves the conversation and task state, not just access to the same source files.

Open an imported project in DeTars, switch the model to **DeepSeek, ChatGPT (Codex quota), Gemini**, or any of the 20+ API providers you’ve connected, and simply say “continue from where we left off.” It reads the imported conversation and local file copies and picks up the work directly.

To be upfront about the boundary: **no tool can extract a model vendor’s hidden internal reasoning or server-side memory.** What DeTars does transfer cleanly is everything stored on your machine—the real conversation history, local project roots, attachments, outputs, and task continuity. And from that point on, your ongoing memory and work history stay on your own hard drive, not locked to a single vendor.

---

## Just the first step: your context should travel with you

Again, we didn’t build this to push anyone away from Claude. People simply have a real need to move freely between tools and models as their work, quotas, and teams change—and we happen to have built a clean way to do it.

One-click Claude Code import is only the start. We’re building toward **more one-click migrations and seamless handoffs across AI tools**, so the hours you’ve spent teaching an AI your project belong to you—wherever you decide to work next.

Want to bring a half-finished Claude Code session over and keep going on another model?

[Download DeTars](/download/), open **Settings → Import Claude Tasks**, and pick up right where you left off.
