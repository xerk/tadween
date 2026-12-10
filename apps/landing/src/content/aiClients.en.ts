import type { AiClientsDict } from './types';

// English copy for the AI client pages (/chatgpt, /claude-code, /cue and the rest). The steps,
// snippets and vendor docs are in lib/aiClients.ts; each method's `steps` here has one line per
// step there, in the same order. Every step restates the vendor's current documentation.
// `items` are the documented clients' pages; `status` the pages of clients whose vendors
// document no way to add Tadween, which say only what those vendors' pages say. What the
// clients can do is the agent page's list, which follows the MCP tools the backend registers.
// Client names are their owners' trademarks, written as text.
export const aiClientsEn: AiClientsDict = {
  page: {
    eyebrow: '{name} + Tadween',
    start: 'Start for free',
    stepsLink: 'See the {n} steps',
    smallPrint:
      'Tadween is a social media scheduler for Facebook, Instagram, LinkedIn, Threads and YouTube. {name} works with it through Tadween’s MCP server, using the same tools as the agent inside the app. Read what it schedules before it goes out. {updated}',
    smallPrintLink: 'Every AI tool that works with Tadween',
    connectTitle: 'Set up {name} with Tadween: {n} steps',
    connectSub: 'Tadween is not an app in any AI directory, so you add it to {name} yourself as a remote MCP server. It takes about a minute, and you can remove it at any time.',
    frameOnline: 'Tadween connected',
    frameInput: 'Reply to {name}…',
    connectLabel: 'Connect',
    connectTime: 'about a minute',
    askLabel: 'Ask',
    askLive: 'Connected',
    askTitle: 'Ask {name} in plain words',
    askBody: 'From then on {name} reaches for Tadween’s tools whenever a request needs them. Tadween keeps what it schedules and publishes it on time, whether the chat is open or not.',
    via: 'Sent through Tadween',
    alsoTry: 'More to try',
    docs: '{name}’s own documentation for these steps:',
    otherMethod: 'With an API key instead',
    orbitTitle: 'Connect once, reach all your channels',
    orbitSub: 'Your Facebook, Instagram, LinkedIn, Threads and YouTube accounts live in Tadween. {name} uses the ones you name, and Tadween sends each post at its time.',
    canTitle: '{name}’s tools in Tadween',
    canSub: 'The same tools the agent inside Tadween uses, on the channels you connected.',
    mcpTitle: 'The Tadween MCP server, in short',
    mcpSub: 'MCP, the Model Context Protocol, is the open standard AI tools use to plug into other apps. Tadween’s MCP server gives {name} a set of tools for your workspace, so it can read your channels and calendar and schedule posts without you opening the dashboard.',
    mcpCardTitle: 'What happens when you ask',
    mcpCardBody: 'With Tadween added, {name} finds its tools by itself and picks the ones a request calls for.',
    mcpPoints: [
      'It looks up the channels in your workspace',
      'It reads each channel’s rules and settings before it writes',
      'It saves a draft, schedules, or publishes now: whichever you asked for',
      'It checks your calendar for what is already planned',
      'Your other {name} connectors keep working beside it',
    ],
    mcpCodeLabel: 'Main Tadween MCP tools',
    mcpTools: {
      integrationList: 'your connected channels',
      groupList: 'your customers, for agencies',
      integrationSchema: 'each channel’s rules and settings',
      triggerTool: 'live data a channel’s settings need',
      integrationSchedulePostTool: 'draft, schedule or publish a post',
      postsListTool: 'the posts in a date range',
      postSettingsTool: 'change a waiting post’s settings, not its text or time',
      uploadFromUrlTool: 'bring in an image or video from a public link',
      generateImageTool: 'make an image, with your AI credits',
      generateVideoTool: 'make a short video, with your AI credits',
    },
    promptsTitle: 'Example requests for {name}',
    promptsSub: 'Write them in plain words in your own language, with the channel, the day and the tone. Four to start with:',
    channelsTitle: 'Channels {name} can reach through Tadween',
    channelsSub: 'Facebook, Instagram, LinkedIn, Threads and YouTube first, then every other network Tadween publishes to. Once an account is connected in Tadween, {name} can use it.',
    channelsNote: 'Profiles, pages and channels all connect the same way. Each network keeps its own limits and settings, and {name} reads them before it posts.',
    thisPage: 'This page',
    helpTitle: 'Cost, safety and fixes',
    costTitle: 'What it costs',
    costBody: 'Connecting {name} costs nothing extra. The MCP connection comes with every Tadween plan, Free included, and paid plans start with seven days free. Images and videos the agent makes use your plan’s AI credits.',
    costLink: 'Compare plans',
    securityTitle: 'Keeping your workspace safe',
    securityBody: 'With sign-in, {name} opens a Tadween window and nothing connects until you approve it; no password is shared. A key, where a client takes one, goes in a header or an environment variable, never in a URL. Revoke an app under Settings, Approved apps, or rotate your key under Settings, API & MCP.',
    troubleTitle: 'If it doesn’t connect',
    faqTitle: '{name} and Tadween: your questions',
    relatedTitle: 'More AI tools for Tadween',
    allClients: 'See every AI tool',
    relatedLabel: 'Related:',
    updated: 'Steps last checked against the vendor’s documentation on {date}.',
    ctaTitle: 'Let {name} plan your social week',
    ctaBody: 'Start for free, connect your accounts, then connect {name} and ask.',
    sharedFaq: [
      {
        title: 'Is there an official Tadween app for {name}?',
        content: 'No. Tadween isn’t listed in any AI app directory. You add it to {name} yourself as a remote MCP server, with the steps on this page, and {name} uses the same tools as the agent inside Tadween.',
      },
      {
        title: 'Will {name} post without asking me?',
        content: '{name} calls Tadween only when you ask it to, and many clients ask you to confirm each action. It can delete a post when you ask, but it can’t rewrite the text of one that is already scheduled. Every post it schedules is on your calendar, where you can edit or remove it.',
      },
      {
        title: 'Will posts go out if I close {name}?',
        content: 'Yes. When {name} schedules a post, Tadween keeps it and publishes it at its time, whether or not the chat is open.',
      },
      {
        title: 'Does {name} see my social media passwords?',
        content: 'No. Your social accounts are connected in Tadween, and {name} only talks to Tadween. It never sees your Facebook, Instagram, LinkedIn or other social logins.',
      },
      {
        title: 'How do I disconnect {name}?',
        content: 'If {name} signed in, revoke it in Tadween under Settings, Approved apps. If it uses your API key, rotate the key under Settings, API & MCP; the old key stops working right away.',
      },
      {
        title: 'Which Tadween plan do I need?',
        content: 'The MCP connection comes with every plan, Free included, and paid plans start with seven days free. Images and videos the agent generates use your plan’s AI credits.',
      },
    ],
  },
  statusPage: {
    eyebrow: '{name} and Tadween',
    start: 'Start for free',
    standLink: 'See where things stand',
    smallPrintLink: 'Every AI tool Tadween lists',
    smallPrint: 'Tadween is a social media scheduler for Facebook, Instagram, LinkedIn, Threads and YouTube, with an MCP server for AI tools. This page says only what the vendor’s own documentation says about {name}, as read on {date}.',
    tiers: { vague: 'Steps not documented', none: 'No documented way' },
    standTitle: 'Where things stand',
    standSub: 'What the vendor’s own documentation says about adding Tadween to {name}, and what it leaves out, as read on {date}.',
    documentedTitle: 'What is documented',
    missingTitle: 'What isn’t',
    quotesTitle: 'In the vendor’s own words',
    checked: 'Vendor documentation read on {date}.',
    todayTitle: 'What you can do today',
    methodTitle: 'The documented route',
    siblingTitle: 'The closest documented tool: {name}',
    addressTitle: 'Tadween’s MCP address',
    addressBody: 'Any tool whose vendor documents adding a remote MCP server over HTTP can use this address and sign in to Tadween. The AI agent page has the general steps.',
    addressLabel: 'MCP server URL',
    addressLink: 'How to connect',
    ctaTitle: 'Plan your social week in Tadween',
    ctaBody: 'Start for free, connect your accounts, and schedule with the agent inside Tadween or an AI tool that documents a way in.',
  },
  kinds: { assistant: 'Chat assistants', coding: 'Coding agents and editors', agent: 'Agents' },
  items: {
    chatgpt: {
      title: 'ChatGPT MCP: schedule social posts from ChatGPT | Tadween',
      description: 'Add Tadween to ChatGPT as a custom MCP server from Plugins, sign in, and ask ChatGPT to write and schedule your social posts. Steps, plans and example prompts.',
      h1: 'Schedule social posts with ChatGPT',
      bullets: ['A custom MCP server, added from Plugins in ChatGPT on the web', 'Draft, check and schedule social posts by asking', 'OpenAI documents it for ChatGPT Business, Enterprise and Edu'],
      blurb: 'Custom MCP server from Plugins, sign in with Tadween',
      methods: {
        oauth: {
          label: 'Sign in (OAuth)',
          how: 'A custom MCP server in ChatGPT on the web',
          steps: [
            'In ChatGPT on the web, go to Plugins (chatgpt.com/plugins).',
            'Select the plus button, then Add custom MCP server.',
            'Enter a name, for example Tadween, and optionally a description. Under Connection, enter the Server URL above.',
            'For authentication, choose OAuth. ChatGPT registers itself with Tadween (dynamic client registration).',
            'Review the risk warning and select I understand and want to continue.',
            'Select Create as a plugin, then review the tools ChatGPT discovered.',
            'Install the plugin. In a new conversation, type @, select the plugin, and sign in to Tadween when ChatGPT asks.',
          ],
        },
      },
      connect: {
        title: 'Add Tadween from Plugins in ChatGPT',
        body: 'In Plugins, add a custom MCP server with this address and OAuth, create it as a plugin, then sign in to Tadween when ChatGPT asks.',
      },
      demo: {
        lang: 'en',
        prompt: 'Draft a Facebook post for Nile Studio about our open studio night on the 22nd and schedule it for Sunday at 9:00.',
        tools: [
          { tool: 'integrationList', label: 'Found Nile Studio on Facebook' },
          { tool: 'integrationSchedulePostTool', label: 'Scheduled 1 post' },
        ],
        reply: 'Done. It goes out on Nile Studio on Sunday at 09:00. Open it in Tadween to change anything before then.',
        posts: [{ net: 'facebook', name: 'Nile Studio', text: 'Nile Studio opens its doors on the 22nd…', when: 'Sun 09:00' }],
      },
      ask: {
        prompt: 'What is scheduled this week?',
        reply: 'Three posts: Monday at 08:30 on Instagram, Wednesday at 08:30 on your LinkedIn page, and Thursday at 12:00 on YouTube. Want me to draft one for Friday?',
        nets: ['instagram', 'linkedin-page', 'youtube'],
      },
      alsoTry: ['List my Tadween channels', 'Save a draft for Thursday', 'Turn this article into a post'],
      compare: {
        title: 'Which ChatGPT plans can add Tadween?',
        sub: 'OpenAI’s help center names the plans where custom MCP servers are available, and who in a workspace can add one.',
        head: ['ChatGPT plan', 'Custom MCP servers', 'Who can add Tadween'],
        rows: [
          ['Business', 'Yes, on ChatGPT web', 'Workspace admins and owners'],
          ['Enterprise and Edu', 'Yes, on ChatGPT web', 'Admins and owners, and members an admin gives the “Create plugins with MCPs” permission (off by default on Enterprise)'],
          ['Free, Go, Plus and Pro', 'OpenAI’s help center doesn’t say', 'Not documented'],
        ],
        note: 'From OpenAI’s help center, linked above. Plans change, so check it for the current list.',
      },
      prompts: [
        { tag: 'Repurpose', nets: ['linkedin-page'], title: 'Turn an article into a post', text: 'Turn this article into a LinkedIn post for my company page and schedule it for Tuesday at 9:00.', lang: 'en' },
        { tag: 'Check the week', nets: ['instagram', 'youtube'], title: 'See what is scheduled', text: 'What is scheduled on Instagram and YouTube this week?', lang: 'en' },
        { tag: 'Draft first', nets: ['threads'], title: 'Save a draft to review', text: 'Save a Threads draft about our new hire for Thursday. Don’t schedule it yet.', lang: 'en' },
        { tag: 'In Arabic', nets: ['facebook'], title: 'Write in Egyptian Arabic', text: 'اكتب بوست فيسبوك عن الويبينار بتاعنا وجدوله يوم الحد الساعة ١٠ الصبح.', lang: 'ar' },
      ],
      versus: {
        title: 'ChatGPT, Codex or a dot: which is this page for?',
        sub: 'All three are OpenAI products. This page is for ChatGPT, the chat assistant.',
        items: [
          { name: 'ChatGPT', body: 'OpenAI’s chat assistant on chatgpt.com. Add Tadween as a custom MCP server from Plugins, sign in, and ask in the chat.', href: 'self' },
          { name: 'Codex', body: 'OpenAI’s coding agent for the terminal and your editor. It connects to Tadween as a remote MCP server, with sign-in or an API key.', href: 'agent' },
          { name: 'OpenAI dots', body: 'OpenAI’s always-on agent inside ChatGPT. A dot uses the plugins on your account, but OpenAI doesn’t say whether a custom MCP plugin counts.', href: 'openai-dots' },
        ],
      },
      notes: [
        'OpenAI’s help center says custom MCP server connections are available for ChatGPT Business and Enterprise/Edu, on ChatGPT web. It doesn’t say whether Free, Go, Plus or Pro accounts can add one.',
        'On Business, only workspace admins and owners can create a custom MCP plugin. On Enterprise and Edu, an admin can also give members the “Create plugins with MCPs” permission.',
        'Adding the server is web only. By default ChatGPT asks you to confirm write actions, such as scheduling.',
      ],
      trouble: [
        'There is no Add custom MCP server option: your plan or your role in the workspace may not allow it. OpenAI documents it for Business, Enterprise and Edu, on the web.',
        'Tadween isn’t in the chat: type @ and select the plugin.',
        'The plugin won’t connect: check that you chose OAuth and used the address that ends in /mcp-oauth-dynamic. ChatGPT can’t send an API key.',
      ],
      faq: [
        {
          title: 'How do I connect Tadween to ChatGPT?',
          content: 'In ChatGPT on the web, go to Plugins, select the plus button, then Add custom MCP server. Name it Tadween, enter {api}/mcp-oauth-dynamic as the Server URL, choose OAuth, and select Create as a plugin. Install it, then sign in to Tadween when ChatGPT asks.',
        },
        {
          title: 'Which ChatGPT plans can add Tadween?',
          content: 'OpenAI’s help center says custom MCP server connections are available for ChatGPT Business and Enterprise/Edu, on ChatGPT web. It doesn’t say whether Free, Go, Plus or Pro can add one, so check the help center, linked above, for the current list.',
        },
        {
          title: 'Do I need an API key for ChatGPT?',
          content: 'No. ChatGPT’s options are OAuth or no authentication, and OpenAI says it can’t present custom API keys. You sign in to Tadween in a window and approve it.',
        },
        {
          title: 'How is ChatGPT different from Codex?',
          content: 'ChatGPT is the chat assistant; Codex is OpenAI’s coding agent for the terminal and your editor. Both can connect to Tadween, and Codex can also use an API key.',
        },
      ],
    },
    claude: {
      title: 'Claude MCP connector: schedule social posts | Tadween',
      description: 'Add Tadween to Claude as a custom connector on the web or desktop, sign in, and ask Claude to write and schedule social posts. Steps and example prompts.',
      h1: 'Schedule social posts with Claude',
      bullets: ['A custom connector on claude.ai and Claude Desktop', 'Plan, write and schedule social posts by asking', 'Sign in with Tadween, or use an API key'],
      blurb: 'Custom connector on the web and desktop',
      methods: {
        oauth: {
          label: 'Sign in (OAuth)',
          how: 'A custom connector, on the web or desktop',
          steps: [
            'Go to Customize → Connectors (claude.ai/customize/connectors), on the web or in Claude Desktop.',
            'Click + Add, then Add custom connector.',
            'Enter the remote MCP server URL above, then click Continue.',
            'Check the name Claude filled in, for example Tadween.',
            'Under Sign-in method, choose OAuth.',
            'For how Claude identifies itself, choose Automatic registration (DCR). Some dialogs call it Register automatically.',
            'Click Add.',
            'If the connector shows Connect, click it and sign in to Tadween.',
            'In a chat, click + then Connectors, and turn Tadween on for that conversation.',
          ],
        },
        key: {
          label: 'API key',
          how: 'The same connector, with your key',
          steps: [
            'Go to Customize → Connectors (claude.ai/customize/connectors), on the web or in Claude Desktop.',
            'Click + Add, then Add custom connector.',
            'Enter this remote MCP server URL, then click Continue:',
            'Check the name Claude filled in, for example Tadween.',
            'Under Sign-in method, choose API key.',
            'Paste your Tadween API key (Settings, API & MCP). Under Send as, choose Authorization: Bearer. Claude adds “Bearer” for you, so enter the key alone:',
            'Click Add.',
            'In a chat, click + then Connectors, and turn Tadween on for that conversation.',
          ],
        },
      },
      connect: {
        title: 'Paste one address into Claude',
        body: 'Paste this address in Claude under Customize → Connectors → Add custom connector, choose OAuth, then sign in to Tadween when Claude asks.',
      },
      demo: {
        lang: 'en',
        prompt: 'Plan three posts for Cairo Coffee Co. next week on Facebook, Instagram and LinkedIn, one in Arabic, and schedule them Monday, Wednesday and Friday at 8:30.',
        tools: [
          { tool: 'integrationList', label: 'Found Cairo Coffee Co. on Facebook, Instagram and LinkedIn' },
          { tool: 'integrationSchedulePostTool', label: 'Scheduled 3 posts' },
        ],
        reply: 'All three are on your calendar. The Wednesday post, on Instagram, is in Arabic.',
        posts: [
          { net: 'facebook', name: 'Cairo Coffee Co.', text: 'New single origin from Sidamo…', when: 'Mon 08:30' },
          { net: 'instagram', name: 'Cairo Coffee Co.', text: 'جلسة تذوق يوم الخميس الساعة ٦…', when: 'Wed 08:30' },
          { net: 'linkedin-page', name: 'Cairo Coffee Co.', text: 'Meet the team behind our new roastery…', when: 'Fri 08:30' },
        ],
      },
      ask: {
        prompt: 'Schedule a post to our LinkedIn page for tomorrow at 9:00 welcoming Mona to the team. Keep it warm and short.',
        reply: 'Done. I found your LinkedIn page and scheduled it for 09:00 tomorrow. Want an Arabic version for Thursday too?',
        nets: ['linkedin-page'],
      },
      alsoTry: ['List my Tadween channels', 'Plan next week on Instagram', 'Save it as a draft instead'],
      compare: {
        title: 'Which Claude plans can add Tadween?',
        sub: 'Tadween connects to Claude as a custom connector. Free, Pro, Max, Ultra, Team and Enterprise can all add one; who adds it depends on the plan.',
        head: ['Claude plan', 'Custom connectors', 'Who adds Tadween'],
        rows: [
          ['Free', 'Yes, one custom connector', 'You, under Customize → Connectors'],
          ['Pro, Max and Ultra', 'Yes', 'You, under Customize → Connectors'],
          ['Team', 'Yes', 'An owner or primary owner, under Organization settings → Connectors; then each member clicks Connect'],
          ['Enterprise', 'Yes', 'An owner, a primary owner or a custom role that manages Libraries, under Organization settings → Connectors; then each member clicks Connect'],
        ],
        note: 'Claude connects from Anthropic’s servers, not from your computer, so a connector you add works on claude.ai and Claude Desktop, and in Cowork where your plan includes it. Claude’s help center, linked above, has the current plans.',
      },
      prompts: [
        { tag: 'Plan a week', nets: ['facebook', 'instagram', 'linkedin'], title: 'Plan your social week', text: 'Plan three posts for next week from these notes, one each on Facebook, Instagram and LinkedIn, and schedule them Monday, Wednesday and Friday at 8:30.', lang: 'en' },
        { tag: 'From notes', nets: ['linkedin'], title: 'Turn notes into a post', text: 'Write a LinkedIn post from these meeting notes and save it as a draft for Monday.', lang: 'en' },
        { tag: 'Check the calendar', nets: ['instagram', 'youtube'], title: 'See what is going out', text: 'Show every post scheduled for next week, by day.', lang: 'en' },
        { tag: 'In Arabic', nets: ['threads'], title: 'Write in Egyptian Arabic', text: 'اكتب بوست على ثريدز عن العرض الجديد وحطه مسودة يوم الخميس.', lang: 'ar' },
      ],
      versus: {
        title: 'Claude, Claude Code or Cowork: which one is this?',
        sub: 'They are three Anthropic products, and each can connect to Tadween. This page is for Claude, the chat assistant.',
        items: [
          { name: 'Claude', body: 'The chat assistant on claude.ai and Claude Desktop. Add Tadween as a custom connector and ask in the chat. No terminal and no key.', href: 'self' },
          { name: 'Claude Code', body: 'Anthropic’s coding agent in the terminal. One claude mcp add command adds Tadween, then you sign in from /mcp.', href: 'claude-code' },
          { name: 'Cowork', body: 'Claude’s workspace for multi-step tasks, on the web, desktop and mobile. Once you add Tadween in Claude, the same connector is available in Cowork.', href: 'agent' },
        ],
      },
      notes: [
        'Custom connectors work on Claude’s Free, Pro, Max, Ultra, Team and Enterprise plans. The Free plan allows one custom connector.',
        'Claude connects from Anthropic’s servers, so the same connector works on claude.ai and Claude Desktop, and in Cowork where your plan includes it.',
        'You can’t edit a custom connector’s address or credentials. To change them, remove it and add it again.',
      ],
      trouble: [
        'Claude sees no channels: connect your social accounts in Tadween first, then ask Claude to list your channels.',
        'Tadween isn’t in the chat: click + → Connectors and turn Tadween on for this chat.',
        'Claude asks you to sign in again: open Customize → Connectors, click Connect on Tadween and approve your workspace once more.',
      ],
      faq: [
        {
          title: 'How do I connect Tadween to Claude?',
          content: 'In Claude, go to Customize → Connectors, click + Add, then Add custom connector. Enter {api}/mcp-oauth-dynamic and click Continue, choose OAuth as the sign-in method and Automatic registration (DCR), click Add, and sign in to Tadween to approve your workspace.',
        },
        {
          title: 'Do I need an API key for Claude?',
          content: 'Not with sign-in: you sign in to Tadween in a window and approve it. Claude’s custom connectors also take an API key, with {api}/mcp as the address and Authorization: Bearer as the way to send it. On a Team or Enterprise plan everyone who uses that connector shares the one key, so sign-in is the better choice there.',
        },
        {
          title: 'Which OAuth client option should I pick?',
          content: 'Choose Automatic registration (DCR), which some dialogs call Register automatically. Tadween supports dynamic client registration, so Claude registers itself the first time it connects.',
        },
        {
          title: 'What’s the difference between Claude, Claude Code and Cowork?',
          content: 'Claude is the chat assistant on the web, desktop and mobile. Cowork is Claude’s workspace for multi-step tasks, and it can use the same connector. Claude Code is the coding agent in your terminal, with its own one-line setup.',
        },
      ],
    },
    gemini: {
      title: 'Gemini MCP: schedule social posts from Gemini | Tadween',
      description: 'Add Tadween to the Gemini app as a custom app, sign in, and ask Gemini to write and schedule social posts. For personal Google Accounts in the US, in English.',
      h1: 'Schedule social posts with Gemini',
      bullets: ['A custom app, added under Connected Apps in the Gemini web app', 'Draft, check and schedule social posts by asking', 'Only in the US, for people 18 or over, with a personal Google Account, in English, with History on'],
      blurb: 'Custom app in the Gemini web app, in the US only',
      methods: {
        oauth: {
          label: 'Sign in (OAuth)',
          how: 'A custom app in the Gemini web app',
          steps: [
            'On your computer, go to gemini.google.com.',
            'At the bottom, click Settings, then Connected Apps. If you don’t find Connected Apps, first click Personal Intelligence, then Connected Apps.',
            'Under Custom apps, use the Add a custom app link to get started field, or click Add a custom app if you’ve already connected one.',
            'Enter the MCP server URL above. Tadween supports Dynamic Client Registration, so you don’t need to open Advanced features or enter credentials.',
            'Click Next and follow the on-screen instructions to sign in to Tadween and approve access.',
            'In a chat, type @ and select the Tadween app to make sure Gemini uses it.',
          ],
        },
      },
      connect: {
        title: 'Paste one address into Gemini',
        body: 'In the Gemini web app, open Settings, then Connected Apps, and add a custom app with this address. Click Next, then sign in to Tadween.',
      },
      demo: {
        lang: 'en',
        prompt: 'Write an Instagram post for Sahel Bakery about our weekend brunch menu and schedule it for Friday at 10:00.',
        tools: [
          { tool: 'integrationList', label: 'Found Sahel Bakery on Instagram' },
          { tool: 'integrationSchedulePostTool', label: 'Scheduled 1 post' },
        ],
        reply: 'Scheduled, once you confirmed it. It goes out on Sahel Bakery on Friday at 10:00.',
        posts: [{ net: 'instagram', name: 'Sahel Bakery', text: 'Weekend brunch is back: shakshuka, fresh simit…', when: 'Fri 10:00' }],
      },
      ask: {
        prompt: 'What is going out on our Facebook page this week?',
        reply: 'Two posts: Tuesday at 09:00 and Thursday at 18:30. Want me to draft one for Saturday?',
        nets: ['facebook'],
      },
      alsoTry: ['List my Tadween channels', 'Save a draft for Thursday', 'Turn this note into a post'],
      compare: {
        title: 'Who can add Tadween to Gemini today?',
        sub: 'Google’s help page lists what custom apps in Gemini need. Tadween is a custom app, so all of it applies.',
        head: ['Requirement', 'Google’s help page says', 'What that means'],
        rows: [
          ['Country and age', 'You must be 18 or over and in the US', 'Outside the US, Gemini doesn’t offer custom apps'],
          ['Google Account', 'A personal account; not a work or school account for now', 'Add Tadween from a personal account'],
          ['Language and History', 'English only for now, and History must be on', 'Custom apps are unavailable while History is off'],
          ['Where you add it', 'Only in the Gemini web app', 'Once connected, Tadween also works in the Gemini mobile app'],
          ['Sign-in', 'Dynamic Client Registration, or OAuth credentials you enter yourself', 'Gemini registers itself with Tadween; there is no API-key option'],
        ],
        note: 'From Google’s help page, linked above. It marks the account and language limits “for now”, so check it for the current list.',
      },
      prompts: [
        { tag: 'Plan a week', nets: ['facebook', 'instagram'], title: 'Plan your social week', text: 'Plan three posts for next week from these notes, on Facebook and Instagram, and schedule them Monday, Wednesday and Friday at 9:00.', lang: 'en' },
        { tag: 'Check the week', nets: ['instagram', 'youtube'], title: 'See what is scheduled', text: 'What is scheduled on Instagram and YouTube this week?', lang: 'en' },
        { tag: 'Draft first', nets: ['linkedin-page'], title: 'Save a draft to review', text: 'Save a draft for our LinkedIn page about the new branch for Thursday. Don’t schedule it yet.', lang: 'en' },
        { tag: 'An Arabic post', nets: ['facebook'], title: 'Ask for a post in Arabic', text: 'Write a Facebook post in Egyptian Arabic about our Ramadan opening hours and save it as a draft.', lang: 'en' },
      ],
      versus: {
        title: 'Gemini, ChatGPT or Claude?',
        sub: 'Three chat assistants that can add Tadween as a remote MCP server. This page is for Gemini, Google’s assistant.',
        items: [
          { name: 'Gemini', body: 'Google’s chat assistant on gemini.google.com and in the Gemini mobile app. Add Tadween as a custom app on the web, then type @ to use it. In the US only.', href: 'self' },
          { name: 'ChatGPT', body: 'OpenAI’s chat assistant. Add Tadween as a custom MCP server from Plugins; OpenAI documents it for Business, Enterprise and Edu.', href: 'chatgpt' },
          { name: 'Claude', body: 'Anthropic’s chat assistant. Add Tadween as a custom connector on the web or desktop, with sign-in or an API key.', href: 'claude' },
        ],
      },
      notes: [
        'Google offers custom apps in Gemini only if you are 18 or over and in the US, with a personal Google Account, in English. Work and school accounts can’t use them for now.',
        'History must be on. Custom apps are unavailable when it’s off.',
        'You can connect a custom app only in the Gemini web app. Once connected, it also works in the Gemini mobile app.',
        'Gemini asks you to confirm before any write action, such as scheduling a post.',
      ],
      trouble: [
        'There is no Connected Apps: click Personal Intelligence first. Custom apps need a personal Google Account, in the US, in English, with History on.',
        'Gemini doesn’t use Tadween: type @ in the chat and select the Tadween app.',
        'The sign-in doesn’t start: check that the address ends in /mcp-oauth-dynamic and leave Advanced features closed. Gemini can’t send an API key.',
        'Gemini sees no channels: connect your social accounts in Tadween first, then ask it to list your channels.',
      ],
      faq: [
        {
          title: 'How do I connect Tadween to Gemini?',
          content: 'On your computer, go to gemini.google.com, click Settings, then Connected Apps. Under Custom apps, add a custom app with the address {api}/mcp-oauth-dynamic, click Next, and sign in to Tadween to approve access. In a chat, type @ and select the Tadween app.',
        },
        {
          title: 'Who can use custom apps in Gemini?',
          content: 'Google’s help page says you must be 18 or over and in the US, with a personal Google Account, and that custom apps are English only for now. Work and school accounts can’t use them yet, and History must be on.',
        },
        {
          title: 'Do I need an API key for Gemini?',
          content: 'No. Google’s help page offers two ways to sign in, Dynamic Client Registration or OAuth credentials you enter yourself, and no custom header, so Gemini can’t send a Tadween API key. Tadween supports Dynamic Client Registration, so you only sign in and approve.',
        },
        {
          title: 'Does it work in the Gemini mobile app?',
          content: 'You add Tadween in the Gemini web app. Once it is connected, it also works in the Gemini mobile app.',
        },
        {
          title: 'Is this page about Gemini CLI?',
          content: 'No. It is about the Gemini app. Google’s notice for Gemini Code Assist for individuals says those accounts can no longer use the Login with Google option to access Gemini CLI, so this page gives no steps for it.',
        },
      ],
    },
    'grok-bot': {
      title: 'Grok Bot MCP: schedule social posts with Grok Bot | Tadween',
      description: 'Add Tadween to Grok Bot as a custom connector in the desktop app, sign in or send an API key in a header, and ask your Bot to write and schedule social posts.',
      h1: 'Schedule social posts with Grok Bot',
      bullets: ['A custom connector, added from Connect apps in the Grok Bot desktop app', 'Sign in with Tadween, or send an API key in a header', 'Grok Bot comes with Premium, Super and Ultra on The X Subscription, not Plus'],
      blurb: 'Custom connector in the desktop app',
      methods: {
        oauth: {
          label: 'Sign in (OAuth)',
          how: 'A custom connector in the desktop app',
          steps: [
            'In the Grok Bot desktop app, open Connect apps from the sidebar and choose Add a custom connector at the bottom.',
            'Enter a Name, such as Tadween, and pick the Type Remote HTTPS.',
            'Enter the address above as the Server URL. Leave the OAuth Client ID empty: Tadween supports Dynamic Client Registration.',
            'Choose Add plugin to save it.',
            'When Grok Bot asks you to Authorize or Authenticate, finish the Tadween sign-in in your browser. If the app shows Needs auth, open it and choose Authenticate.',
            'Confirm Tadween appears under Installed. In a chat, type @ to attach it to a task.',
          ],
        },
        key: {
          label: 'API key',
          how: 'The same connector, with your key in a header',
          steps: [
            'In the Grok Bot desktop app, open Connect apps and choose Add a custom connector at the bottom.',
            'Enter a Name, pick the Type Remote HTTPS, and enter this address as the Server URL:',
            'Under HTTP headers, add an Authorization header whose value is Bearer followed by your Tadween API key (Settings, API & MCP):',
            'Choose Add plugin to save it.',
          ],
        },
      },
      connect: {
        title: 'Add Tadween as a custom connector',
        body: 'In the Grok Bot desktop app, open Connect apps and choose Add a custom connector. Pick Remote HTTPS, paste this address as the Server URL, then sign in to Tadween when Grok Bot asks.',
      },
      demo: {
        lang: 'en',
        prompt: 'Write this week’s product digest as a LinkedIn post for the Rakeeza page and schedule it for Monday at 9:00.',
        tools: [
          { tool: 'integrationList', label: 'Found Rakeeza on LinkedIn' },
          { tool: 'integrationSchedulePostTool', label: 'Scheduled 1 post' },
        ],
        reply: 'Scheduled for Monday at 09:00 on the Rakeeza page. It opens with this week’s three updates.',
        posts: [{ net: 'linkedin-page', name: 'Rakeeza', text: 'This week at Rakeeza: three updates…', when: 'Mon 09:00' }],
      },
      ask: {
        prompt: 'Save a Threads draft about Thursday’s webinar. Don’t schedule it yet.',
        reply: 'Saved as a draft for Thursday on Threads. It’s on your Tadween calendar to review.',
        nets: ['threads'],
      },
      alsoTry: ['List my Tadween channels', 'What is scheduled next week?', 'Post the digest to Facebook too'],
      compare: {
        title: 'Sign in or API key: which should I use?',
        sub: 'Both reach the same Tadween tools, from the same Add a custom connector form. Sign-in leaves no key to store.',
        head: ['Method', 'Sign in (OAuth)', 'API key'],
        rows: [
          ['Address', '{api}/mcp-oauth-dynamic', '{api}/mcp'],
          ['What you fill in', 'A Name, the Type Remote HTTPS and the Server URL; the OAuth Client ID stays empty', 'A Name, the Type Remote HTTPS, the Server URL and an Authorization header under HTTP headers'],
          ['Where the secret lives', 'There is no key: you approve Grok Bot in a Tadween window', 'In the connector’s HTTP headers'],
          ['How to switch it off', 'Revoke Grok Bot under Settings, Approved apps', 'Rotate the key under Settings, API & MCP'],
        ],
        note: 'A connected app is account-wide: every Bot you run can use it. On a team, the team’s connector policy decides whether the server is allowed.',
      },
      prompts: [
        { tag: 'Weekly digest', nets: ['linkedin-page'], title: 'Post the week’s digest', text: 'Write this week’s product digest as a LinkedIn post for our company page and schedule it for Monday at 9:00.', lang: 'en' },
        { tag: 'Check the week', nets: ['facebook', 'instagram'], title: 'See what is going out', text: 'List everything scheduled on Facebook and Instagram next week, by day.', lang: 'en' },
        { tag: 'Draft first', nets: ['threads'], title: 'Save a draft to review', text: 'Save a Threads draft about Thursday’s webinar. Don’t schedule it yet.', lang: 'en' },
        { tag: 'In Arabic', nets: ['facebook'], title: 'Write in Egyptian Arabic', text: 'اكتب بوست فيسبوك عن ملخص الأسبوع وجدوله يوم الحد الساعة ١٠ الصبح.', lang: 'ar' },
      ],
      versus: {
        title: 'Grok Bot, Grok Build or an OpenAI dot?',
        sub: 'Grok Bot and Grok Build are both from xAI. This page is for Grok Bot, the always-on agent.',
        items: [
          { name: 'Grok Bot', body: 'xAI’s always-on agent that works on its own cloud computer. You reach it from a desktop app, mobile, Slack, Microsoft Teams or X, and add Tadween as a custom connector.', href: 'self' },
          { name: 'Grok Build', body: 'xAI’s coding agent, run in the terminal as the grok command; its desktop app is the former Cursor. It connects to Tadween as a remote MCP server.', href: 'agent' },
          { name: 'OpenAI dots', body: 'OpenAI’s always-on agent inside ChatGPT. OpenAI doesn’t say whether a dot can use a custom MCP plugin, so its page says where things stand.', href: 'openai-dots' },
        ],
      },
      notes: [
        'Grok Bot is included on The X Subscription’s Premium, Super and Ultra plans, not Plus. Legacy Grok Build paid plans, self-serve Teams and linked SuperGrok or X Premium+ subscriptions also give access.',
        'The custom connector form is in the desktop app. A Bot can also add an MCP server by URL if you ask it in chat.',
        'On a team, Grok Bot inherits the team’s connector policy. A blocked server shows Disabled by team admin, and Enterprise teams can use an MCP allowlist.',
        'A connected app is account-wide: every Bot you run can use it.',
        'xAI’s docs say the OAuth Client ID is optional and that Dynamic Client Registration is supported, and they name the HTTP headers field without showing its layout. The sign-in prompts in step 5 are the ones they describe for apps from the catalog.',
      ],
      trouble: [
        'Tadween shows Needs auth: open it, choose Authenticate and finish the sign-in in your browser.',
        'Tadween shows Disabled by team admin: your team’s connector policy blocks the server. Ask an admin to allow it.',
        'With a key: the Authorization header’s value must be Bearer, a space, then the key, and the key must not have been rotated.',
        'Grok Bot sees no channels: connect your social accounts in Tadween first, then ask it to list your channels.',
      ],
      faq: [
        {
          title: 'How do I connect Tadween to Grok Bot?',
          content: 'In the Grok Bot desktop app, open Connect apps and choose Add a custom connector. Enter a Name, pick the Type Remote HTTPS, enter {api}/mcp-oauth-dynamic as the Server URL and choose Add plugin. Then finish the Tadween sign-in in your browser when Grok Bot asks.',
        },
        {
          title: 'Which plans include Grok Bot?',
          content: 'xAI’s docs say Grok Bot is included on The X Subscription’s Premium, Super and Ultra plans, and that the Plus plan doesn’t include it. Legacy Grok Build paid plans, self-serve Teams and linked SuperGrok or X Premium+ subscriptions also give access.',
        },
        {
          title: 'Sign in or API key: which should I use?',
          content: 'Sign in is simpler and there is no key to store. Grok Bot’s custom connectors also take custom HTTP headers, so you can use {api}/mcp with an Authorization header that carries your Tadween API key.',
        },
        {
          title: 'Do I add Tadween to every Bot?',
          content: 'No. A connected app is account-wide, so every Bot you run can use it. In a chat, type @ to attach Tadween to a task.',
        },
      ],
    },
    'kimi-code': {
      title: 'Kimi Code MCP: schedule LinkedIn posts | Tadween',
      description: 'Add Tadween to Kimi Code in ~/.kimi-code/mcp.json, with an API key read from your environment or a browser sign-in, and schedule posts about what you ship.',
      h1: 'Schedule LinkedIn and social posts with Kimi Code',
      bullets: ['One entry in ~/.kimi-code/mcp.json', 'An API key read from your environment, or a sign-in with /mcp-config login', 'Turn a changelog or a release into posts without leaving the terminal'],
      blurb: 'One entry in mcp.json',
      methods: {
        key: {
          label: 'API key',
          how: 'A key read from your environment',
          steps: [
            'Create an API key in Tadween (Settings, API & MCP) and add the entry above to ~/.kimi-code/mcp.json. bearerTokenEnvVar names the environment variable that holds the key.',
            'Set the variable in the shell you start Kimi Code from: export TADWEEN_API_KEY=<your-api-key>. Then run kimi to start a new session.',
            'Run /mcp to check that tadween is connected.',
          ],
        },
        oauth: {
          label: 'Sign in (OAuth)',
          how: 'With a browser sign-in instead',
          steps: [
            'Add Tadween to your user-level config, ~/.kimi-code/mcp.json, or run /mcp-config in Kimi Code to add it interactively. An entry with a url and no transport is an HTTP server:',
            'Start a new Kimi Code session, then authorize in the browser:',
            'Run /mcp to check that tadween is connected.',
          ],
        },
      },
      connect: {
        title: 'Add Tadween to mcp.json',
        body: 'Add this to ~/.kimi-code/mcp.json, set TADWEEN_API_KEY in your shell and start a new Kimi Code session. Only the variable’s name is in the file, never the key.',
      },
      demo: {
        lang: 'en',
        prompt: 'Read CHANGELOG.md, write a LinkedIn post about v3.1 for the Daftar page and schedule it for Tuesday at 10:00.',
        tools: [
          { tool: 'integrationList', label: 'Found Daftar on LinkedIn' },
          { tool: 'integrationSchedulePostTool', label: 'Scheduled 1 post' },
        ],
        reply: 'Scheduled for Tuesday at 10:00 on the Daftar page. It covers the three biggest changes in 3.1.',
        posts: [{ net: 'linkedin-page', name: 'Daftar', text: 'Daftar 3.1 is out: offline invoices…', when: 'Tue 10:00' }],
      },
      ask: {
        prompt: 'Summarise what changed since the last tag as a Threads post and save it as a draft.',
        reply: 'Saved as a draft on Threads. It’s on your Tadween calendar to review.',
        nets: ['threads'],
      },
      alsoTry: ['List my Tadween channels', 'What is scheduled this week?', 'Turn the release notes into a post'],
      compare: {
        title: 'API key or sign-in: which should I use?',
        sub: 'Both reach the same Tadween tools. Kimi Code’s documentation spells out the key entry in full, so this page leads with it.',
        head: ['Method', 'API key', 'Sign in (OAuth)'],
        rows: [
          ['Address', '{api}/mcp', '{api}/mcp-oauth-dynamic'],
          ['What goes in mcp.json', 'The address and bearerTokenEnvVar, the name of the variable that holds the key', 'The address only'],
          ['How you authorize', 'Set TADWEEN_API_KEY in the shell you start Kimi Code from', 'Run /mcp-config login tadween and approve in the browser'],
          ['How to switch it off', 'Rotate the key under Settings, API & MCP', 'Revoke Kimi Code under Settings, Approved apps'],
        ],
        note: 'Kimi Code’s documentation doesn’t say how it registers itself for OAuth, and Tadween’s sign-in address relies on dynamic client registration. If /mcp-config login doesn’t complete, use the key.',
      },
      prompts: [
        { tag: 'Release note', nets: ['linkedin-page'], title: 'Turn a release into a post', text: 'Read CHANGELOG.md and write a LinkedIn post about the newest release for our company page. Schedule it for tomorrow at 9:00.', lang: 'en' },
        { tag: 'Since the last tag', nets: ['threads'], title: 'Summarise what changed', text: 'Summarise what changed since the last tag as a Threads post and save it as a draft.', lang: 'en' },
        { tag: 'Check the week', nets: ['linkedin-page', 'facebook'], title: 'See what is scheduled', text: 'What is scheduled on our LinkedIn page and on Facebook this week?', lang: 'en' },
        { tag: 'In Arabic', nets: ['linkedin'], title: 'Write in Egyptian Arabic', text: 'اقرا CHANGELOG.md واكتب بوست لينكدإن بالعربي عن الإصدار الجديد واحفظه مسودة.', lang: 'ar' },
      ],
      versus: {
        title: 'Kimi Code, Claude Code or Cursor?',
        sub: 'Three coding agents that can post to Tadween while you work. This page is for Kimi Code, from Moonshot AI.',
        items: [
          { name: 'Kimi Code', body: 'Moonshot AI’s terminal coding agent, Kimi Code CLI. Add Tadween to ~/.kimi-code/mcp.json, with a key read from your environment or a browser sign-in.', href: 'self' },
          { name: 'Claude Code', body: 'Anthropic’s coding agent in the terminal. One claude mcp add command adds Tadween, then you sign in from /mcp.', href: 'claude-code' },
          { name: 'Cursor', body: 'An AI code editor. Add Tadween to mcp.json and ask its agent from the editor, with sign-in or an API key.', href: 'cursor' },
        ],
      },
      notes: [
        'Kimi Code needs a Kimi membership at Plus or above (the Go tier has no coding quota), or a Kimi Platform API key chosen at /login.',
        'Instead of bearerTokenEnvVar, the entry can carry "headers": { "Authorization": "Bearer <your-api-key>" }, which writes the key in the file.',
        'Editing mcp.json applies only to sessions started afterwards.',
        'A project-level .kimi-code/mcp.json is enabled only in trusted workspaces.',
      ],
      trouble: [
        'tadween isn’t listed under /mcp: mcp.json is read when a session starts, so start a new one.',
        'With a key: TADWEEN_API_KEY must be set in the shell you start Kimi Code from, and the key must not have been rotated.',
        'The browser sign-in doesn’t complete: use the key method. Kimi Code’s documentation doesn’t say how it registers itself for OAuth.',
        'Kimi Code sees no channels: connect your social accounts in Tadween first, then ask it to list your channels.',
      ],
      faq: [
        {
          title: 'How do I connect Tadween to Kimi Code?',
          content: 'Add a tadween entry to ~/.kimi-code/mcp.json with the url {api}/mcp and bearerTokenEnvVar set to TADWEEN_API_KEY. Set that variable to your Tadween API key in the shell you start Kimi Code from, start a new session, and run /mcp to check that tadween is connected.',
        },
        {
          title: 'Why does this page lead with the API key?',
          content: 'Kimi Code’s documentation gives the key entry in full. It also documents an OAuth sign-in, /mcp-config login, but not how Kimi Code registers itself with the server. Tadween’s sign-in address is expected to work; it isn’t confirmed in Moonshot AI’s docs, so the key comes first.',
        },
        {
          title: 'Can I keep the key out of mcp.json?',
          content: 'Yes. With bearerTokenEnvVar the file holds only the variable’s name, and Kimi Code reads the key from your environment. With the browser sign-in there is no key at all.',
        },
        {
          title: 'Does this work in the Kimi app?',
          content: 'These steps are for Kimi Code. The Kimi app’s Plugin Builder, in Kimi Work, can turn an MCP server into a personal plugin from a chat prompt, but Moonshot AI documents no exact steps or credential format for it.',
        },
      ],
    },
    'deepseek-harness': {
      title: 'DeepSeek Harness MCP: schedule social posts | Tadween',
      description: 'Add Tadween to DeepSeek Harness (dsh) with one overlay file and an API key, then schedule social posts from a session. A developer preview, with a key only.',
      h1: 'Schedule social posts with DeepSeek Harness',
      bullets: ['One overlay file adds Tadween as a remote MCP server', 'A developer preview: DeepSeek warns that the config may change', 'API key only: there is no sign-in for a server you add yourself'],
      blurb: 'One overlay file and an API key (developer preview)',
      methods: {
        key: {
          label: 'API key',
          how: 'An overlay file, with your key in the environment',
          steps: [
            'Create an API key in Tadween (Settings, API & MCP). Save the overlay above as tadween.cordis.yml. It inserts one MCP client entry for a remote Streamable HTTP server.',
            'Put your key in the environment and start the DSH web UI with the overlay: export TADWEEN_API_KEY=<your-api-key>, then npx @deepseek-ai/dsh web --patch "$PWD/tadween.cordis.yml".',
            'Wait for the mcp__tadween__… tools to appear, then use them in a session. To keep the server across runs, merge the insert patch into $DSH_HOME/cordis.patch.yml (every profile) or $DSH_HOME/profiles/<name>/cordis.patch.yml (one profile).',
          ],
        },
      },
      connect: {
        title: 'Add Tadween with one overlay file',
        body: 'Save this as tadween.cordis.yml, set TADWEEN_API_KEY in your shell and start the DSH web UI with --patch. The key is read from your environment, so it is never written in the file.',
      },
      demo: {
        lang: 'en',
        prompt: 'Write a LinkedIn post about our open-source release for the Mada Labs page and schedule it for Wednesday at 9:00.',
        tools: [
          { tool: 'integrationList', label: 'Found Mada Labs on LinkedIn' },
          { tool: 'integrationSchedulePostTool', label: 'Scheduled 1 post' },
        ],
        reply: 'Scheduled for Wednesday at 09:00 on the Mada Labs page.',
        posts: [{ net: 'linkedin-page', name: 'Mada Labs', text: 'Our tokenizer is now open source…', when: 'Wed 09:00' }],
      },
      ask: {
        prompt: 'What is scheduled on our LinkedIn page this week?',
        reply: 'One post: Wednesday at 09:00, about the open-source release. Want a draft for Friday too?',
        nets: ['linkedin-page'],
      },
      alsoTry: ['List my Tadween channels', 'Save it as a draft instead', 'Schedule the same post on Threads'],
      compare: {
        title: 'Where does the overlay go?',
        sub: 'DeepSeek Harness takes the same insert patch in three places. Try it for one run first, then keep it once it works.',
        head: ['Scope', 'Where the patch goes', 'How long it lasts'],
        rows: [
          ['One run', 'tadween.cordis.yml, passed with --patch when you start dsh web', 'That launch only'],
          ['Every profile', '$DSH_HOME/cordis.patch.yml', 'Across runs, for every profile'],
          ['One profile', '$DSH_HOME/profiles/<name>/cordis.patch.yml', 'Across runs, for that profile'],
        ],
        note: 'These steps use the dsh web launcher from a terminal. DeepSeek’s docs don’t confirm whether the Desktop app reads the same home-level patch file.',
      },
      prompts: [
        { tag: 'Release', nets: ['linkedin-page'], title: 'Announce a release', text: 'Write a LinkedIn post about our open-source release for the company page and schedule it for Wednesday at 9:00.', lang: 'en' },
        { tag: 'Check the week', nets: ['linkedin-page', 'threads'], title: 'See what is scheduled', text: 'What is scheduled on our LinkedIn page and on Threads this week?', lang: 'en' },
        { tag: 'Draft first', nets: ['facebook'], title: 'Save a draft to review', text: 'Save a Facebook draft about Saturday’s community meetup. Don’t schedule it yet.', lang: 'en' },
        { tag: 'In Arabic', nets: ['threads'], title: 'Write in Egyptian Arabic', text: 'اكتب بوست على ثريدز عن الإصدار الجديد واحفظه مسودة ليوم الخميس.', lang: 'ar' },
      ],
      versus: {
        title: 'DeepSeek Harness, Kimi Code or Claude Code?',
        sub: 'Three tools you run yourself that take a remote MCP server from a file or a command. This page is for DeepSeek Harness.',
        items: [
          { name: 'DeepSeek Harness', body: 'DeepSeek’s open-source agent harness (dsh), a desktop and local web app in developer preview. Add Tadween with an overlay file and an API key. It is not the DeepSeek chat app.', href: 'self' },
          { name: 'Kimi Code', body: 'Moonshot AI’s terminal coding agent. Add Tadween to ~/.kimi-code/mcp.json, with a key read from your environment or a browser sign-in.', href: 'kimi-code' },
          { name: 'Claude Code', body: 'Anthropic’s coding agent in the terminal. One claude mcp add command adds Tadween, with sign-in or an API key.', href: 'claude-code' },
        ],
      },
      notes: [
        'DeepSeek Harness is a developer preview. DeepSeek warns of compatibility-breaking changes, so this config may change.',
        'API key only. The harness offers OAuth sign-in only for servers that plugins register, or through an experimental Connectors tab that shipped profiles leave off. No browser screen authorizes a server you add yourself.',
        'DSH itself needs a DeepSeek API key, entered under Settings → Models.',
        'This is not the DeepSeek chat app (chat.deepseek.com and the mobile apps). We found no DeepSeek documentation for adding a custom MCP server to the chat app.',
      ],
      trouble: [
        'No mcp__tadween__… tools appear: check that TADWEEN_API_KEY is set in the shell you ran npx from, and that --patch has the full path to tadween.cordis.yml.',
        'The tools stop working: your key may have been rotated. Set the new key and start dsh web again.',
        'The config is rejected: DeepSeek Harness is a developer preview, so check DeepSeek’s docs, linked above, for the current format.',
        'DeepSeek Harness sees no channels: connect your social accounts in Tadween first, then ask it to list your channels.',
      ],
      faq: [
        {
          title: 'How do I connect Tadween to DeepSeek Harness?',
          content: 'Save the overlay on this page as tadween.cordis.yml: it inserts an MCP client entry with the transport streamable-http, the url {api}/mcp and an Authorization header. Set TADWEEN_API_KEY to your Tadween API key, then start the web UI with npx @deepseek-ai/dsh web --patch and the path to the file.',
        },
        {
          title: 'Can I sign in instead of using an API key?',
          content: 'No. DeepSeek’s docs say no browser surface authorizes a server you add yourself: OAuth sign-in runs only for servers that plugins register, or through an experimental Connectors tab that shipped profiles leave off. So Tadween connects with an API key.',
        },
        {
          title: 'Is DeepSeek Harness ready for daily use?',
          content: 'DeepSeek calls it a developer preview that is iterating rapidly, and warns of compatibility-breaking changes. The overlay on this page follows DeepSeek’s docs as they read on the date at the foot of the page, and may need changes later.',
        },
        {
          title: 'Does this work with the DeepSeek chat app?',
          content: 'No. This page is for DeepSeek Harness, the open-source agent harness. We found no DeepSeek documentation for adding a custom MCP server to the chat app at chat.deepseek.com or to the mobile apps.',
        },
        {
          title: 'How do I keep Tadween across runs?',
          content: 'Merge the insert patch into $DSH_HOME/cordis.patch.yml to have it in every profile, or into $DSH_HOME/profiles/<name>/cordis.patch.yml for one profile.',
        },
      ],
    },
    'claude-code': {
      title: 'Claude Code MCP: schedule LinkedIn posts | Tadween',
      description: 'Connect Tadween to Claude Code with one command, sign in or use an API key, and schedule LinkedIn posts from your terminal: changelogs, launches, release notes.',
      h1: 'Schedule LinkedIn and social posts with Claude Code',
      bullets: ['One command adds Tadween to Claude Code', 'Sign in from /mcp, or pass an API key in a header', 'Turn a changelog, a README or a release into posts without leaving the terminal'],
      blurb: 'One command in the terminal',
      methods: {
        oauth: {
          label: 'Sign in (OAuth)',
          how: 'Add the server, then sign in',
          steps: [
            'Run the command above in a terminal. Add --scope user to use Tadween in every project.',
            'Start Claude Code and type /mcp to open the MCP panel.',
            'Select tadween from the list, press Enter, and choose Authenticate. Your browser opens; sign in to Tadween and approve access.',
            'Or sign in from your shell instead of the /mcp panel: run claude mcp login tadween.',
          ],
        },
        key: {
          label: 'API key',
          how: 'Add the server with your key',
          steps: [
            'Copy your key from Tadween (Settings, API & MCP) and run this in a terminal, with the key in place of <your-api-key>:',
            'Start Claude Code and type /mcp to check that tadween is connected.',
          ],
        },
      },
      connect: {
        title: 'Add Tadween with one command',
        body: 'Run this in a terminal. Then start Claude Code, type /mcp and choose Authenticate to sign in to Tadween.',
      },
      demo: {
        lang: 'en',
        prompt: 'Read CHANGELOG.md, write a LinkedIn post about v2.4 for the Rakeeza page and schedule it for tomorrow at 9:00.',
        tools: [
          { tool: 'integrationList', label: 'Found Rakeeza on LinkedIn' },
          { tool: 'integrationSchedulePostTool', label: 'Scheduled 1 post' },
        ],
        reply: 'Scheduled for tomorrow at 09:00. It covers the three biggest changes in 2.4.',
        posts: [{ net: 'linkedin-page', name: 'Rakeeza', text: 'Rakeeza 2.4 is out: bilingual exports…', when: 'Sat 09:00' }],
      },
      ask: {
        prompt: 'Write a LinkedIn post from the last five commits and save it as a draft.',
        reply: 'Saved as a draft on your LinkedIn page. It’s on your Tadween calendar to review.',
        nets: ['linkedin-page'],
      },
      alsoTry: ['List my Tadween channels', 'What is scheduled this week?', 'Turn README.md into a launch post'],
      compare: {
        title: 'Sign in or API key: which should I use?',
        sub: 'Both reach the same Tadween tools. Sign-in leaves no key to store; a key suits scripts and CI, where no browser can open.',
        head: ['Method', 'Sign in (OAuth)', 'API key'],
        rows: [
          ['Address', '{api}/mcp-oauth-dynamic', '{api}/mcp'],
          ['What you run', 'claude mcp add, then Authenticate from /mcp, or claude mcp login tadween', 'claude mcp add with an Authorization header'],
          ['Where the secret lives', 'There is no key: you approve Claude Code in a Tadween window', 'In the header you pass on the command line'],
          ['How to switch it off', 'Revoke Claude Code under Settings, Approved apps', 'Rotate the key under Settings, API & MCP'],
        ],
        note: 'A claude -p run has no /mcp panel, so sign in first, in an interactive session or with claude mcp login tadween.',
      },
      prompts: [
        { tag: 'From commits', nets: ['linkedin'], title: 'Turn commits into a post', text: 'Write a LinkedIn post from the last five commits and save it as a draft.', lang: 'en' },
        { tag: 'Launch', nets: ['linkedin-page', 'threads'], title: 'Turn a README into a launch post', text: 'Turn README.md into a launch post for our LinkedIn page and a short one for Threads, both tomorrow at 9:00.', lang: 'en' },
        { tag: 'Check the week', nets: ['linkedin-page'], title: 'See what is scheduled', text: 'What is scheduled on our LinkedIn page this week?', lang: 'en' },
        { tag: 'In Arabic', nets: ['linkedin'], title: 'Write in Egyptian Arabic', text: 'اقرا CHANGELOG.md واكتب بوست لينكدإن بالعربي عن الإصدار الجديد.', lang: 'ar' },
      ],
      versus: {
        title: 'Claude Code, Claude or Cursor?',
        sub: 'Claude Code and Claude are both from Anthropic. This page is for Claude Code, the coding agent in your terminal.',
        items: [
          { name: 'Claude Code', body: 'Anthropic’s coding agent that runs in the terminal. One command adds Tadween, with sign-in or an API key.', href: 'self' },
          { name: 'Claude', body: 'The chat assistant on claude.ai and Claude Desktop. Add Tadween there as a custom connector and ask in the chat.', href: 'claude' },
          { name: 'Cursor', body: 'An AI code editor. Add Tadween to mcp.json and ask its agent from the editor, with sign-in or an API key.', href: 'cursor' },
        ],
      },
      notes: [
        'Claude Code needs a Pro, Max, Ultra, Team, Enterprise or Console account. The free claude.ai plan doesn’t include it.',
        'By default claude mcp add saves the server for you, in the current project. Add --scope user to use Tadween in every project.',
        'An organization’s managed MCP policy can block a server you add.',
        'Keep the key out of shared scripts and repositories. Use the sign-in method on shared machines.',
      ],
      trouble: [
        'tadween isn’t connected: type /mcp, select tadween and choose Authenticate, or run claude mcp login tadween.',
        'With a key: check that the key has no extra spaces and wasn’t rotated.',
        'Claude Code sees no channels: connect your social accounts in Tadween first, then ask it to list your channels.',
      ],
      faq: [
        {
          title: 'How do I connect Tadween to Claude Code?',
          content: 'Run claude mcp add --transport http tadween {api}/mcp-oauth-dynamic in a terminal. Start Claude Code, type /mcp, select tadween and choose Authenticate, then sign in to Tadween in your browser.',
        },
        {
          title: 'Sign in or API key: which should I use?',
          content: 'Sign in is simpler and there is no key to store. Use the API key for scripts and CI, where no browser can open; keep it in a secret, never in a URL.',
        },
        {
          title: 'Can I use it in every project?',
          content: 'Yes. Add --scope user to the claude mcp add command and Tadween is available in all your projects.',
        },
        {
          title: 'The tools don’t show up. What should I check?',
          content: 'Type /mcp in Claude Code and check that tadween is connected. If it isn’t, choose Authenticate again, or check that the key has no extra spaces and wasn’t rotated.',
        },
      ],
    },
    cursor: {
      title: 'Cursor MCP: schedule social posts from Cursor | Tadween',
      description: 'Add Tadween to Cursor’s mcp.json, sign in or read an API key from your environment, and ask Cursor’s agent to schedule social posts about what you build.',
      h1: 'Schedule social posts from Cursor',
      bullets: ['One block in Cursor’s mcp.json', 'Sign in with Tadween, or read an API key from your environment', 'Post about what you built without leaving the editor'],
      blurb: 'A few lines in mcp.json',
      methods: {
        oauth: {
          label: 'Sign in (OAuth)',
          how: 'Add the server, then log in',
          steps: [
            'Open ~/.cursor/mcp.json in your home folder (create it if it doesn’t exist) and add the block above. For one project only, use .cursor/mcp.json in that project.',
            'Save the file and restart the app.',
            'The app signs in with OAuth. Finish the sign-in to Tadween in your browser when it asks.',
            'Check the server under Customize → MCPs in the sidebar, where you can also turn it on or off.',
          ],
        },
        key: {
          label: 'API key',
          how: 'A key read from your environment',
          steps: [
            'Copy your key from Tadween (Settings, API & MCP) and set TADWEEN_API_KEY in your shell profile, so the app can read it:',
            'Add this to ~/.cursor/mcp.json. Cursor reads the key from the variable, so it is never written in the file:',
            'Save the file and restart the app, then check the server under Customize → MCPs.',
          ],
        },
      },
      connect: {
        title: 'Add Tadween to mcp.json',
        body: 'Paste this into ~/.cursor/mcp.json, save and restart the app. It asks you to sign in to Tadween in your browser.',
      },
      demo: {
        lang: 'en',
        prompt: 'Write a LinkedIn post announcing the dark mode we just finished and schedule it on my profile for Wednesday at 11:00.',
        tools: [
          { tool: 'integrationList', label: 'Found your LinkedIn profile' },
          { tool: 'integrationSchedulePostTool', label: 'Scheduled 1 post' },
        ],
        reply: 'Scheduled for Wednesday at 11:00 on your profile.',
        posts: [{ net: 'linkedin', name: 'Omar Hassan', text: 'Dark mode is live, and it follows your system…', when: 'Wed 11:00' }],
      },
      ask: {
        prompt: 'Write a LinkedIn post about the feature in this branch and save it as a draft for Wednesday.',
        reply: 'Saved as a draft for Wednesday on your LinkedIn profile. It’s on your Tadween calendar to review.',
        nets: ['linkedin'],
      },
      alsoTry: ['List my Tadween channels', 'What goes out tomorrow?', 'Post this release to Threads too'],
      compare: {
        title: 'Sign in or API key: which should I pick?',
        sub: 'Both reach the same Tadween tools. Sign-in keeps every secret out of your files; a key is read from your environment.',
        head: ['Method', 'Sign in (OAuth)', 'API key'],
        rows: [
          ['Address', '{api}/mcp-oauth-dynamic', '{api}/mcp'],
          ['What goes in mcp.json', 'The address only', 'The address and an Authorization header that reads ${env:TADWEEN_API_KEY}'],
          ['Where the secret lives', 'Nowhere in your files: you approve Cursor in a Tadween window', 'In an environment variable in your shell profile'],
          ['How to switch it off', 'Revoke Cursor under Settings, Approved apps', 'Rotate the key under Settings, API & MCP'],
        ],
        note: 'Sign-in is the simpler choice. Either one works in every project from ~/.cursor/mcp.json, or in one project from .cursor/mcp.json.',
      },
      prompts: [
        { tag: 'Ship it', nets: ['linkedin'], title: 'Announce what you built', text: 'Write a LinkedIn post about the feature in this branch and save it as a draft.', lang: 'en' },
        { tag: 'Release notes', nets: ['linkedin', 'threads'], title: 'One release, two channels', text: 'Schedule a LinkedIn post and a thread on Threads about this release for Monday at 9:00.', lang: 'en' },
        { tag: 'Check tomorrow', nets: ['facebook', 'instagram'], title: 'See what goes out', text: 'What’s going out tomorrow?', lang: 'en' },
        { tag: 'In Arabic', nets: ['facebook'], title: 'Write in Egyptian Arabic', text: 'اكتب بوست فيسبوك عن الميزة اللي في البرانش ده بالعربي.', lang: 'ar' },
      ],
      versus: {
        title: 'Cursor, Claude Code or Codex?',
        sub: 'All three are coding agents that can post to Tadween while you work. This page is for Cursor, the editor.',
        items: [
          { name: 'Cursor', body: 'An AI code editor. Add Tadween to mcp.json and ask its agent from the editor, with sign-in or an API key.', href: 'self' },
          { name: 'Claude Code', body: 'Anthropic’s agent in the terminal. One claude mcp add command adds Tadween, then you sign in from /mcp.', href: 'claude-code' },
          { name: 'Codex', body: 'OpenAI’s coding agent for the terminal and editor. It connects as a remote MCP server, with sign-in or a key.', href: 'agent' },
        ],
      },
      notes: [
        'Cursor’s own site now calls the app Grok Build. These steps are unchanged, and the file is still ~/.cursor/mcp.json.',
        'On Enterprise, an admin can limit which MCP servers run, with an allowlist.',
        'Cloud agents don’t read ~/.cursor/mcp.json. They use the servers set up in the web app and for your team.',
      ],
      trouble: [
        'The server doesn’t appear: save the file, restart the app and look under Customize → MCPs.',
        'With a key: TADWEEN_API_KEY must be set where the app starts. Restart the app after you edit your shell profile, and check that the key wasn’t rotated.',
        'Tadween is off: open Customize → MCPs in the sidebar and turn tadween on.',
      ],
      faq: [
        {
          title: 'How do I connect Tadween to Cursor?',
          content: 'Add a tadween server with the address {api}/mcp-oauth-dynamic to ~/.cursor/mcp.json, save and restart the app. Finish the sign-in to Tadween in your browser when it asks, then check the server under Customize → MCPs.',
        },
        {
          title: 'Global or per-project config?',
          content: '~/.cursor/mcp.json makes Tadween available in every project. .cursor/mcp.json in a project limits it to that project.',
        },
        {
          title: 'Can I keep the key out of mcp.json?',
          content: 'Yes. The key method above uses ${env:TADWEEN_API_KEY}, so only the variable name is in the file. With sign-in there is no key at all.',
        },
        {
          title: 'The tools don’t show up. What should I check?',
          content: 'Check that the address is exact, save the file and restart the app, then look under Customize → MCPs. With a key, TADWEEN_API_KEY must be set where the app starts, and the key must not have been rotated.',
        },
      ],
    },
  },
  status: {
    'openai-dots': {
      title: 'OpenAI dots and Tadween: what OpenAI documents today | Tadween',
      description: 'Can an OpenAI dot schedule posts through Tadween? OpenAI documents custom MCP servers for ChatGPT, not for dots. What its docs say, and what works today.',
      h1: 'OpenAI dots and Tadween',
      bullets: ['A dot uses the plugins installed on your ChatGPT account', 'OpenAI doesn’t say whether a custom MCP plugin is one of them', 'ChatGPT itself has documented steps for Tadween'],
      blurb: 'What OpenAI documents, and what it doesn’t',
      stand: {
        summary: 'OpenAI documents adding your own MCP server to ChatGPT, where it becomes a plugin. It doesn’t say whether a dot can use a plugin made that way, so this page can’t tell you that Tadween works inside a dot.',
        documented: [
          'You can add a custom MCP server in ChatGPT. It becomes a plugin, in your personal plugins or in your workspace.',
          'A dot can use supported plugins that are installed and enabled for your account.',
          'A dot’s Plugins screen uses the shared ChatGPT settings.',
        ],
        missing: [
          'Whether a custom MCP plugin, one that isn’t in OpenAI’s directory, counts as a supported plugin for a dot.',
          'Which apps a dot can use: OpenAI says the available apps may differ.',
          'Any steps for adding an MCP server to a dot itself.',
        ],
      },
      today: {
        body: 'Nothing here is a claim about dots. These are the routes that are documented today.',
        points: [
          'Use ChatGPT. Adding Tadween there as a custom MCP server is documented, and the ChatGPT page has the steps. OpenAI documents it for Business, Enterprise and Edu, on the web.',
          'Use the agent inside Tadween. It writes, schedules and lists posts, with nothing to connect.',
          'Use another AI tool whose vendor documents adding a remote MCP server, with the address below.',
        ],
      },
      methods: {},
      faq: [
        {
          title: 'Can an OpenAI dot schedule posts in Tadween?',
          content: 'OpenAI’s documentation doesn’t say. A dot can use supported plugins installed on your ChatGPT account, but no OpenAI page says whether a custom MCP plugin, which is how Tadween is added to ChatGPT, is one of them. So Tadween doesn’t list dots as a way to connect.',
        },
        {
          title: 'What works today?',
          content: 'ChatGPT. OpenAI documents adding a custom MCP server from Plugins on ChatGPT web, for Business, Enterprise and Edu, and the ChatGPT page has the steps. The agent inside Tadween needs no setup at all.',
        },
        {
          title: 'Is there a Tadween plugin in OpenAI’s directory?',
          content: 'No. Tadween isn’t listed in any AI app directory. Where a tool documents adding your own remote MCP server, you add Tadween yourself.',
        },
        {
          title: 'Does my ChatGPT plan matter?',
          content: 'OpenAI says access to dots depends on your plan, region and workspace settings. Separately, it documents adding a custom MCP server in ChatGPT for Business, Enterprise and Edu only. Neither page says a dot can use that server.',
        },
      ],
    },
    cue: {
      title: 'Cue and Tadween: what Cue documents today | Tadween',
      description: 'Cue connects only to the apps in its own catalog, and Tadween isn’t one of them. What Cue’s help center says, and how to schedule with AI in Tadween today.',
      h1: 'Cue and Tadween',
      bullets: ['Cue connects to the apps in its own catalog', 'Tadween isn’t listed there', 'Cue’s help center documents no way to add your own MCP server'],
      blurb: 'Only apps from Cue’s own catalog',
      stand: {
        summary: 'Cue connects only to the apps in its own catalog. Tadween isn’t listed there, and Cue’s help center documents no way to add your own MCP server or API key. So there is no documented way to use Tadween from Cue.',
        documented: [
          'You connect an app from Apps in Cue, or from Explore apps on Cue Desktop, and complete that app’s authorization.',
          'Cue is a personal AI agent app from Manus, and it uses the same account as Manus.',
        ],
        missing: [
          'Adding your own MCP server by its address.',
          'Saving a custom API key, or building a custom connector.',
          'Whether the custom connectors Manus documents are available inside Cue.',
        ],
      },
      today: {
        body: 'There are no Cue steps to give. These are the routes that are documented today.',
        points: [
          'Use the agent inside Tadween. It writes, schedules and lists posts, with nothing to connect.',
          'Use an AI tool whose vendor documents adding a remote MCP server, such as ChatGPT, Claude or Claude Code. Each has a page with the exact steps.',
          'From your own code, call Tadween’s public API with the key from Settings, API & MCP.',
        ],
      },
      methods: {},
      faq: [
        {
          title: 'Can Cue schedule posts in Tadween?',
          content: 'Not in a documented way. Cue’s help center covers connecting apps from its own catalog only, and Tadween isn’t in that catalog.',
        },
        {
          title: 'Can I add Tadween’s MCP server to Cue myself?',
          content: 'Cue’s help center has no article about adding your own MCP server, a custom API key or a custom connector. Without one, there are no steps to give.',
        },
        {
          title: 'Is Cue the same as Manus?',
          content: 'Cue is a personal AI agent app from Manus, and the two use the same account. Manus documents custom connectors; Cue’s help center doesn’t say they are available in Cue.',
        },
        {
          title: 'How can I schedule with AI in Tadween today?',
          content: 'Use the agent inside Tadween, or connect a tool whose vendor documents adding a remote MCP server. ChatGPT, Claude and Claude Code each have a page with the steps.',
        },
      ],
    },
  },
};
