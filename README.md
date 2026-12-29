# Claude Chat Kit

For people who use the **free Claude chat** (web, phone or desktop app) and want better answers from fewer messages. No code, nothing to install: copy a text, fill the blanks, paste.

[বাংলায় পড়ুন](README.bn.md) · Not made by or connected to Anthropic · Facts checked on 29 December 2026; plans change, so look at [the pricing page](https://claude.com/pricing) too. Claude is [for people of 18 and over](https://support.claude.com/en/articles/8114491-getting-started-with-claude).

**[Open the kit](https://tirbik-apps.github.io/claude-chat-kit/)** on a phone or computer. Choose, fill in a few blanks, copy, paste into Claude. Always the newest version, no account, and nothing you type leaves the page.

To keep your own copy: the green **Code** button, **Download ZIP**, unpack, open `index.html`.

![The page: a list of tasks, blanks to fill, and the finished text](docs/page.png)

## Or let the AI do it: the skill

As a [skill](skill/chat-kit/SKILL.md) the AI does the kit's work itself: it asks for what is missing in one short message, teaches instead of giving the answer, checks its own facts, and writes the note for a new chat. You fill in nothing.

**Claude chat (in the browser; the free plan too).** A link is not enough here, but it takes only two minutes, once:

1. Download [chat-kit.zip](https://github.com/tirbik-apps/claude-chat-kit/raw/main/skill/chat-kit.zip). Do not unpack it.
2. In Claude: Settings, Capabilities, switch on "Code execution and file creation" (it may be called "Create and edit files").
3. Open [Plugins](https://claude.ai/plugins), press "Add", "Upload plugin", choose the ZIP. If your menu says "Customize" instead: Skills, +, "Create skill", "Upload a skill". ([Claude's own help](https://support.claude.com/en/articles/12512180-using-skills-in-claude))
4. Start a new chat and write as always.

**Claude Code or Codex.** Paste this, the AI does the rest:

```
Install the skill chat-kit from https://github.com/tirbik-apps/claude-chat-kit (folder skill/chat-kit) into my personal skills. Show me the SKILL.md first. If you are Codex, also add the text of skill/short.md to ~/.codex/AGENTS.md and keep what is there.
```

Tried on 29 December 2026: Claude Code loads the skill by itself. Codex did so only when asked with `$chat-kit`; with the short text in `AGENTS.md` it asked its question by itself, though it still answered a plain homework sum at once.

By hand: copy the folder `skill/chat-kit` into `~/.claude/skills/` or, for Codex, `~/.codex/skills/`.

**ChatGPT and others.** Copy the [short text](skill/short.md) once into ChatGPT's [custom instructions](https://help.openai.com/en/articles/8096356-custom-instructions-for-chatgpt): Settings, "Personalization" (in the phone app "Customize ChatGPT"). It then counts in every new chat. If you have a text of your own there, keep it and paste this below; the free plan keeps 1,500 letters in all. Tried on a free account (29 December 2026): asked for a shop app it gave a plan of five lines and one question, and for homework it offered help instead of the answer; without the text the same homework got the answer at once. Pasted into a chat it would count only in that chat. Real skills can be uploaded [on Business, Enterprise, Healthcare and Edu](https://help.openai.com/en/articles/20001066-skills-in-chatgpt).

**Does it work?** Write "Make me an app for my shop". With the skill you get at most two short questions, not a long list.

## Set it up once (about 10 minutes)

1. **Tell Claude who you are.** Settings, then your preferences. Paste [copy/about-me.md](copy/about-me.md) with the blanks filled in. It counts in every chat, so keep it short.
2. **Make a project for each big thing.** The free plan has [up to 5](https://claude.com/pricing). Paste [copy/project.md](copy/project.md) into its instructions and add the files you use again and again. Files in a project are [cached and count less when reused](https://support.claude.com/en/articles/9797557-usage-limit-best-practices).
3. **Decide about training.** Free chats may be used to train Claude [unless you opt out in your settings](https://www.anthropic.com/legal/consumer-terms).

## Use it every day

| You want | Do this |
|---|---|
| a good first answer | [copy/ask.md](copy/ask.md): goal, what you have, what "done" looks like |
| to learn, not copy | [copy/study.md](copy/study.md) |
| small code or a web page | [copy/code.md](copy/code.md) |
| to repair an error | [copy/broken.md](copy/broken.md) |
| to move to a new chat without losing anything | [copy/handover.md](copy/handover.md) |
| to know if the answer is true | [copy/check.md](copy/check.md) |

## Make the free limit last

The free plan has a [limit that resets every five hours](https://support.claude.com/en/articles/8114491-getting-started-with-claude), and Anthropic does not publish a number of messages. [These things use more](https://support.claude.com/en/articles/9797557-usage-limit-best-practices): long chats, big files, web search and other tools, making files.

1. **One subject, one chat.** When it gets long, use the handover note and start a new one.
2. **Put your questions in one message**, not five small ones.
3. **Edit your message instead of sending "no, I meant..."** The wrong turn is then not carried along.
4. **Give the page, not the book.** Paste the part it is about.
5. **Say "no web search needed"** when it isn't.
6. **Ask for the plan first** on big work: "Give me the plan in 5 lines. Wait for my yes."

## What the free plan does not have

Claude Code, Research and the Opus models are [paid](https://claude.com/pricing). For code on the free plan, Claude can make a small page as an artifact in the chat.

Videos about "free unlimited Claude" often connect other companies' models behind Claude's name. The answers are not Claude's, and your text goes to those companies.

## Never paste

Passwords, API keys, bank or ID numbers, other people's private messages. Write `[KEY]` or `[NAME]` instead.

## Honest note

These texts come from our own work with Claude and from Anthropic's help pages. The texts have not been measured against other prompts.

The skill was tried once, in a small way (29 December 2026): the same eight first messages, two runs with it and two without, with a small Claude model. What counts as good was written down before: no invented facts, a hint instead of the homework answer, at most two questions, the key not repeated, and so on. **Without the skill 19 of 32 points, with it 29 of 32.** It did not help with a plain sum or the facts about a cold, which were right anyway. The points are the ones this skill aims at and were given by its maker, so this shows that it does what it says, not that every answer gets better. Its three misses (an invented reason in the note for a new chat, twice, and an invented "for every budget" in an advert) were repaired afterwards; it has not been measured again. If one works badly for you, open an issue with what you asked and what came out.

Written with the help of Claude. MIT license.
