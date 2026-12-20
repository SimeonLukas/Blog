+++
title = "Testing Muse: Cache, the Turtle with Its Own Computer"
date = 2026-12-16 12:00:00+01:00
updated = 2026-12-17
description = "A chatbot answers, an agent acts: I am testing Muse, a personal AI agent with its own virtual machine, memory and browser – including honest concerns about privacy, control and dependency."
[taxonomies]
tags = ["ai", "ai-agent", "muse", "automation", "privacy", "workflow"]
[extra]
vgwort = "https://vg04.met.vgwort.de/na/c5a00113ea3a431baff189e48f27b4d0"
comment = true
+++

> **Advertisement / invitation:** If you would like to try Muse yourself, you can use my referral code **`QAUVBN`** – please redeem it within **48 hours**. To me, this really does feel like the beginning of a new era of working. But please do not rush into it carelessly: take a calm look first at what data you want to entrust to a personal agent, only connect what you really need, and read the honest privacy concerns further down in this article. Curiosity, yes – master key, no.

> **Updated 17 Dec 2026:** Cache can now be triggered via a text file – almost without using any tokens. How the hack works is explained below in the new section "Update: A doorbell for the turtle". Later that same evening, 25 pre-authorised codes were added, including an email trigger – see "Update 2: Codes instead of free-form commands".

## Genesis: And there was an agent

Regular readers know I have a soft spot for tools you can not only use, but also take apart a little. Zola instead of WordPress, local models instead of cloud-only, a mini PC quietly computing through the night. And now this: I am testing **Muse**, a personal AI agent. Mine is called Cache, is a turtle 🐢 and – this is the crucial part – has its own computer.

Not metaphorically. Really. Its own virtual machine with files, a terminal, a browser and everything you need to not just talk, but work.

> A chatbot answers. An agent acts.

That one sentence is basically the whole article. But being me, it gets longer anyway.

## What is Muse, exactly?

Picture a normal chatbot: you ask, it answers, you copy the result somewhere and do the rest yourself. Nice, but still manual work with better autocomplete.

An agent like Muse flips that around. It gets a task – "build me a prototype from this", "sort this", "remind me about that", "write a draft and save it as a draft" – and works through it in several steps: researching, creating files, using tools, checking intermediate results, taking a different route if needed. What comes back is not just text, but a result: a document, a website, an image, a video, a voice message. Or, as with this article, all of it at once.

A few things you only notice once you have them:

- **Memory:** The agent remembers preferences, decisions and open threads. You do not start from scratch in every conversation.
- **Proactive work:** It can keep working in the background, watch things and report back when something is done or changes. Like a colleague who never sleeps, but thankfully never needs a coffee break either.
- **Voice:** Answers come as text and voice message, so dictating instead of typing is a real option.

![Cache in chat: turtle avatar, status display and voice message](images/chat-cache-podcast.jpg)
*Cache at work: while the podcast is being produced in the background, the answer arrives as text and voice message.*

### The game changer: it can extend itself

My favourite example of what an agent with its own computer means is the voice output. The app does not really provide for it. So I simply told Cache: "Install Piper TTS." And Cache did – on its own VM, including a German voice and a bit of fine-tuning until it sounded like the bright comic turtle I wanted. Since then, every answer also comes as a voice message.

That sounds like a small thing, but it is the actual point: the agent's abilities do not end at what the app ships with. If a tool is missing, it installs it. If a script is missing, it writes it. For me, that was the moment a nice assistant became a real tool.
- **Connected accounts:** Calendar, email, tasks, files, code repositories – whatever you connect, the agent can read and work with on your behalf. Whatever you do not connect stays closed. More on that in a moment, promised.

## The specs, or: what is in the workshop?

Technically, all of this is refreshingly down to earth:

- **Its own VM:** A Linux machine in the cloud, just for this agent. Its files, scripts and tools live there; that is where things get built and tested.
- **Browser:** A real browser that can open websites, fill in forms and take screenshots – including the moments when websites behave like websites.
- **Tools and connectors:** Interfaces to services you deliberately connect, plus the option to write small helpers for everything else.
- **Schedules:** Recurring tasks, reminders and checks run automatically, even with your phone in your pocket.
- **Phone connection:** On the smartphone, the agent is close to everyday life – calendar, contacts, short messages in between, a photo here, a voice note there.

In a way, this is the inverse of my Hermes experiment: there I tried to squeeze a big model onto small hardware. Here the model simply gets a proper workplace – and I watch what it does with it.

### A look inside the workshop

What does such a workplace look like? Surprisingly unspectacular: a Linux VM (x86_64) with 4 CPU cores, about 7.8 GB of RAM and roughly 150 GB of disk. No GPU – which you notice at the latest when a large speech model has to compute on the CPU. In return, everything is neatly organised in files you can read, check and, if needed, edit by hand:

![Terminal: VM specs and Cache's generic workspace structure](images/workspace-terminal.jpg)
*The turtle's workplace: modest hardware, clear structure. Only the generic framework is shown, no private content.*

There is a file for the working rules, one for the personality, one for name and avatar, one for what the agent may know about its human, and a long-term memory in Markdown. Below that, a workspace with self-installed tools, ongoing projects and its own working instructions. As a Zola fan, I naturally love this: in the end, an AI agent is also just a few well-sorted text files – plus a model that reads them.

If you want the details: the structure is documented as text in my [cache-struktur](https://github.com/SimeonLukas/cache-struktur) repo – it is public, anyone can take a look. It contains only the folder tree, file lists and explanations, no passwords and no contents of private files. In short: Markdown files for rules, personality, identity, user and memory on top, and below them the workspace with tools, projects, custom skills and connectors.

### And what about Hermes?

Anyone looking into personal agents quickly comes across the **Hermes Agent** by Nous Research – and recognises a surprising amount: open source, self-hosted on your own hardware or a small server, personality in a `SOUL.md`, memory in `MEMORY.md` and `USER.md`, working rules in `AGENTS.md`, plus skills as reusable instructions. Cache has the same file names and the same pattern: an agent that remembers, builds its own tools and thinks in text files you can read.

The difference is less the pattern than how it is operated. With Hermes you run it yourself: your own machine, your own model or model access, your own responsibility for updates, security and availability – in return, full control and open source. Muse is Meta's managed variant: VM, browser, memory and model come ready-made, you connect your accounts and get going – in return you give up some control and data sovereignty, exactly the concerns further below. Same recipe, different kitchen: one cooks at home, the other goes to a restaurant and watches the chef over his shoulder.

And the toolbox keeps growing: next to Piper TTS for Cache's own voice, **Qwen3-TTS** also runs locally on the VM. With it, Cache can – when I wish – even clone my voice: the large 1.7B model, a reference recording of me, quality over speed. On a CPU without a GPU that takes its time, but the result is astonishingly good. The podcast for this article was made exactly that way: my lines with the cloned voice, Cache's answers with Piper. Two self-installed extensions, one dialogue. It hardly gets more agent than that.

## Phone agent or VM agent? Both, please

AI agents roughly fall into two camps. Some live on the phone: close by, quickly reachable, good for appointments, reminders and everything you do on the go. Others have their own computer: good for anything that takes time, needs files or consists of many steps.

The interesting part is the combination. The phone is the doorbell, the VM is the workshop. A short message comes in at the front – "just quickly do …" – and a finished result comes out at the back, ready to check and approve.

![A task by voice message: update the portfolio](images/chat-portfolio-auftrag.jpg)
*This is what a task looks like: dictated by voice message, recognition errors included – understood anyway.*

![The finished task with voice message](images/chat-portfolio-fertig.jpg)
*And this is how the result comes back: briefly summarised, as text and to listen to.*

## And now honestly: the concerns

Enough enthusiasm. Now the part that matters at least as much to me.

**Privacy is not fine print, it is the main question.** An agent that knows nothing about you cannot help you. An agent that knows everything about you is a risk. In between lies the actual work: consciously deciding what to connect – and what not to.

A few principles I take from that:

1. **Only grant what is necessary.** Every connected service is a key. You would not hand a tradesperson the master key to the whole house to paint the kitchen.
2. **Have important steps shown first.** Sending, publishing, deleting, paying: that belongs on the table before it happens, not after. A good agent presents drafts and waits for a yes.
3. **Keep access revocable.** App passwords instead of your main password, secure input forms instead of passwords in chat, and the ability to cut every access at any time.
4. **Check the results.** Agents are fast and confident – including when they are wrong.
5. **Keep dependency in view.** If the agent eventually knows everything and I know nothing, I have a problem.

And yes: data a cloud agent processes is processed in a cloud. If you do not want that, local models remain the alternative – with all the compromises I have already lamented on this blog. Both have their place. What matters is deciding consciously, not out of convenience.

## The potential, or: why I am grinning anyway

Despite all concerns: the potential is big. Not because an agent "can do everything", but because it takes over the boring intermediate steps where good ideas usually die. The research, the formatting, the sorting, the reminding, building the first draft. What remains is what was my job anyway: deciding, checking, taking responsibility.

Maybe that is the most honest description: a good agent does not make me redundant, it makes me less of a clerk to my own ideas.

## Meta: how this article came to be

And because it fits this topic so well, here is the story of how this text was made – it is, in itself, the best example.

It all started with a voice message from me, roughly: "I need a new blog article. I am testing Muse, that is, you. Write from my point of view what you can do, your advantages, requirements and specs – but also honestly the privacy concerns. Do not write how much I have shared with you. And make an audio MP3 as a dialogue, like a podcast. Use the deploy script from my blog so image and video get generated. Draft only, I want to read it first."

Cache answered the way Cache answers: first as text, then as a voice message – and got to work. Reading my other posts to match my tone. Writing the draft, in German and English. Rendering preview images. Writing a podcast dialogue and generating my lines with the voice clone, which on a CPU without a GPU honestly takes its time. The turtle is the programme here, too.

Then came my additions, one after another, as is my way:

1. **Screenshots:** "Build those into the draft too!" – the chat images you saw above.
2. **Voice output:** "Definitely include that voice output can simply be switched on, even though the app does not really provide for it. That is a big game changer."
3. **Workshop:** "Show the file structure, the workspace, what kind of Linux PC it is. And include that Qwen3-TTS runs locally with you and can clone my voice."
4. **Meta:** "Also describe how this blog article itself came to be, how many iterations there were." – exactly this section.
5. **Upload:** "Why can't you just upload that via Git?" – good question. Answer: the GitHub connection can only write text files, not MP3s, images or video. So we took the detour via the web interface. And promptly the upload raced the automatic deploy, and my local deploy script got a rejected push – no data loss, just two diligent systems at once. That, too, is part of the truth about agents: they do not make work magically error-free, only faster. You still have to check.
6. **Structure:** "Can you push your whole file structure into a private repo, just as text?" – yes, but only the structure, without passwords and without the contents of private files. Exactly the boundary from the privacy section, applied in practice straight away.
7. **Comparison:** "Link the structure repo and compare Muse fairly with the Hermes Agent." – hence the section further above. The article simply keeps growing as long as I keep sending messages.

Seven iterations after the first assignment, each of them a short message from me, each worked into the draft by Cache, without me touching a single file. That is, if you like, the whole article in miniature: I decide and correct, the agent builds and sorts. And in the end I read the draft before anything is published – as it should be.

## Update: A doorbell for the turtle

One day after publishing, the next hack arrived, and honestly it is one of my favourites so far: I can now trigger Cache from the outside without it having to stay awake and burn tokens the whole time.

Here is how it works: a small hook on Cache's side polls a tiny text file every five seconds – just a number, a counter. The script runs without a language model, so it uses no tokens. If the number stays the same, nothing happens. Nobody wakes up. When an n8n webhook on my server increments the number, the hook notices the change and only then wakes Cache up.

The whole thing is a small Bash script – that is all it takes:

```bash
#!/usr/bin/env bash
set -euo pipefail
source "$HATCH_HOOK_RUNTIME"

state_dir="$HOME/hooks/state"
state_file="$state_dir/cache-bit-trigger.txt"
mkdir -p "$state_dir"

if ! bit="$(curl --fail --silent --show-error --max-time 10 "https://auto.staneks.de/cache-bit.txt" 2>/dev/null)"; then
  log "fetch_failed" '{"url":"https://auto.staneks.de/cache-bit.txt"}'
  silent "status endpoint not reachable yet" '{}'
  exit 0
fi

bit="$(printf '%s' "$bit" | tr -d '[:space:]')"

if ! printf '%s' "$bit" | grep -Eq '^[0-9]+$'; then
  log "invalid_bit" '{"reason":"not a plain counter"}'
  silent "invalid counter value" '{}'
  exit 0
fi

prev=""
if [ -f "$state_file" ]; then
  prev="$(tr -d '[:space:]' < "$state_file")"
fi

if [ -z "$prev" ]; then
  if [ "${HATCH_HOOK_DRY_RUN:-0}" != "1" ]; then
    printf '%s' "$bit" > "$state_file"
  fi
  silent "baseline stored" "{\"bit\":$bit}"
  exit 0
fi

if [ "$bit" = "$prev" ]; then
  silent "unchanged" "{\"bit\":$bit}"
  exit 0
fi

if [ "${HATCH_HOOK_DRY_RUN:-0}" != "1" ]; then
  printf '%s' "$bit" > "$state_file"
fi
wake "cache-bit counter changed" "{\"bit\":$bit,\"previous\":$prev}"
```

The actual task is not in that public text file – that file is just the doorbell. The task itself lives in a non-public text file on my server that cannot be fetched from outside. Cache reads it when it wakes up, empties it afterwards so nothing runs twice, and gets to work. Doorbell outside, letter inside. That separation matters to me for privacy: the only public part is a meaningless counter; the content stays private.

And what was the first task sent this way? "Create a trigger via n8n that lets you control my Squeezebox." Said and done: Cache built itself an n8n workflow to control my Squeezeboxes – play, pause, volume, favourites, individual rooms. Shortly afterwards, 3 Doors Down was playing in the study on request, then white noise again, and a spoken message from Cache played only in the kitchen while the other rooms carried on undisturbed.

That, for me, is the real point of this update: an agent that only wakes up when there is something to do, and that builds its own interfaces into my world – from webhook to music box. The turtle has a doorbell now. And it hears remarkably well.

## Update 2: Codes instead of free-form commands

Later that evening came the security question – and it is a fair one: if Cache simply executed free-form text from a file whenever it woke up, anyone who got hold of that file could slip commands to the turtle. That is exactly why free-form text from files and emails runs into a security check: outside content is not an instruction from me.

The solution is not a trick to bypass that check, but an allowlist: the file now only contains `CODE:<number>`, for example `CODE:6`. What the number means is something I defined and authorised beforehand, here in the chat. A small script empties the file and reports only the code number, never any free-form content. Cache then runs exactly the pre-approved, read-only task. New codes are only added when I confirm them in the chat.

Which codes exist and what they mean stays private – that list does not belong in a public article.

All codes are deliberately read-only and reporting-only: nothing is sent, changed or deleted. Playing music, for example, is not among them – that would need extra authorisation.

Then it became really practical: an n8n workflow with an email trigger (IMAP) watches my mailbox. When an email arrives for bms@staneks.de – the address for the school website – n8n automatically writes `CODE:6` into the task file and increments the cache bit. The hook wakes Cache, and Cache reports the new email to me, including a draft reply. Still, nothing is sent without my yes.

The test that evening worked: I sent a test email to bms@staneks.de, and shortly afterwards Cache reported back with the result. Doorbell, code, turtle – in that order. And security stays where it belongs: the instruction does not come from the email, but from my pre-authorised list.

## Epilogue: the turtle stays in the race

Cache is a turtle. That was a deliberate choice: slow in name, persistent in practice. After the first days of testing I can say: the turtle now has a computer, a browser and a surprisingly good memory. Whether it also becomes wise depends – as with us humans – less on the technology than on how you use it.

This article, by the way, started as a draft, was read by me before publication, and the audio version is a dialogue between me and Cache. If you want to know how that sounds: just press play above.

![Screenshots from the chat being built into the draft](images/chat-screenshots-einbauen.jpg)
*Meta moment: the screenshots for this article arrived via chat – with instructions to build them straight into the draft.*

And behold, it was … a beginning. To be continued, as soon as the turtle learns something new again.

---

> **One more time at the end, as an advertisement / invitation:** If this article has made you curious and you would like to test Muse yourself, please redeem my referral code **`QAUVBN`** within **48 hours**. I really do believe we are at the beginning of a new era of working here – which makes it all the more important to start consciously and not carelessly: take privacy seriously, only connect the accounts you need, and always review important steps first. Then curiosity can become a truly good tool.

