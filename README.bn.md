# Claude Chat Kit (বাংলা)

যারা **ফ্রি Claude চ্যাট** ব্যবহার করেন (ওয়েব, ফোন বা কম্পিউটারের অ্যাপ), তাদের জন্য। কম মেসেজে ভালো উত্তর পাওয়ার কিছু তৈরি লেখা। কোড লাগে না, কিছু বসাতে হয় না: লেখা কপি করুন, ফাঁকা জায়গা পূরণ করুন, পেস্ট করুন।

[English](README.md) · এটা Anthropic-এর বানানো না · তথ্য মেলানো হয়েছে ২৯ ডিসেম্বর ২০২৬, পরে বদলাতে পারে, তাই [দামের পাতাও](https://claude.com/pricing) দেখুন। Claude [১৮ বছর আর তার বেশি বয়সীদের জন্য](https://support.claude.com/en/articles/8114491-getting-started-with-claude)।

**[পাতাটা খুলুন](https://tirbik-apps.github.io/claude-chat-kit/)**, ফোনে বা কম্পিউটারে। বেছে নিন, ফাঁকা ঘর পূরণ করুন, কপি করে Claude-এ পেস্ট করুন। সবসময় সবচেয়ে নতুন ভার্সনটাই খোলে, অ্যাকাউন্ট লাগে না, আর যা লেখেন তা পাতার বাইরে যায় না।

নিজের কাছে কপি রাখতে চাইলে: সবুজ **Code** বোতাম, **Download ZIP**, তারপর খুলে `index.html`।

![পাতাটা দেখতে এমন](docs/page-bn.png)

## অথবা AI নিজেই করুক: skill

[skill](skill/chat-kit/SKILL.md) হিসেবে দিলে এই কাজগুলো AI নিজেই করে: যা জানা দরকার ছোট করে জিজ্ঞেস করে, উত্তর বলে না দিয়ে শেখায়, নিজের কথা যাচাই করে, আর নতুন চ্যাটের জন্য নোট লেখে। আপনাকে কোনো ঘর পূরণ করতে হয় না।

**Claude চ্যাট (ব্রাউজারে; ফ্রিতেও)।** এখানে শুধু লিংক দিলে হয় না, তবে একবারই করতে হয়, ২ মিনিটের মতো:

1. [chat-kit.zip](https://github.com/tirbik-apps/claude-chat-kit/raw/main/skill/chat-kit.zip) নামান। খুলবেন না।
2. Claude-এ Settings, Capabilities-এ গিয়ে "Code execution and file creation" চালু করুন (নামটা "Create and edit files"-ও হতে পারে)।
3. [Plugins পাতা](https://claude.ai/plugins) খুলুন। "Add", "Upload plugin" চেপে ZIP ফাইলটা দিন। মেনুতে "Customize" লেখা থাকলে: Skills, +, "Create skill", "Upload a skill"।
4. নতুন চ্যাট খুলে আগের মতোই লিখুন।

**Claude Code বা Codex।** এটা পেস্ট করুন, বাকিটা AI করবে:

```
Install the skill chat-kit from https://github.com/tirbik-apps/claude-chat-kit (folder skill/chat-kit) into my personal skills. Show me the SKILL.md first. If you are Codex, also add the text of skill/short.md to ~/.codex/AGENTS.md and keep what is there.
```

পরীক্ষায় দেখা গেছে, Claude Code নিজেই skill-টা ব্যবহার করে। Codex করে `$chat-kit` লিখলে; বাক্যের শেষ অংশটা দিলে ওটা না লিখলেও প্রশ্নগুলো নিজে থেকে আসে।

**ChatGPT বা অন্য AI।** [ছোট লেখাটা](skill/short.md) একবার ChatGPT-র [custom instructions](https://help.openai.com/en/articles/8096356-custom-instructions-for-chatgpt)-এ বসান: Settings, "Personalization" (ফোনের অ্যাপে "Customize ChatGPT")। তারপর নতুন সব চ্যাটেই কাজ করবে, ফ্রিতেও। আগে থেকে আপনার লেখা থাকলে মুছবেন না, এটা তার নিচে দিন; ফ্রিতে সব মিলিয়ে ১৫০০ অক্ষর ধরে। চ্যাটের ভেতরে পেস্ট করলে শুধু ওই চ্যাটেই কাজ করে।

**কাজ করছে কি না?** লিখুন "আমার দোকানের জন্য একটা অ্যাপ বানাও"। skill থাকলে লম্বা তালিকা না, বড়জোর দুইটা ছোট প্রশ্ন আসবে।

ছোট একটা পরীক্ষা করেছি (২৯ ডিসেম্বর ২০২৬): একই ৮টা প্রশ্ন, ছোট একটা Claude মডেলে, দুইবার skill ছাড়া আর দুইবার skill সহ। **skill ছাড়া ৩২-এ ১৯, skill সহ ৩২-এ ২৯।** নিয়মগুলো আগে লেখা ছিল, তবে নম্বর দিয়েছে যে skill বানিয়েছে সে-ই। তাই এতে বোঝা যায় skill-টা নিজের কাজটা করে, সব উত্তর ভালো হয়ে যায় এমন না।

## একবার সাজিয়ে নিন (প্রায় ১০ মিনিট)

১. **নিজের কথা জানান।** Settings-এ গিয়ে preferences-এ [copy-bn/about-me.md](copy-bn/about-me.md) পেস্ট করুন। এটা প্রতিটা চ্যাটে গোনা হয়, তাই ছোট রাখুন।
২. **প্রতিটা বড় কাজের জন্য একটা Project।** ফ্রিতে [৫টা পর্যন্ত](https://claude.com/pricing)। Instructions-এ [copy-bn/project.md](copy-bn/project.md) দিন, আর যে ফাইল বারবার লাগে সেগুলো রাখুন। Project-এর ফাইল [পরে আবার ব্যবহারে কম গোনা হয়](https://support.claude.com/en/articles/9797557-usage-limit-best-practices)।
৩. **ট্রেনিং নিয়ে ঠিক করুন।** সেটিংসে বন্ধ না করলে আপনার চ্যাট [Claude-কে শেখাতে ব্যবহার হতে পারে](https://www.anthropic.com/legal/consumer-terms)।

## রোজকার ব্যবহার

| যা চান | যা করবেন |
|---|---|
| প্রথমবারেই ভালো উত্তর | [copy-bn/ask.md](copy-bn/ask.md) |
| নকল না, শেখা | [copy-bn/study.md](copy-bn/study.md) |
| ছোট কোড বা ওয়েবপাতা | [copy-bn/code.md](copy-bn/code.md) |
| কোনো ভুল ঠিক করা | [copy-bn/broken.md](copy-bn/broken.md) |
| নতুন চ্যাটে গেলে কিছু না হারানো | [copy-bn/handover.md](copy-bn/handover.md) |
| উত্তরটা সত্যি কি না | [copy-bn/check.md](copy-bn/check.md) |

## ফ্রি লিমিট বেশিক্ষণ চালান

ফ্রি লিমিট [পাঁচ ঘণ্টা পরপর ফেরে](https://support.claude.com/en/articles/8114491-getting-started-with-claude)। কত মেসেজ, Anthropic সেটা বলে না। লম্বা চ্যাট, বড় ফাইল, ওয়েব সার্চ আর ফাইল বানানোয় [বেশি খরচ হয়](https://support.claude.com/en/articles/9797557-usage-limit-best-practices)।

১. **এক বিষয়, এক চ্যাট।** লম্বা হলে handover লেখাটা দিয়ে নতুন চ্যাট খুলুন।
২. **সব প্রশ্ন এক মেসেজে দিন।**
৩. **ভুল হলে নিজের মেসেজটা এডিট করুন**, "না, আমি বলতে চেয়েছি..." লিখে নতুন মেসেজ না।
৪. **পুরো বই না, দরকারি পাতাটা দিন।**
৫. ইন্টারনেট না লাগলে লিখুন **"no web search needed"**।
৬. বড় কাজে আগে বলুন: **"৫ লাইনে প্ল্যান দাও, আমি হ্যাঁ বললে শুরু করবে।"**

## ফ্রিতে যা নেই

Claude Code, Research আর Opus মডেল [টাকা দিয়ে নিতে হয়](https://claude.com/pricing)। "একদম ফ্রি আনলিমিটেড Claude" ভিডিওগুলোতে অনেক সময় Claude-এর নামের পেছনে অন্য কোম্পানির মডেল থাকে। উত্তর Claude-এর না, আর আপনার লেখা ওদের কাছে যায়।

## কখনো পেস্ট করবেন না

পাসওয়ার্ড, API key, ব্যাংক বা পরিচয়পত্রের নম্বর, অন্যের ব্যক্তিগত মেসেজ। তার বদলে `[KEY]` বা `[NAME]` লিখুন।

## সত্যি কথা

লেখাগুলো Claude নিয়ে আমাদের নিজের কাজ আর Anthropic-এর সাহায্যের পাতা থেকে বানানো। অন্য লেখার সাথে মেপে তুলনা করা হয়নি। কাজ না করলে Issue খুলে জানান।
