---
locale: "en"
section: "switch"
slug: "built-with-detars"
title: "How do we use DeTars to build DeTars?"
seoTitle: "How do we use DeTars to build DeTars? Why use it alongside Claude Code and Codex"
description: "Inspection no. 387: a session file cut from 39.6 MB to 2.8 MB, zero slow writes for four and a half hours. Yet the report said: don’t cross it off. Someone remembered."
order: 106
lane: "already"
teaser: "What exactly should we change? Who should change it? And once it’s changed, how do we know we got it right?"
---

At 10:24 p.m., a report came in.

It said one particular problem hadn’t shown up even once in the past four and a half hours.

The AI that wrote it had just run its 387th inspection.

Funny, when you think about it. We installed a crew of AIs on our computer to help with the work—and now we need yet another AI whose whole job is to make sure that crew isn’t slowing the computer down.

## We already have Claude Code and Codex. Why use DeTars?

While building DeTars, we often use Claude Code, Codex and other AI agents side by side.

We noticed something interesting.

As AI gets better and better at coding, writing the code is slowly ceasing to be what takes the most time.

What takes the time is judgment:

<p class="pull"><strong>What exactly should we change? Who should change it? And once it’s changed, how do we know we got it right?</strong></p>

### A real problem: users say “it’s slow”

Say you’re building a desktop app.

Users tell you it sometimes gets sluggish.

You could open Claude Code and tell it to optimize performance.

But the problem could be somewhere else entirely: UI rendering, disk reads and writes, background jobs, the database—even some operation that only kicks in the first time someone uses the app.

If you open five terminals and have five AIs investigate separately, sure, you might find the answer faster.

The catch is that you now also have five investigation reports, all updating at once.

Two of those AIs might be editing the same piece of code.

What one AI found might be exactly what explains what the other three are seeing.

Who connects the dots?

### Let each AI do what it’s good at

Here’s how we often work in DeTars ourselves:

- Claude Code Opus serves as [technical director](/packs/coding/): understanding the problem, finding the root cause, setting the technical direction.
- GPT models handle the actual implementation, testing and evidence-gathering.
- Another, independent AI checks whether the change missed the real problem.
- The [Chief of Staff](/ai-team/) keeps an eye on the dependencies, conflicts and final delivery across tasks.

This isn’t a fixed model ranking, and it isn’t a division of labor you have to follow.

You decide who handles what, based on your own experience, your subscription limits and what the task needs.

What matters is that **they can work together inside one system, and you don’t have to be the person copy-pasting between terminals all day.**

### Once the code is written, how far are you from solving the problem?

Back to that report.

DeTars has to keep track of a lot of work in progress. Say an AI colleague is reading a long document: how far it got, and where it should pick up next time.

Some of those pick-up-where-you-left-off records used to be crammed into the same session file. The file kept growing, and sometimes even a tiny update meant a long wait.

We moved the bulky part into its own storage and cleaned out idle session links. Tests in the development environment got noticeably faster.

But the computer we cared about most was the Mac we use every day to build DeTars. It’s piled with months of real projects and dozens of half-finished jobs, and the way we use it is anything but textbook. It isn’t going to politely lag a couple of times less just because the tests passed.

At 5:52 p.m., that Mac was updated to DeTars 1.3.0.

Four and a half hours later, the AI on inspection duty checked the version actually running on that machine and confirmed those changes had really made it in. Then it reported these numbers:

- The session file shrank from 39.6 MB to 2.8 MB.
- In the three six-hour observation windows before the update, it logged 68, 18 and 9 slow writes.
- In the first four and a half hours after the update: zero.

Our favorite part was what the report said next: **don’t cross this one off yet.**

It hasn’t been a busy night. Another scenario, one that once froze a background service for 15 seconds, hasn’t come up yet either. Check again once the computer is genuinely busy.

### You can close the terminal. The problem stays on someone’s to-do list

When it’s just a matter of changing some code, we find working in the terminal with Claude Code or Codex really smooth, too.

But between noticing the lag, figuring out why, changing the code, waiting for a new version to be installed and then waiting for a busy enough evening, there can be days. You’ve long since moved on to ten other things.

In DeTars, we hand the ongoing watching to a long-running task. It wakes up on schedule and picks up where it last left off. The Chief of Staff can connect what it finds to the development and release work underway, and when something is worth our attention, it comes and finds us.

We didn’t suddenly remember at 10:23 p.m. that we ought to check on that file.

<p class="pull"><strong>Someone remembered.</strong></p>
