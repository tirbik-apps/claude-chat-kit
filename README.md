# Claude Chat Kit

For people who use the **free Claude chat** (web, phone or desktop app) and want better answers from fewer messages. No code, nothing to install: copy a text, fill the blanks, paste.

[বাংলায় পড়ুন](README.bn.md) · Not made by or connected to Anthropic · Facts checked on 29 December 2026; plans change, so look at [the pricing page](https://claude.com/pricing) too. Claude is [for people of 18 and over](https://support.claude.com/en/articles/8114491-getting-started-with-claude).

**[Open the kit](https://tirbik-apps.github.io/claude-chat-kit/)** on a phone or computer. Choose, fill in a few blanks, copy, paste into Claude. Always the newest version, no account, and nothing you type leaves the page.

To keep your own copy: the green **Code** button, **Download ZIP**, unpack, open `index.html`.

![The page: a list of tasks, blanks to fill, and the finished text](docs/page.png)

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

These texts come from our own work with Claude and from Anthropic's help pages. They have not been measured against other prompts. If one works badly for you, open an issue with what you asked and what came out.

Written with the help of Claude. MIT license.
