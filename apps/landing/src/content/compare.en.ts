import type { CompareDict } from './types';

// English copy for /compare. Numbers about the other tool are placeholders filled from
// lib/compare.ts (see CompareDict.page); its other facts must match that file's source page on
// the date there. Claims about Tadween follow the app, like the rest of the site, and never
// state plan limits, which Admin → Plans sets. Say what the other tool's page states, never what
// we assume it lacks.
export const compareEn: CompareDict = {
  meta: {
    title: 'Compare Tadween with other social media schedulers | Tadween',
    description: 'Tadween next to the schedulers people use today: prices at the same number of channels, right-to-left writing and AI tools, with sources and dates.',
  },
  index: {
    title: 'Tadween compared',
    sub: 'How Tadween stacks up against the tools you may be using, with the source and date of every fact about them.',
  },
  page: {
    crumb: 'Compare',
    start: 'Start 7-day trial',
    faqTitle: 'Questions',
    about: 'About this comparison',
    pricingHead: ['Channels and people', 'Tadween', '{name}'],
    tadweenCell: '{price} a month on {plan} (founder price)',
    tadweenCellRegular: '{price} a month on {plan}',
    freeYes: 'Yes: {n} channels and {posts} for one person, no card needed',
    freeNo: 'No; every plan starts with 7 days free',
    freeAnswerYes: 'Yes. Tadween Free covers {n} channels and {posts} for one person and costs nothing for as long as you use it. Paid plans start with seven days free.',
    freeAnswerNo: 'No. Every plan starts with seven days free, and you only pay if you keep using Tadween.',
    freePosts: '{n} posts a month',
    freePostsUnlimited: 'unlimited posts',
    themCell: '{price} a month on {plan}',
    yearlyNote: 'Tadween’s yearly plans save {pct}%.',
    founderNote: 'Tadween’s founder prices are for the first {cap} customers, and you keep yours while you stay subscribed.',
    disclosure: 'The Tadween team wrote this comparison. {name}’s prices and features come from {source}, read on {date}; Tadween’s prices are live from our pricing. If something here is out of date, tell us through the {contact}.',
    sourceLabel: '{name}’s pricing page',
    contactLabel: 'contact page',
  },
  items: {
    buffer: {
      title: 'Buffer alternative with flat plans: Tadween vs Buffer',
      description: 'Buffer charges per channel, Tadween per plan. Prices at 5, 15 and 40 channels, right-to-left writing, AI tools, and when Buffer is the better pick.',
      h1: 'Tadween vs Buffer',
      intro: 'Both schedule posts across your networks and both work with AI tools. The differences are how you pay, what each says about right-to-left languages such as Arabic, and how long you can try them.',
      blurb: 'Per-channel pricing against flat plans, right-to-left writing and AI tools.',
      chooseThem: {
        title: 'Choose Buffer if',
        items: [
          'You post to one or two channels: Buffer Essentials is ${essentials} a channel a month, billed monthly.',
          'You need approval workflows: Buffer’s Team plan has them, and Tadween doesn’t yet.',
          'You want a longer trial: Buffer’s is {trial} days, Tadween’s is 7.',
        ],
      },
      chooseUs: {
        title: 'Choose Tadween if',
        items: [
          'You write in a right-to-left language such as Arabic: the editor and the previews turn right to left, and the app can also run in Arabic.',
          'You run several channels: each plan has one price for all the channels it includes, where Buffer charges for each channel.',
          'You want an AI agent that writes and schedules your posts, in your language, inside the scheduler.',
        ],
      },
      compare: {
        title: 'Side by side',
        sub: 'What each one offers, from Tadween’s product and Buffer’s pricing page.',
        head: ['', 'Tadween', 'Buffer'],
        rows: [
          ['How you pay', 'One price per plan, for all the channels it includes', 'A price for each channel you connect'],
          ['Free plan', '{ourFree}', 'Yes: {freeChannels} channels, {freePosts} scheduled posts each'],
          ['Free trial', '7 days', '{trial} days'],
          ['Right-to-left languages', 'Right-to-left editing and previews, and a full Arabic interface', 'Not mentioned on Buffer’s pricing page'],
          ['AI in the app', 'An AI agent that writes and schedules posts', 'An AI Assistant that refines and repurposes posts'],
          ['AI tools you connect', 'An MCP server for Claude, ChatGPT, Cursor and other MCP clients, on every plan', 'Connects to Claude, ChatGPT, Codex and Cursor'],
        ],
        note: 'A row says only what each product states. Buffer’s side comes from its pricing page on the date below.',
      },
      pricing: {
        title: 'What you pay at 5, 15 and 40 channels',
        sub: 'Billed monthly on both sides, in US dollars. Buffer’s figure is the total its pricing page shows for that many channels: it charges per channel, and channels above {discountAbove} cost less.',
        sizes: ['5 channels, just you', '15 channels, a team of 5', '40 channels, any size of team'],
        note: 'Billed yearly, Buffer’s first {discountAbove} channels are ${essentialsYearly} (Essentials) or ${teamYearly} (Team) each a month.',
      },
      sections: [
        {
          title: 'Writing in Arabic and other right-to-left languages',
          body: [
            'When you type Arabic, Hebrew or another right-to-left language in Tadween, the editor and the previews switch to right to left on their own, and punctuation and numbers stay where Arabic readers expect them.',
            'Facebook, Instagram, LinkedIn and YouTube previews are drawn like their feeds, so you see an Arabic post the way it will publish. The whole app can run in Arabic too.',
            'Buffer’s pricing page doesn’t mention Arabic or right-to-left writing. If you post in a right-to-left language, try a few of your own posts on Buffer’s free plan before you decide.',
          ],
        },
        {
          title: 'AI tools',
          body: [
            'Buffer’s pricing page lists an AI Assistant that refines and repurposes your content, on every plan, and connections that let you manage your queue and draft posts from Claude, manage your content from ChatGPT and Codex, and automate Buffer from Cursor.',
            'Tadween has its own agent inside the app, which writes and schedules posts in your language, and an MCP server that Claude, ChatGPT, Cursor and other MCP clients connect to. The agent can’t delete posts.',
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
        { title: 'Is Tadween cheaper than Buffer?', content: 'It depends on how many channels you run. For one or two channels, Buffer Essentials at ${essentials} a channel can cost less. The more channels you add, the more a flat Tadween plan saves; the table above has the numbers at 5, 15 and 40 channels.' },
        { title: 'Does Buffer cost less per channel as you add more?', content: 'Above {discountAbove} channels, yes. Buffer’s pricing page says channels 1 to {discountAbove} are priced at the standard rate and any channels above {discountAbove} cost less per channel. The table above uses the totals Buffer’s page shows for 15 and 40 channels.' },
        { title: 'Does Buffer support Arabic?', content: 'Buffer’s pricing page doesn’t say, and we haven’t tested Buffer’s editor with Arabic for this page. Try your own posts on its free plan.' },
        { title: 'Can I use Tadween from Claude or ChatGPT, like Buffer?', content: 'Yes. Every plan comes with the MCP server, so Claude, ChatGPT and Cursor can list your channels and schedule posts. Tadween also has its own agent inside the app.' },
        { title: 'Does Tadween have a free plan?', content: '{ourFreeAnswer}' },
      ],
    },
  },
};
