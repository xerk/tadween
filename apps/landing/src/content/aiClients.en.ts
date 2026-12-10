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
    'claude-duet': {
      title: 'Claude Duet and Tadween: what Anthropic documents today | Tadween',
      description: 'Can Claude Duet schedule posts through Tadween? Anthropic says Duet carries over your Claude connectors, but not whether a custom one is among them.',
      h1: 'Claude Duet and Tadween',
      bullets: ['Claude Duet runs on your Claude account, with the connectors you set up there', 'Anthropic doesn’t say whether a custom connector is one of them', 'Claude itself has documented steps for Tadween'],
      blurb: 'What Anthropic documents, and what it doesn’t',
      stand: {
        summary:
          'Anthropic says Claude Duet runs on your Claude account, so the connectors you set up in Claude are there from your first message. It also says some connectors work with limits in Duet or aren’t available yet, and its custom connector article names Claude, Cowork and Claude Desktop, not Duet. So this page can’t tell you that Tadween works inside Claude Duet.',
        documented: [
          'Claude Duet runs on your Claude account, so the memory, skills and connectors you set up in Claude carry over.',
          'You can add Tadween to Claude as a custom connector. Anthropic documents that for Claude, Cowork and Claude Desktop.',
          'Claude Duet is available on Pro, Max, Ultra and Team plans in supported countries. It isn’t on the Free plan, or where the paid plan is billed in the UK, Switzerland or the EEA.',
          'On a Team plan, an owner turns Claude Duet on under Organization settings → Products → Claude Duet.',
        ],
        missing: [
          'Whether a custom connector, one that isn’t in Anthropic’s directory, is available in Claude Duet.',
          'Which connectors are limited or missing in Duet. Anthropic says some are, and names Slack as one with limited features.',
          'Any steps for adding an MCP server to Claude Duet itself.',
        ],
      },
      today: {
        body: 'Nothing here is a claim about Claude Duet. These are the routes that are documented today.',
        points: [
          'Use Claude. Adding Tadween there as a custom connector is documented, and the Claude page has the steps. Anthropic doesn’t say whether Claude Duet can then use it.',
          'Use the agent inside Tadween. It writes, schedules and lists posts, with nothing to connect.',
          'Use another AI tool whose vendor documents adding a remote MCP server, with the address below.',
        ],
      },
      methods: {},
      faq: [
        {
          title: 'Can Claude Duet schedule posts in Tadween?',
          content: 'Anthropic’s documentation doesn’t say. Claude Duet carries over the connectors on your Claude account, but no Duet page mentions custom connectors, which is how Tadween is added to Claude. So Tadween doesn’t list Claude Duet as a way to connect.',
        },
        {
          title: 'If I add Tadween to Claude, will Claude Duet see it?',
          content: 'It isn’t stated. Anthropic says the connectors you set up in Claude are there in Duet, and also that some connectors work with limits in Duet or aren’t available yet. Its custom connector article lists Claude, Cowork and Claude Desktop, not Duet.',
        },
        {
          title: 'Which Claude plans have Claude Duet?',
          content:
            'Anthropic lists Pro, Max, Ultra and Team, in supported countries. It isn’t available on Free, or where the paid plan is billed in the UK, Switzerland or the EEA, and Enterprise can request a private beta. On Team plans an owner has to turn it on; Anthropic says it turns on by default on December 17, 2026 unless the owner keeps it disabled. Duet uses the same plan usage limits as the rest of Claude, including for its background checks.',
        },
        {
          title: 'What works today?',
          content: 'Claude. Anthropic documents adding Tadween as a custom connector, and the Claude page has the steps. The agent inside Tadween needs no setup at all.',
        },
      ],
    },
    nanoclaw: {
      title: 'NanoClaw and Tadween: what NanoClaw documents today | Tadween',
      description: 'NanoClaw documents adding a remote MCP server by URL, but not a sign-in or the header a key is sent in. What its docs say, and what works with Tadween today.',
      h1: 'NanoClaw and Tadween',
      bullets: ['NanoClaw documents adding a remote MCP server to an agent group by URL', 'It documents no sign-in for that server, and no exact way to send a key', 'So there are no complete steps for Tadween yet'],
      blurb: 'The URL is documented, the credential isn’t',
      stand: {
        summary:
          'NanoClaw’s docs show how to add a remote Streamable HTTP MCP server to an agent group by its URL. They document no OAuth sign-in for a server you add, and they say a credential belongs in the credential gateway’s vault without saying which header it is sent in. Tadween’s MCP server needs a sign-in or a key, so the steps can’t be written without guessing.',
        documented: [
          'You add a remote Streamable HTTP MCP server to an agent group with ncl groups config add-mcp-server and --url, then restart the group.',
          'A remote server accepts --headers, a JSON object, for non-secret headers. NanoClaw says to keep real credentials in the vault.',
          'The credential gateway (OneCLI Agent Vault by default, or Iron Proxy) holds a secret with a name and a host pattern, and injects it into requests to that host.',
          'A remote MCP URL must be HTTPS. URLs with embedded credentials or secret-looking query parameters are rejected.',
        ],
        missing: [
          'An OAuth sign-in for an MCP server you add yourself.',
          'Which header a secret in the vault is sent in for a host of your own, such as Tadween’s.',
          'A remote MCP server with a key injected from the vault, shown from start to finish.',
        ],
      },
      today: {
        body: 'There are no complete NanoClaw steps to give. These are the routes that are documented today.',
        points: [
          'Use the agent inside Tadween. It writes, schedules and lists posts, with nothing to connect.',
          'Use an AI tool whose vendor documents adding a remote MCP server, such as Claude Code, ChatGPT or Claude. Each has a page with the exact steps.',
          'If you try NanoClaw anyway, keep your Tadween key in the gateway’s vault. NanoClaw says values given with --env are written to the agent’s container.json, which the agent can read.',
        ],
      },
      methods: {},
      faq: [
        {
          title: 'Can NanoClaw schedule posts in Tadween?',
          content: 'Not with documented steps. NanoClaw documents adding a remote MCP server by URL, but not a sign-in for it or the header its vault sends a key in, and Tadween’s server needs one of the two. So Tadween doesn’t list NanoClaw as a way to connect.',
        },
        {
          title: 'What does NanoClaw document for a remote MCP server?',
          content:
            'A command: ncl groups config add-mcp-server --id <group-id> --name tadween --url {api}/mcp, then ncl groups restart --id <group-id>. That adds the server by its address. It doesn’t send your Tadween key, and NanoClaw’s docs don’t show how the vault would.',
        },
        {
          title: 'Can I put my Tadween key in --headers?',
          content: 'NanoClaw says --headers is for non-secret headers and that real credentials belong in the vault. It also warns that values given with --env end up in the agent’s container.json, which the agent can read. So neither is a documented place for a key.',
        },
        {
          title: 'Is NanoClaw a hosted service?',
          content: 'No. NanoClaw is open source and self-hosted: you run it and its credential gateway yourself, and each agent runs in its own container.',
        },
        {
          title: 'How can I schedule with AI in Tadween today?',
          content: 'Use the agent inside Tadween, or connect a tool whose vendor documents adding a remote MCP server. Claude Code, ChatGPT and Claude each have a page with the steps.',
        },
      ],
    },
    muse: {
      title: 'Muse and Tadween: what Meta documents today | Tadween',
      description: 'Meta documents custom connectors that Muse builds in chat, but never mentions MCP, a server address or a sign-in. What its help pages say, and what works today.',
      h1: 'Muse and Tadween',
      bullets: ['Muse can build a custom connector when you ask it in chat', 'Meta’s help page never mentions MCP or a server address', 'Tadween isn’t listed in Muse’s Connectors'],
      blurb: 'Custom connectors in chat, no MCP steps',
      stand: {
        summary:
          'Meta documents one way to reach a service that isn’t in Muse’s Connector list: ask Muse to create a custom connector in conversation. Its help page never mentions MCP, a server URL, OAuth sign-in or a header format, so there are no exact steps for adding Tadween.',
        documented: [
          'When a service isn’t in the Connector list, you can ask Muse to create a custom connector.',
          'Muse can write its own custom connectors for services that have their own APIs or CLIs.',
          'Building one can involve retrieving API information from the service, and Muse keeps the credentials in its Secure Credentials Store.',
          'Connectors approved on the Muse Connector Platform are discoverable in Settings → Connectors.',
        ],
        missing: [
          'Any mention of MCP, or of adding a server by its URL. There is no settings form for one.',
          'A sign-in to a server you add, or the header a key is sent in.',
          'Steps that can be repeated: a custom connector is built in conversation, and Meta says it doesn’t review custom connectors.',
        ],
      },
      today: {
        body: 'There are no Muse steps to give. These are the routes that are documented today.',
        points: [
          'Use the agent inside Tadween. It writes, schedules and lists posts, with nothing to connect.',
          'Use an AI tool whose vendor documents adding a remote MCP server, such as ChatGPT, Claude or Claude Code. Each has a page with the exact steps.',
          'From your own code, call Tadween’s public API with the key from Settings, API & MCP.',
        ],
      },
      methods: {},
      faq: [
        {
          title: 'Can Muse schedule posts in Tadween?',
          content: 'Not in a documented way. Meta’s help page covers custom connectors that Muse builds in chat, and never mentions MCP, a server address or a sign-in. So Tadween doesn’t list Muse as a way to connect.',
        },
        {
          title: 'Can I ask Muse to build a custom connector for Tadween?',
          content: 'Meta says Muse can write a custom connector for a service that has its own API, and that it keeps the credentials in its Secure Credentials Store. It gives no steps that can be repeated here, and it says it doesn’t review custom connectors. So there are no Muse steps on this page.',
        },
        {
          title: 'Is Tadween in Muse’s Connectors list?',
          content: 'No. Meta says connectors approved on the Muse Connector Platform are discoverable in Settings → Connectors, and Tadween has no such listing.',
        },
        {
          title: 'How can I schedule with AI in Tadween today?',
          content: 'Use the agent inside Tadween, or connect a tool whose vendor documents adding a remote MCP server. ChatGPT, Claude and Claude Code each have a page with the steps.',
        },
      ],
    },
    manus: {
      title: 'Manus and Tadween: what Manus documents today | Tadween',
      description: 'Manus documents adding an MCP server by URL, but not where a key or sign-in goes. Its Custom API route to Tadween’s public API, in four steps.',
      h1: 'Manus and Tadween',
      bullets: ['Manus documents adding an MCP server by URL, with no field for a credential', 'It also documents saving an API key as a Custom API', 'The steps here use that route, to Tadween’s public API'],
      blurb: 'MCP steps unclear, a Custom API route is documented',
      stand: {
        summary:
          'Manus documents adding your own MCP server by URL, but the form it shows has only a server name and a server URL, and its developer page mentions authentication without saying where it goes. So the MCP route to Tadween can’t be written without guessing. Manus does document a Custom API, a saved key with a note, and this page gives those steps for Tadween’s public API. Manus doesn’t say how it sends the key, so treat them as unverified.',
        documented: [
          'Adding an MCP server by URL: open Connectors, choose Create, then Add MCP by URL, and enter a name and server URL.',
          'A custom MCP server may require an API key, a Bearer token or other credentials.',
          'Saving an API key as a Custom API: a secret name and value, and an optional note about how Manus should use the API.',
        ],
        missing: [
          'Where a key or a sign-in goes when you add an MCP server by URL. The form shows no authentication, header or transport field.',
          'A single menu path. Another Manus page gives Settings → Integrations → Custom MCP Servers → Add Server.',
          'The JSON that “Import MCP by JSON” expects. Manus names the option without describing it.',
          'How a Custom API secret is sent to the API.',
        ],
      },
      today: {
        body: 'The MCP route isn’t documented well enough to write down. The Custom API route is, so the steps below call Tadween’s public API instead of its MCP server.',
        points: [
          'Save your Tadween key in Manus as a Custom API, with the steps below. Manus doesn’t document how it sends the secret, so the note tells it to use the Authorization header. Treat this route as unverified until you have tested it.',
          'Manus says some connectors depend on your account, plan or region.',
          'Use the agent inside Tadween. It writes, schedules and lists posts, with nothing to connect.',
          'Use an AI tool whose vendor documents adding a remote MCP server, such as ChatGPT, Claude or Claude Code. Each has a page with the exact steps.',
        ],
      },
      methods: {
        api: {
          label: 'Public API',
          how: 'A Custom API with your key',
          steps: [
            'In Tadween, open Settings, API & MCP and copy your API key.',
            'In Manus, open Connectors, choose Create, then Custom API.',
            'Give it a name, add a secret name and value for the key, and add a note about how Manus should use the API:',
            'Once it’s added, name Tadween in a task, for example: “Using Tadween, list my channels.”',
          ],
        },
      },
      faq: [
        {
          title: 'Can Manus schedule posts in Tadween?',
          content: 'Manus documents a route to Tadween’s public API: save your key as a Custom API, with a note on how to use it. Manus doesn’t document how the key is sent, so that route is unverified until you test it. Its MCP route isn’t documented exactly, so Tadween doesn’t list Manus as an MCP connection.',
        },
        {
          title: 'Why not add Tadween’s MCP server by URL?',
          content: 'Manus’s Add MCP by URL form shows only a server name and a server URL. Tadween’s MCP server needs a sign-in or a key, and Manus doesn’t document where either goes, so the steps would be a guess.',
        },
        {
          title: 'Does the key need a “Bearer” prefix?',
          content: 'No. Tadween’s public API, at {publicApi}/public/v1, takes the key as it is in the Authorization header. The note in the steps says so, because Manus doesn’t document how it sends a Custom API secret.',
        },
        {
          title: 'Is Tadween in Manus’s connector list?',
          content: 'No. Tadween isn’t listed in any AI app directory. In Manus you add it yourself, as a Custom API.',
        },
      ],
    },
    n8n: {
      title: 'n8n and Tadween: what n8n documents today | Tadween',
      description: 'n8n’s MCP Client Tool docs still name only an SSE endpoint, so there are no exact MCP steps. Its HTTP Request node reaches Tadween’s public API in five steps.',
      h1: 'n8n and Tadween',
      bullets: ['n8n’s MCP Client Tool docs name only an “SSE Endpoint”', 'Its HTTP Request node is documented, with header auth', 'The steps here use that node with Tadween’s public API'],
      blurb: 'MCP steps unclear, the HTTP Request route is documented',
      stand: {
        summary:
          'n8n documents an MCP Client Tool for its AI Agent node, with Bearer, header and OAuth2 authentication. But its docs list only an “SSE Endpoint” parameter and name no streamable HTTP option, so exact MCP steps would mean guessing labels. The HTTP Request node is documented in full, and this page gives its steps for Tadween’s public API.',
        documented: [
          'The MCP Client Tool node supports Bearer, generic header, multiple headers and OAuth2 authentication.',
          'With OAuth2, n8n Cloud registers itself by Dynamic Client Registration (DCR).',
          'The HTTP Request node queries any app or service that has a REST API.',
          'A header auth credential takes the header’s name and its value.',
        ],
        missing: [
          'A streamable HTTP option for the MCP Client Tool. Its docs list only an “SSE Endpoint”.',
          'The choices under Server Transport on the MCP Client node. The docs name the setting, not its options.',
          'Field labels that match the current node, which exact MCP steps would need.',
        ],
      },
      today: {
        body: 'The MCP route isn’t documented well enough to write down. The HTTP Request node is, so the steps below call Tadween’s public API instead of its MCP server.',
        points: [
          'Call Tadween’s public API from an HTTP Request node, with the steps below. The key goes in the Authorization header as it is, with no “Bearer” prefix.',
          'If you try the MCP Client Tool anyway, first check that your node shows a Server Transport set to HTTP Streamable. n8n’s docs still describe an “SSE Endpoint” field.',
          'Use the agent inside Tadween. It writes, schedules and lists posts, with nothing to connect.',
          'Use an AI tool whose vendor documents adding a remote MCP server, such as Claude Code or ChatGPT. Each has a page with the exact steps.',
        ],
      },
      methods: {
        api: {
          label: 'Public API',
          how: 'An HTTP Request node with your key',
          steps: [
            'In Tadween, open Settings, API & MCP and copy your API key.',
            'In n8n, add an HTTP Request node.',
            'Set Method to GET and URL to the Tadween endpoint that lists your channels:',
            'Set Authentication to Generic Credential Type, choose Header auth, and create the credential with this header Name and Value:',
            'Run the node. It returns your connected channels. Call the other /public/v1 endpoints (posts, media) the same way.',
          ],
        },
      },
      faq: [
        {
          title: 'Can n8n schedule posts in Tadween?',
          content: 'Yes, through Tadween’s public API. An HTTP Request node with your key in a header auth credential calls {publicApi}/public/v1, and the same credential works for the posts and media endpoints. This is the public API, not the MCP server.',
        },
        {
          title: 'Can I use n8n’s MCP Client Tool with Tadween?',
          content: 'There are no exact steps to give. n8n’s docs for that node list only an “SSE Endpoint” and name no streamable HTTP option. If you try it, first check that your node shows a Server Transport set to HTTP Streamable.',
        },
        {
          title: 'Does the key need a “Bearer” prefix?',
          content: 'No. Tadween’s public API takes the key as it is in the Authorization header, so the credential’s Name is Authorization and its Value is the key alone.',
        },
        {
          title: 'Where do I get the key?',
          content: 'In Tadween, under Settings, API & MCP. If you rotate it there, the old key stops working right away, so update the credential in n8n.',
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
