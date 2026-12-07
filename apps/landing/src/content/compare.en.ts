import type { CompareDict } from './types';

// English copy for /compare. Facts about the other tool must match lib/compare.ts and its
// source page on the date there; claims about Tadween follow the app, like the rest of the
// site. Say what the other tool's page states, never what we assume it lacks.
export const compareEn: CompareDict = {
  meta: {
    title: 'Compare Tadween with other social media schedulers | Tadween',
    description: 'Tadween next to the schedulers people use today: prices at the same number of channels, Arabic writing and AI tools, with sources and dates.',
  },
  index: {
    title: 'Tadween compared',
    sub: 'How Tadween stacks up against the tools you may be using, with the source and date of every fact about them.',
  },
  page: {
    crumb: 'Compare',
    start: 'Start 7-day trial',
    pricingHead: ['Channels and people', 'Tadween', '{name}'],
    tadweenCell: '{price} a month on {plan}, {regular} after the founder offer',
    tadweenCellRegular: '{price} a month on {plan}',
    themCell: '{price} a month on {plan} ({n} channels at {each})',
    disclosure: 'Tadween wrote this comparison. {name}’s prices and features come from {source}, read on {date}; Tadween’s prices are live from our pricing. If something here is out of date, tell us through the contact page.',
    sourceLabel: '{name}’s pricing page',
  },
  items: {
    buffer: {
      title: 'Tadween vs Buffer: flat pricing and Arabic previews',
      description: 'Buffer charges per channel, Tadween per plan. Prices at 5, 15 and 40 channels, Arabic writing, AI tools, and when Buffer is the better pick.',
      h1: 'Tadween vs Buffer',
      intro: 'Both schedule posts across your networks and both work with AI assistants. The differences are how you pay, how each handles Arabic, and how long you can try them.',
      chooseThem: {
        title: 'Choose Buffer if',
        items: [
          'You want a free plan: Buffer Free covers 3 channels with 10 scheduled posts each.',
          'You post to one or two channels: Buffer Essentials is $6 a channel a month, billed monthly.',
          'You want a longer trial: Buffer’s is 14 days, Tadween’s is 7.',
        ],
      },
      chooseUs: {
        title: 'Choose Tadween if',
        items: [
          'You write in Arabic: the editor and the previews turn right to left, and the whole app can run in Arabic.',
          'You run several channels: one plan covers 5, 15 or 40 channels at one price, where Buffer charges for each channel.',
          'You want an AI agent inside the scheduler, plus an MCP server for Claude, ChatGPT and Cursor on every paid plan.',
        ],
      },
      compare: {
        title: 'Side by side',
        sub: 'What each one offers, from Tadween’s product and Buffer’s pricing page.',
        head: ['', 'Tadween', 'Buffer'],
        rows: [
          ['How you pay', 'One price per plan, for up to 5, 15 or 40 channels', 'A price for each channel you connect'],
          ['Free plan', 'No; every plan starts with 7 days free', 'Yes: 3 channels, 10 scheduled posts each'],
          ['Free trial', '7 days', '14 days'],
          ['Arabic and right to left', 'Right-to-left editing and previews, and a full Arabic interface', 'Not mentioned on Buffer’s pricing page'],
          ['AI assistants', 'An AI agent in the app, and an MCP server for Claude, ChatGPT and Cursor', 'Connects to Claude, ChatGPT and Codex'],
        ],
        note: 'A row says only what each product states. Buffer’s side comes from its pricing page on the date below.',
      },
      pricing: {
        title: 'What you pay at 5, 15 and 40 channels',
        sub: 'Billed monthly on both sides, in US dollars. Buffer’s figure is its price per channel times the number of channels.',
        sizes: ['5 channels, just you', '15 channels, a team of 5', '40 channels, a whole team'],
        note: 'Billed yearly, Buffer is $5 (Essentials) or $10 (Team) a channel a month, and Tadween’s yearly plans save {pct}%. Tadween’s founder prices are for the first {cap} customers, and you keep yours while you stay subscribed.',
      },
      sections: [
        {
          title: 'Writing in Arabic',
          body: [
            'When you type Arabic in Tadween, the editor and the previews switch to right to left on their own, and punctuation and numbers stay where Arabic readers expect them.',
            'Facebook, Instagram, LinkedIn and YouTube previews are drawn like their feeds, so you see an Arabic post the way it will publish. The whole app can run in Arabic too.',
            'Buffer’s pricing page doesn’t mention Arabic or right-to-left writing. If you post in Arabic, try a few of your own posts on Buffer’s free plan before you decide.',
          ],
        },
        {
          title: 'AI assistants',
          body: [
            'Both work with AI assistants. Buffer says you can manage your queue and draft posts from Claude, and manage your content from ChatGPT and Codex.',
            'Tadween has its own agent inside the app, which writes and schedules in English or Arabic, and an MCP server that Claude, ChatGPT, Cursor and other MCP clients connect to. The agent can’t delete posts.',
          ],
        },
        {
          title: 'Moving from Buffer',
          body: [
            'There’s no importer for Buffer queues. Connect each network to Tadween with its own sign-in, then schedule your upcoming posts again, or paste them into a chat with the AI agent and ask it to schedule them.',
          ],
        },
      ],
      faq: [
        { title: 'Is Tadween cheaper than Buffer?', content: 'It depends on how many channels you run. For one or two channels, Buffer Essentials costs the same or less. The more channels you add, the more a flat Tadween plan saves; the table above has the numbers at 5, 15 and 40 channels.' },
        { title: 'Does Buffer support Arabic?', content: 'Buffer’s pricing page doesn’t say, and we haven’t tested Buffer’s editor with Arabic for this page. Try your own posts on its free plan.' },
        { title: 'Can I use Tadween from Claude or ChatGPT, like Buffer?', content: 'Yes. Every paid plan includes the MCP server, so Claude, ChatGPT and Cursor can list your channels and schedule posts. Tadween also has its own agent inside the app.' },
        { title: 'Does Tadween have a free plan?', content: 'No. Every plan starts with seven days free, and you only pay if you keep using Tadween.' },
      ],
    },
  },
};
