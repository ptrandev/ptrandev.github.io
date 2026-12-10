---
title: "How Better Tools Let Me Do More With Coding Agents"
date: "2026-12-09"
description: "From Tabnine to Herdr, the tools I used helped me hand off bigger tasks, run agents in parallel, and check their work more thoroughly."
tags: ['AI Agents', 'Product Engineering', 'Claude Code', 'Codex']
---

It's been incredible to see how much AI has sped up the way I write software. The models got better, of course. The tools I used to work with them let me hand off bigger tasks, work on several things at once, and check changes more thoroughly.

Before June 2025, I used [Tabnine](https://github.com/codota/TabNine), back when LLMs still struggled to write code. I soon switched to [GitHub Copilot](https://github.com/features/copilot), which gave me even better autocomplete. I used both in VS Code.

While these tools were good, I still had to get into the nitty-gritty of designing something and start writing the code myself. I'd write a short comment and let the tool complete a basic function, or start typing the function and let it fill in the blanks.

## I went from autocomplete to giving Copilot tasks

From around June to the fall of 2025, I went from using Copilot mostly for autocomplete to asking it to write code in Agent mode. I tried a mix of models, but I mostly used [GPT-4.1](https://openai.com/index/gpt-4-1/) at first, then [Claude Sonnet 4](https://www.anthropic.com/news/claude-4) and [Sonnet 4.5](https://www.anthropic.com/news/claude-sonnet-4-5).

I still opened the project in VS Code like normal. I'd break a feature down into smaller tasks, write a prompt for one of them, check what the agent did, and iterate. Those mid-weight models did a reasonably good job with the simpler parts, but there was still a lot of hand-holding. It felt like I had a pair programming buddy. The agent saved me the pain of typing out the code I wanted, so I spent more time on the user experience and design. I was still very much involved in the details of the implementation.

## I planned whole features for Claude Code

In the first quarter of 2026, I started using [Claude Code](https://code.claude.com/docs/en/vs-code) more heavily through its VS Code extension. With [Opus 4.6](https://www.anthropic.com/news/claude-opus-4-6), I could give the agent a fairly large feature and have it work through the whole thing in one go.

Before I handed over a feature that size, I'd spend a long session planning it. I used [gstack](https://github.com/garrytan/gstack) to structure that work and be more methodical about how I used agents. I'd work through the plan up front and write down exactly what I wanted built. Then I'd let Claude take the wheel. When it finished, I'd review the code.

I later turned that workflow into `/full-send`, a skill that could take a fully planned ticket through implementation and open a draft PR with screenshots. Those screenshots made it easier for me to see what the agent built and check it against what I'd asked for. It's in my [agent skills repo](https://github.com/ptrandev/agent-skills).

A lot of my coworkers worked the same way. We still opened PRs and reviewed each other's changes as usual.

## Conductor let me run agents on separate branches

While Claude Code let me get a lot more done in VS Code, I was still working on one branch at a time. That became a bottleneck. So in March 2026, I downloaded [Conductor](https://www.conductor.build/docs/concepts/git-worktrees). It used Git worktrees to give each task its own workspace and branch. While one session worked on a feature, I could start another task and come back to the first session when it had something for me to look at.

That was a big productivity boost for me. I didn't have to get one change all the way through the pipeline before I started on the next one. This is where I felt like I really started to unlock the power of agents. I spent more time deciding what we were building and less time on the nitty-gritty of each implementation.

### Model stagnation ... until Opus 5.5

While I was using Conductor, Anthropic released [Opus 4.7](https://www.anthropic.com/news/claude-opus-4-7), [Opus 4.8](https://www.anthropic.com/news/claude-opus-4-8), and [Opus 5](https://www.anthropic.com/news/claude-opus-5) over the course of a few months. It was a very exciting time because we were getting more ambitious about what we could ask these agents to do. However, the improvements in the models felt quite small in my day-to-day work.

Unfortunately, I found Opus 5 especially difficult to work with. It was verbose and tended to over-engineer things. It often took a very long time to complete tasks. My coworkers and I ended up going back to Opus 4.8 for much of our work.

Luckily, that period of stagnation ended for me when [Opus 5.5](https://www.anthropic.com/claude-opus-5-5) came out on September 22, 2026. At that point, I felt like the models were as capable as they'd ever been. Opus 5.5 could handle a wider range of tasks and go deeper on hard problems. It still needed plenty of guidance and a clear picture of what I wanted. Once I'd given it that, I could trust it to do a lot of the implementation without my supervision.

## I started dictating my prompts

Once I had several branches going in Conductor, typing out prompts became a bottleneck. My thoughts were moving faster than I could type. Speaking was the fastest way I found to get what was in my head to Claude.

I started with [OpenSuperWhisper](https://github.com/Starmel/OpenSuperWhisper) and later switched to [Handy](https://handy.computer/) for dictation. Conductor let me work on several things at once, and dictation made it quicker to tell each agent what I wanted.

## Automated review and tests helped us keep up

Agents were producing a lot more code, and we still relied heavily on developers to review it by hand. As the PRs piled up, it got harder to give each change the time it needed. People without a technical background were also starting to contribute to the codebase. We started thinking about how much of the review process we could automate.

I preferred Claude for writing code. I started using [Codex](https://openai.com/codex/) as a second opinion because it was a good critic of Claude's work. It could catch obvious code smells in an initial review, and I'd take over from there. I spent less time reading the code line by line and more time asking whether the agent built what I wanted and whether the change made sense in the rest of our infrastructure.

The same tools that let us take on more work also helped us build the tests and review process to keep up. We started with a few automated tests for the most important parts of the codebase. By the third quarter, agents enabled us to build out our CI pipelines and automated tests. With those checks in place, we could get PRs through review faster and spend more time building the product.

I wanted `/full-send` to be a more complete pipeline, so I updated it to record full video walkthroughs with [OpenCap](https://opencap.dev/). A friend at Benmore Technologies built it and told me about it. I could watch the agent go through the feature and see whether it behaved the way I expected. The recording came with timestamps and a link I could share with anyone.

The most important change for me was that we could get more done and be more certain it worked the way we wanted.

## I ran agents across my desktop and laptop

As I took on more work in Conductor, I'd often leave my laptop on so the agents could keep working through their sessions. I used tools like [Amphetamine](https://apps.apple.com/us/app/amphetamine/id937984704) and [Vorssaint](https://vorssaint.com/) to keep it awake with the lid closed. I wanted a better setup because sometimes I needed to carry my laptop in my backpack, and I didn't want it running and heating up in there.

After [OpenAI introduced dots](https://openai.com/index/introducing-dots/) on September 29, 2026, I connected my dot to my always-on desktop. I could control everything from one chat thread on my laptop. My dot controlled Codex sessions on the desktop, and those sessions delegated work to Claude Code. It burned a lot of tokens, but I could offload the job of managing all those sessions.

A coworker moved much of his work to a virtual private server (VPS) and split the workload between the server and his laptop. He highly recommended that I try [Herdr](https://herdr.dev/), and I switched in early December.

I still talk to one orchestrator, and it assigns tasks to separate Claude Code sessions. Herdr can use both my desktop and my laptop. When everything ran on the desktop, I had to move work over to my Mac myself if a task needed to run anything for iOS. Now the orchestrator can send that work to my laptop automatically.

With those sessions running autonomously on my desktop, I now often let agents merge low- and medium-risk changes automatically without even looking at the pull request myself. Our testing infrastructure has matured enough that I'm very comfortable doing this. I've also gotten better at working with these models. I understand what they're capable of and what I can reasonably trust them to do on their own.

The part I still interrogate is the plan. Am I asking for the right thing? Is it clear how I want the feature to work for the user? If I get that right, I can generally trust the agent to build the experience I had in mind.

## What could future agents look like?

Right now, the dictation tool turns what I say into text for the agent, and I read its reply. The voice-to-voice modes we have now still feel a little clunky for development work. I can imagine preferring to talk through a change with an agent and hear it respond out loud. A spoken back-and-forth could make it easier to work through ideas together.

I also wonder what it would be like to have an agent sit in on meetings as another teammate. It could hear what we're trying to build and how we make decisions as the conversation happens. That extra context could help us make better decisions together and build better products.
