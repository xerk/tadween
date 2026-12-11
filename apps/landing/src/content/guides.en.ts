import type { GuidesDict } from './types';

// English guides under /resources. What a guide says about another product comes from the
// sources in lib/guides.ts, read on the date there, and matches the comparison pages
// (compare.en.ts); what it says about Tadween follows the app. "Not mentioned" means the tool's
// own pages don't say, never that it lacks the feature. No stats or claims without a source.
export const guidesEn: GuidesDict = {
  meta: {
    title: 'Tadween guides: social media scheduling, compared and explained | Tadween',
    description: 'Practical guides to scheduling social media posts, and comparisons of schedulers for Arabic and AI assistants, with the source and date of every fact.',
  },
  index: {
    title: 'Tadween guides',
    sub: 'Practical guides and comparisons, with the source and date of every fact.',
  },
  page: {
    crumb: 'Guides',
    updated: 'Updated {date}',
    summary: 'In short',
    contents: 'In this guide',
    sources: 'Sources',
    checked: 'read {date}',
    faqTitle: 'Questions',
    start: 'Start for free',
    guideLink: 'Guide: {title}',
  },
  items: {
    'arabic-social-media-schedulers-compared': {
      title: 'Social media schedulers with Arabic support, compared (2026) | Tadween',
      description: '15 social media schedulers checked for Arabic: which run in Arabic, which write right to left, and which connect to Claude and ChatGPT, from each tool’s own pages.',
      h1: 'Social media schedulers with Arabic support, compared',
      intro: 'Most schedulers let you type Arabic into a post. Fewer run in Arabic, write and preview right to left, or say anything about it at all. We read the pricing pages and help centers of 15 tools on 10 and 11 December 2026 and wrote down what each one states.',
      blurb: '15 tools checked for an Arabic interface, right-to-left writing and MCP.',
      summary: 'Of the 15 schedulers we checked, five state an Arabic interface: Tadween, Hootsuite, Vista Social, Post Araby and Postilik. SocialBee lets you set its post editor to right to left, Sprout Social translates posts into Arabic with AI, and Sendible removed its Arabic translation in February 2025. The others don’t list Arabic.',
      sections: [
        {
          id: 'what-to-check',
          title: 'What to check in a scheduler for Arabic',
          points: [
            'An Arabic interface: menus, settings and help in Arabic, laid out right to left, for the people on your team who work in Arabic.',
            'Right-to-left writing: the editor turns right to left when you type Arabic, so punctuation, numbers and mixed Arabic and English words land in the right place.',
            'Previews: a preview for each network that shows the post the way it will publish, right to left.',
            'AI that writes Arabic: most AI writers accept Arabic prompts; check whether the tool says it writes Arabic, and in which dialects.',
            'AI assistants: whether Claude or ChatGPT can work with the tool through an MCP server, and on which plans.',
            'Pricing that fits how you grow: a price per channel, per user or per plan changes what a team or an agency pays as it adds accounts and people.',
          ],
        },
        {
          id: 'tools',
          title: 'The 15 tools side by side',
          body: ['“Not mentioned” means the tool’s own pages don’t say; it doesn’t mean the feature is missing. Each row comes from the tool’s own pages on the dates in the sources below.'],
          table: {
            head: ['Tool', 'Arabic interface', 'Right-to-left writing', 'Claude and ChatGPT (MCP)', 'Free plan'],
            rows: [
              ['Tadween', 'Yes', 'Yes: the editor and previews switch on their own', 'Yes, on every plan', 'Yes'],
              ['Hootsuite', 'Yes', 'Not mentioned', 'Yes, on every plan', 'No'],
              ['Vista Social', 'Yes, laid out right to left', 'Yes, for posts', 'Yes, on every plan', 'No'],
              ['Post Araby', 'Yes, right to left', 'The interface is right to left', 'Yes, on every plan', 'Its pages disagree'],
              ['Postilik', 'Yes, right to left', 'The interface is right to left', 'Not mentioned', 'No'],
              ['SocialBee', 'No, English only', 'Yes, in the post editor', 'Not mentioned', 'No'],
              ['Sprout Social', 'No; AI translation into Arabic', 'Not mentioned', 'ChatGPT only, no posting', 'No'],
              ['Sendible', 'No; removed in February 2025', 'Not mentioned', 'Not yet; in the works', 'No'],
              ['Buffer', 'Not mentioned', 'Not mentioned', 'Yes', 'Yes'],
              ['SocialPilot', 'Not mentioned', 'Not mentioned', 'Yes, on every plan', 'No'],
              ['Metricool', 'No', 'Not mentioned', 'Yes, on every plan', 'Yes, 1 brand'],
              ['Later', 'No', 'Not mentioned', 'Not mentioned', 'No'],
              ['Agorapulse', 'No', 'Not mentioned', 'Yes; posts wait in Agorapulse', 'Yes'],
              ['Publer', 'No', 'Not mentioned', 'Business plan and up', 'Yes'],
              ['Planable', 'No, English only', 'Not mentioned', 'Yes', 'No'],
            ],
          },
        },
        {
          id: 'run-in-arabic',
          title: 'Tools that run in Arabic',
          body: [
            'Five tools state an Arabic interface. Tadween runs fully in Arabic, and its editor and network previews switch to right to left when you type Arabic. Hootsuite’s help center lists Arabic among the languages you can use it in. Vista Social lays its interface out right to left and lets you write posts right to left; its mobile app is in English. Post Araby and Postilik are built for Arabic, with right-to-left interfaces and AI that writes in Arabic dialects.',
            'Among the five, Tadween, Hootsuite, Vista Social and Post Araby state an MCP server on every plan; Postilik’s pages don’t mention one. Their prices differ widely: each tool’s comparison page sets them side by side at 5, 15 and 40 channels.',
          ],
        },
        {
          id: 'partial-support',
          title: 'Tools with partial Arabic support',
          body: [
            'SocialBee’s interface is in English, but you can set its post editor to write right to left. Sprout Social’s app runs in five languages without Arabic, and its AI Assist translates posts into Arabic. Sendible removed its Arabic translation in February 2025, by its own release notes.',
            'Metricool, Later, Agorapulse, Publer and Planable list their interface languages, and Arabic isn’t among them. Buffer’s and SocialPilot’s pages don’t list theirs. You can still type Arabic into a post in most of these tools; what changes is whether the editor and the previews handle right-to-left text for you.',
          ],
        },
        {
          id: 'how-we-checked',
          title: 'How we checked',
          body: [
            'We read each tool’s own pricing page and help center on 10 and 11 December 2026 and wrote down only what they state. We didn’t test each editor with Arabic text. Tadween wrote this guide; if something here is out of date, tell us through the contact page and we’ll correct it.',
          ],
        },
      ],
      faq: [
        { title: 'Which social media scheduler supports Arabic?', content: 'Of the 15 we checked, Tadween, Hootsuite, Vista Social, Post Araby and Postilik state an Arabic interface. SocialBee lets you set its editor to right to left, and Sprout Social translates posts into Arabic with AI.' },
        { title: 'Can I schedule Arabic posts in a tool without an Arabic interface?', content: 'Usually, yes: most tools accept Arabic text in a post. Without right-to-left support, though, punctuation, numbers and mixed Arabic and English can land in the wrong place, and the previews may not match what the network publishes.' },
        { title: 'Which schedulers with Arabic work with Claude and ChatGPT?', content: 'Tadween, Hootsuite, Vista Social and Post Araby state an MCP server on every plan that Claude and ChatGPT can connect to. Postilik’s pages don’t mention one.' },
        { title: 'Is there a free scheduler with Arabic support?', content: 'Tadween has a free plan and runs fully in Arabic. Of the other tools with an Arabic interface, Hootsuite, Vista Social and Postilik list no free plan, and Post Araby’s pages disagree on whether it has one.' },
      ],
    },
    'social-media-scheduling-mcp-compared': {
      title: 'Social media schedulers with an MCP server for Claude and ChatGPT, compared | Tadween',
      description: 'Which social media schedulers let Claude and ChatGPT work with them through MCP, on which plans, and what each can do, from 15 tools’ own pages.',
      h1: 'Social media schedulers with an MCP server, compared',
      intro: 'An MCP server lets an AI assistant such as Claude or ChatGPT use another app’s tools. For a social media scheduler, that means asking your assistant to list your channels, write a post and schedule it. We read the pages of 15 schedulers on 10 and 11 December 2026 to see which have one, on which plans, and what it can do.',
      blurb: '15 schedulers checked for MCP: which assistants, which plans, what each can do.',
      summary: 'Of the 15 schedulers we checked, 11 state an MCP server or connector for Claude or ChatGPT. Most include it on every plan; Publer’s needs its Business plan, and Sprout Social’s works with ChatGPT only and doesn’t create posts. Sendible’s is in the works, and Later, SocialBee and Postilik don’t mention one.',
      sections: [
        {
          id: 'what-mcp-is',
          title: 'What an MCP server does for a scheduler',
          body: [
            'MCP, the Model Context Protocol, is an open standard for connecting AI assistants to other apps. A scheduler’s MCP server gives Claude, ChatGPT, Cursor and other MCP clients a set of tools: list your channels, draft a post, schedule it, read your calendar.',
            'You add the server to your assistant once, sign in to the scheduler, and then ask in plain words. The assistant picks the tools a request needs; you don’t call them yourself.',
          ],
        },
        {
          id: 'tools',
          title: 'The 15 tools side by side',
          body: ['“Not mentioned” means the tool’s own pages don’t say. “Not detailed” means its pages name the connection but not what it can do. Each row comes from the tool’s own pages on the dates in the sources below.'],
          table: {
            head: ['Tool', 'MCP server', 'Plans', 'What it can do, by its own pages'],
            rows: [
              ['Tadween', 'Yes: Claude, ChatGPT, Cursor and other MCP clients', 'Every plan', 'Draft, schedule or publish posts, read the calendar and bring in media'],
              ['Hootsuite', 'Yes: ChatGPT, Claude, Gemini and Copilot', 'Every plan', 'Not detailed'],
              ['Metricool', 'Yes: Claude, ChatGPT, Cursor and others', 'Every plan, including the free one', 'Not detailed'],
              ['SocialPilot', 'Yes: Claude, ChatGPT, Cursor and others', 'Every plan', 'Create, schedule and publish posts'],
              ['Vista Social', 'Yes: Claude, ChatGPT, Cursor, Copilot and others', 'Every plan', 'Draft, schedule and edit posts, approve them and reply in the inbox'],
              ['Post Araby', 'Yes: ChatGPT, Claude, Gemini, Cursor and others', 'Every plan', 'Draft, schedule, publish and edit posts; asks before publishing'],
              ['Agorapulse', 'Yes: Claude, ChatGPT and Copilot', 'Every plan, free for all users', 'Create posts that land in Agorapulse; no publish-now action'],
              ['Planable', 'Yes: Claude, ChatGPT, Gemini, Cursor and others', 'Every plan (one page says every paid plan)', 'Create drafts for your team to review'],
              ['Buffer', 'Yes: Claude, ChatGPT, Codex and Cursor', 'Not stated on its pricing page', 'Not detailed'],
              ['Publer', 'Yes: ChatGPT, Claude and other AI tools', 'Business and Enterprise', 'Not detailed'],
              ['Sprout Social', 'ChatGPT only', 'Professional and up', 'TikTok data; doesn’t create posts'],
              ['Sendible', 'Not yet: in the works', '—', '—'],
              ['Later', 'Not mentioned', '—', '—'],
              ['SocialBee', 'Not mentioned; no public API yet', '—', '—'],
              ['Postilik', 'Not mentioned', '—', '—'],
            ],
          },
        },
        {
          id: 'what-to-check',
          title: 'What to check before you connect one',
          points: [
            'Which assistants it names: Claude, ChatGPT, Cursor, or any MCP client.',
            'Which plans include it, and whether the free plan or the trial does.',
            'Whether it can publish, or only draft and read; some send every post through an approval step first.',
            'How you sign in: with OAuth, where you approve the assistant inside the scheduler, or with an API key kept out of URLs.',
            'Whether your assistant’s own plan supports custom MCP servers; some need a paid plan.',
          ],
        },
        {
          id: 'connect-tadween',
          title: 'Connecting Tadween to Claude or ChatGPT',
          body: ['Tadween’s Claude and ChatGPT pages list every step and the server address. In short:'],
          steps: [
            'In Tadween, connect your social accounts.',
            'In Claude, open Customize, then Connectors, and add a custom connector with Tadween’s MCP server address. In ChatGPT, add a custom MCP server from Plugins.',
            'Choose OAuth sign-in, then approve the connection in Tadween; no password is shared.',
            'Ask in plain words, in your own language, for example: “Draft a LinkedIn post about our launch and schedule it for Sunday at 9:00.”',
          ],
        },
        {
          id: 'how-we-checked',
          title: 'How we checked',
          body: [
            'We read each tool’s own pricing page, MCP page and help center on 10 and 11 December 2026 and wrote down only what they state. Tadween wrote this guide; if something here is out of date, tell us through the contact page and we’ll correct it.',
          ],
        },
      ],
      faq: [
        { title: 'Which social media schedulers work with Claude?', content: 'Of the 15 we checked, Tadween, Buffer, Hootsuite, Metricool, Agorapulse, Publer, Planable, SocialPilot, Vista Social and Post Araby name Claude. Sprout Social’s connection works with ChatGPT only.' },
        { title: 'Can ChatGPT schedule my social media posts?', content: 'Yes, through a scheduler with an MCP server that ChatGPT can add. Tadween, SocialPilot, Vista Social and Post Araby state that theirs can schedule posts; Agorapulse and Planable put the posts in the scheduler for you to review.' },
        { title: 'What is an MCP server for social media?', content: 'A set of tools a scheduler offers to AI assistants through the Model Context Protocol, so Claude or ChatGPT can list your channels, draft posts and schedule them for you.' },
        { title: 'Is Tadween’s MCP server included in every plan?', content: 'Yes, it comes with every Tadween plan, Free included. Images and videos the agent makes use your plan’s AI credits.' },
      ],
    },
  },
};
