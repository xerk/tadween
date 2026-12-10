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
    openclaw: {
      title: 'OpenClaw MCP: schedule social posts from your agent | Tadween',
      description: 'Add Tadween to your self-hosted OpenClaw Gateway as a Streamable HTTP MCP server, sign in or use an API key, and message your agent to schedule social posts.',
      h1: 'Schedule social posts with OpenClaw',
      bullets: ['One command saves Tadween on your OpenClaw Gateway', 'Sign in with openclaw mcp login, or send an API key in a header', 'Message your agent from the chat app you already use, and it schedules the post'],
      blurb: 'One command on your own Gateway',
      methods: {
        oauth: {
          label: 'Sign in (OAuth)',
          how: 'Save the server, then sign in',
          steps: [
            'On the machine that runs your OpenClaw Gateway, run the command above. It saves Tadween as a Streamable HTTP server that signs in with OAuth.',
            'With the Gateway running, run openclaw mcp login tadween. OpenClaw prints a sign-in link; open it, sign in to Tadween and approve access until the page says You’re connected.',
            'Run openclaw mcp doctor tadween --probe to check that the server connects and lists its tools.',
            'Send your agent a new message. No Gateway restart is needed after sign-in.',
          ],
        },
        key: {
          label: 'API key',
          how: 'Save the server with your key',
          steps: [
            'Copy your key from Tadween (Settings, API & MCP) and run this on the Gateway host, with the key in place of <your-api-key>. It saves Tadween as a Streamable HTTP server with an Authorization header:',
            'Check that the server connects and lists its tools:',
          ],
        },
      },
      connect: {
        title: 'Save Tadween on your Gateway',
        body: 'Run this on the machine that runs your OpenClaw Gateway. Then run openclaw mcp login tadween and open the sign-in link it prints.',
      },
      demo: {
        lang: 'en',
        prompt: 'Write this week’s roundup for the Nile Studio LinkedIn page from my notes and schedule it for Sunday at 9:00.',
        tools: [
          { tool: 'integrationList', label: 'Found Nile Studio on LinkedIn' },
          { tool: 'integrationSchedulePostTool', label: 'Scheduled 1 post' },
        ],
        reply: 'Scheduled for Sunday at 09:00. It covers the three things you noted this week.',
        posts: [{ net: 'linkedin-page', name: 'Nile Studio', text: 'This week at Nile Studio: three new…', when: 'Sun 09:00' }],
      },
      ask: {
        prompt: 'What is scheduled on our channels this week? Send me the list.',
        reply: 'Four posts this week: two on LinkedIn, one on Facebook and one on Threads. Thursday has nothing yet.',
        nets: ['linkedin-page', 'facebook', 'threads'],
      },
      alsoTry: ['List my Tadween channels', 'Draft Friday’s roundup and save it as a draft', 'What goes out tomorrow?'],
      compare: {
        title: 'Sign in or API key: which should I use?',
        sub: 'Both reach the same Tadween tools. Sign-in leaves no key in your OpenClaw config; a key needs no browser at all.',
        head: ['Method', 'Sign in (OAuth)', 'API key'],
        rows: [
          ['Address', '{api}/mcp-oauth-dynamic', '{api}/mcp'],
          ['What you run', 'openclaw mcp set with "auth":"oauth", then openclaw mcp login tadween', 'openclaw mcp set with an Authorization header'],
          ['Where the secret lives', 'There is no key: you approve OpenClaw in a Tadween window', 'In the header of the saved entry, or in an environment variable the Gateway reads'],
          ['How to switch it off', 'Revoke OpenClaw under Settings, Approved apps', 'Rotate the key under Settings, API & MCP'],
        ],
        note: 'Keep the two methods apart: OpenClaw ignores a static Authorization header while auth is "oauth".',
      },
      prompts: [
        { tag: 'Weekly digest', nets: ['linkedin-page'], title: 'A roundup every week', text: 'Every Friday, turn my notes from the week into a LinkedIn roundup for our page and schedule it for Sunday at 9:00.', lang: 'en' },
        { tag: 'When it happens', nets: ['facebook', 'instagram'], title: 'Post when something happens', text: 'When I send you a photo from the shop, write a caption and save it as a draft for Facebook and Instagram.', lang: 'en' },
        { tag: 'Check the week', nets: ['linkedin-page', 'threads'], title: 'See what is scheduled', text: 'What is scheduled on our channels this week? Tell me which days are empty.', lang: 'en' },
        { tag: 'In Arabic', nets: ['facebook'], title: 'Write in Egyptian Arabic', text: 'كل يوم خميس اكتب بوست فيسبوك بملخص الأسبوع واحفظه مسودة أراجعها.', lang: 'ar' },
      ],
      versus: {
        title: 'OpenClaw, Hermes Agent or Rakazo?',
        sub: 'All three are open-source agents you can run on your own machine or server. This page is for OpenClaw.',
        items: [
          { name: 'OpenClaw', body: 'A self-hosted, always-on assistant that runs as a Gateway on your machine or server and talks to you through chat apps. One command saves Tadween.', href: 'self' },
          { name: 'Hermes Agent', body: 'Nous Research’s self-hosted agent, run from the terminal, a desktop app or a messaging gateway. One hermes mcp add command adds Tadween.', href: 'hermes-agent' },
          { name: 'Rakazo', body: 'An always-on bot platform, hosted or self-hosted. Add Tadween from Connect apps as a remote MCP server, with no terminal.', href: 'rakazo' },
        ],
      },
      notes: [
        'OpenClaw is self-hosted: you run the Gateway yourself, and these commands run on the Gateway host.',
        'Keep "transport":"streamable-http" in the entry. When a URL entry has no transport, OpenClaw uses SSE.',
        'An administrator can sign in from the Control UI instead of openclaw mcp login: Settings → MCP, then Sign in on the tadween server.',
        'MCP tools are exposed in the coding and messaging tool profiles, not in the minimal profile.',
      ],
      trouble: [
        'The server doesn’t connect: run openclaw mcp doctor tadween --probe, and check that the entry says "transport":"streamable-http".',
        'The key seems ignored: a static Authorization header is ignored while auth is "oauth". Save the key entry without auth.',
        'The agent has no Tadween tools: check that it uses the coding or messaging tool profile, not minimal.',
        'OpenClaw sees no channels: connect your social accounts in Tadween first, then ask it to list your channels.',
      ],
      faq: [
        {
          title: 'How do I connect Tadween to OpenClaw?',
          content:
            'On the Gateway host, run openclaw mcp set tadween with the address {api}/mcp-oauth-dynamic, "transport":"streamable-http" and "auth":"oauth", as shown on this page. Then run openclaw mcp login tadween, open the link it prints and sign in to Tadween.',
        },
        {
          title: 'Do I have to restart the Gateway?',
          content: 'No. OpenClaw’s docs say no Gateway restart is needed after sign-in. Send your agent a new message and it can use Tadween.',
        },
        {
          title: 'Can I keep the API key out of the config?',
          content: 'Yes. Set the header value to "Bearer ${TADWEEN_API_KEY}" and set TADWEEN_API_KEY for the Gateway process. openclaw mcp doctor warns about literal keys in headers.',
        },
        {
          title: 'Can each person on my Gateway sign in with their own Tadween account?',
          content: 'OpenClaw documents per-person accounts (oauth.identity "per-requester"). They need gateway.publicOrigin set to the Gateway’s public HTTPS address, and signing in from Settings → MCP needs an administrator connection.'
        },
      ],
    },
    'hermes-agent': {
      title: 'Hermes Agent MCP: schedule social posts | Tadween',
      description: 'Add Tadween to Hermes Agent with one hermes mcp add command, sign in with OAuth or paste an API key, pick the tools it may see, and ask it to schedule social posts.',
      h1: 'Schedule social posts with Hermes Agent',
      bullets: ['One hermes mcp add command on the machine that runs Hermes', 'Sign in in your browser, or paste an API key as a bearer token', 'Pick which Tadween tools the agent can see'],
      blurb: 'One command, then pick the tools',
      methods: {
        oauth: {
          label: 'Sign in (OAuth)',
          how: 'Add the server and sign in',
          steps: [
            'On the machine that runs Hermes, run the command above. It adds Tadween with browser OAuth, and Hermes runs the sign-in before it lists the tools.',
            'Approve access in the browser window that opens. If the browser is on another device, open the printed authorize URL there and paste the address the browser ends on back at the prompt.',
            'Pick which Tadween tools the agent can see from the checklist. Hermes saves the server to ~/.hermes/config.yaml.',
            'Start a new session, or run /reload mcp in a running session, to load the server.',
          ],
        },
        key: {
          label: 'API key',
          how: 'Add the server, then paste your key',
          steps: [
            'Copy your key from Tadween (Settings, API & MCP), then add the server without OAuth:',
            'When Hermes asks whether the server needs authentication, answer yes and paste your Tadween API key as the bearer token. Hermes stores it in ~/.hermes/.env as MCP_<NAME>_API_KEY and keeps only a ${VAR} reference in config.yaml.',
            'Start a new session, or run /reload mcp, to load the server.',
          ],
        },
      },
      connect: {
        title: 'Add Tadween with one command',
        body: 'Run this on the machine that runs Hermes. Your browser opens; sign in to Tadween and approve access, then pick the tools Hermes may see.',
      },
      demo: {
        lang: 'en',
        prompt: 'Summarize what we published on the Rakeeza page this week and schedule a recap post for Friday at 17:00.',
        tools: [
          { tool: 'postsListTool', label: 'Read 5 posts from this week' },
          { tool: 'integrationSchedulePostTool', label: 'Scheduled 1 post' },
        ],
        reply: 'Scheduled for Friday at 17:00. The recap links the five posts from this week.',
        posts: [{ net: 'linkedin-page', name: 'Rakeeza', text: 'This week at Rakeeza: five updates…', when: 'Fri 17:00' }],
      },
      ask: {
        prompt: 'Draft a Threads post about today’s release and save it as a draft.',
        reply: 'Saved as a draft on Threads. It’s on your Tadween calendar to review.',
        nets: ['threads'],
      },
      alsoTry: ['List my Tadween channels', 'What is scheduled this week?', 'Write Friday’s recap and save it as a draft'],
      compare: {
        title: 'Sign in or API key: which should I use?',
        sub: 'Both reach the same Tadween tools. Sign-in leaves no key to store; a key suits a server where no browser can reach Hermes.',
        head: ['Method', 'Sign in (OAuth)', 'API key'],
        rows: [
          ['Address', '{api}/mcp-oauth-dynamic', '{api}/mcp'],
          ['What you run', 'hermes mcp add with --auth oauth, then approve in the browser', 'hermes mcp add, then paste the key when Hermes asks'],
          ['Where the secret lives', 'There is no key: you approve Hermes in a Tadween window', 'In ~/.hermes/.env; config.yaml keeps only a ${VAR} reference'],
          ['How to switch it off', 'Revoke Hermes under Settings, Approved apps', 'Rotate the key under Settings, API & MCP'],
        ],
        note: 'The sign-in listens on a local port on the machine that runs Hermes, so the browser that approves must reach that machine, or you paste the final address back at the prompt.',
      },
      prompts: [
        { tag: 'Weekly recap', nets: ['linkedin-page'], title: 'Recap the week', text: 'Read what we published this week and schedule a recap for our LinkedIn page on Friday at 17:00.', lang: 'en' },
        { tag: 'Release', nets: ['threads', 'linkedin'], title: 'Announce a release', text: 'Version 2.4 is out. Write a short post for Threads and LinkedIn and save both as drafts.', lang: 'en' },
        { tag: 'Check the week', nets: ['linkedin-page'], title: 'See what is scheduled', text: 'What is scheduled on our LinkedIn page this week?', lang: 'en' },
        { tag: 'In Arabic', nets: ['linkedin'], title: 'Write in Egyptian Arabic', text: 'اكتب بوست لينكدإن بملخص اللي نشرناه الأسبوع ده واحفظه مسودة.', lang: 'ar' },
      ],
      versus: {
        title: 'Hermes Agent, OpenClaw or Paperclip?',
        sub: 'All three are open source and run on your own machine or server. This page is for Hermes Agent.',
        items: [
          { name: 'Hermes Agent', body: 'Nous Research’s self-improving agent, run from the terminal, the Hermes Desktop app or a messaging gateway. One command adds Tadween.', href: 'self' },
          { name: 'OpenClaw', body: 'An always-on assistant that runs as a Gateway and talks to you through chat apps. One openclaw mcp set command saves Tadween.', href: 'openclaw' },
          { name: 'Paperclip', body: 'A control plane for a team of agents, which can run on Hermes. There, add Tadween on the Plugins page, not in Hermes’ own config.', href: 'paperclip' },
        ],
      },
      notes: [
        'Hermes is self-hosted: it runs on your machine or server, and these commands run there.',
        'The OAuth callback listens on a local loopback port (27890 to 27894 on a first sign-in). On a remote host, use hermes mcp login over SSH port-forwarding, or the paste-back prompt.',
        'For a headless messaging gateway, add the entry and then run hermes mcp login tadween from a terminal; the in-session auto-reload waits only 30 seconds.',
        'Keep the key out of shared scripts and repositories. Hermes stores it in ~/.hermes/.env, not in config.yaml.',
      ],
      trouble: [
        'The sign-in never finishes: the approving browser must reach the machine that runs Hermes. Open the printed authorize URL and paste the address the browser ends on back at the prompt.',
        'The tools don’t show up: start a new session, or run /reload mcp in the running one.',
        'With a key: check that the key has no extra spaces and wasn’t rotated.',
        'Hermes sees no channels: connect your social accounts in Tadween first, then ask it to list your channels.',
      ],
      faq: [
        {
          title: 'How do I connect Tadween to Hermes Agent?',
          content: 'Run hermes mcp add tadween --url {api}/mcp-oauth-dynamic --auth oauth on the machine that runs Hermes. Approve access in the browser, pick the tools from the checklist, then start a new session or run /reload mcp.',
        },
        {
          title: 'Hermes runs on a server with no browser. How do I sign in?',
          content: 'Open the authorize URL Hermes prints on another device and paste the address the browser ends on back at the prompt, or run hermes mcp login over SSH port-forwarding. With an API key there is no browser step at all.',
        },
        {
          title: 'Can I write the server into config.yaml by hand?',
          content:
            'Yes. Under mcp_servers in ~/.hermes/config.yaml, add tadween with the url {api}/mcp and a headers entry Authorization: "Bearer ${TADWEEN_API_KEY}", then put TADWEEN_API_KEY=<your-api-key> in ~/.hermes/.env.',
        },
        {
          title: 'Can I limit which Tadween tools Hermes sees?',
          content: 'Yes. When you add the server, Hermes shows a checklist of Tadween’s tools and you pick the ones the agent can see.',
        },
      ],
    },
    paperclip: {
      title: 'Paperclip MCP: let your agent team schedule posts | Tadween',
      description: 'Add Tadween to Paperclip from the Plugins page as an MCP server URL, sign in or use an API key, and choose which agents may schedule your social posts.',
      h1: 'Schedule social posts with Paperclip',
      bullets: ['Add Tadween from Plugins as an MCP server URL', 'Sign in with Tadween, or send an API key as an Authorization header', 'Choose which agents can use it, and set each action to Allowed, Ask first or Off'],
      blurb: 'An MCP server URL on the Plugins page',
      methods: {
        oauth: {
          label: 'Sign in (OAuth)',
          how: 'A connector on the Plugins page',
          steps: [
            'In Paperclip, open Plugins in the sidebar, then select Add > MCP server URL.',
            'Paste the address above, select Continue, and then select Check link. Leave sign-in on the default, Let Paperclip check (“Paperclip asks the server how to sign in.”).',
            'Tadween advertises OAuth, so Paperclip registers a client and takes you to Tadween’s sign-in. Sign in and approve access.',
            'On the connection’s Permissions tab, choose which agents can use it and set each action to Allowed, Ask first or Off.',
          ],
        },
        key: {
          label: 'API key',
          how: 'The same connector, with your key',
          steps: [
            'Copy your key from Tadween (Settings, API & MCP). In Paperclip, open Plugins in the sidebar, then select Add > MCP server URL.',
            'Paste this address and select Continue:',
            'Select Change beside the sign-in line, choose Key or token (“Paperclip sends your key as an Authorization header.”), enter your key, and select Done:',
            'Select Check link, then set agent access and action permissions on the connection’s Permissions tab.',
          ],
        },
      },
      connect: {
        title: 'Add Tadween from Plugins',
        body: 'In Paperclip, open Plugins, select Add > MCP server URL and paste this address. Paperclip asks Tadween how to sign in, then takes you to Tadween to approve.',
      },
      demo: {
        lang: 'en',
        prompt: 'Write a LinkedIn post for the Rakeeza page about the tasks we closed this week and schedule it for Monday at 10:00.',
        tools: [
          { tool: 'integrationList', label: 'Found Rakeeza on LinkedIn' },
          { tool: 'integrationSchedulePostTool', label: 'Scheduled 1 post' },
        ],
        reply: 'Scheduled for Monday at 10:00. It covers the four tasks closed this week.',
        posts: [{ net: 'linkedin-page', name: 'Rakeeza', text: 'What the Rakeeza team shipped this week…', when: 'Mon 10:00' }],
      },
      ask: {
        prompt: 'Draft next week’s three posts for our Facebook page and save them as drafts for me to approve.',
        reply: 'Three drafts are saved on your Facebook page. They’re on your Tadween calendar to review.',
        nets: ['facebook'],
      },
      alsoTry: ['List our Tadween channels', 'What is scheduled this week?', 'Save it as a draft, don’t publish'],
      compare: {
        title: 'Sign in or API key: which should I use?',
        sub: 'Both reach the same Tadween tools, and both are added from the Plugins page. Sign-in leaves no key to store in Paperclip.',
        head: ['Method', 'Sign in (OAuth)', 'API key'],
        rows: [
          ['Address', '{api}/mcp-oauth-dynamic', '{api}/mcp'],
          ['What you choose', 'Let Paperclip check, the default', 'Change, then Key or token'],
          ['Where the secret lives', 'There is no key: you approve Paperclip in a Tadween window', 'In the connection, sent as an Authorization header'],
          ['How to switch it off', 'Revoke Paperclip under Settings, Approved apps', 'Rotate the key under Settings, API & MCP'],
        ],
        note: 'Either way, the Permissions tab decides which agents can use Tadween and which actions run without asking.',
      },
      prompts: [
        { tag: 'Weekly digest', nets: ['linkedin-page'], title: 'What the team shipped', text: 'Write a LinkedIn post for our page about the tasks closed last week and schedule it for Monday at 10:00.', lang: 'en' },
        { tag: 'Launch', nets: ['linkedin-page', 'threads'], title: 'Announce a finished task', text: 'The launch task is done. Write an announcement for our LinkedIn page and Threads and save both as drafts.', lang: 'en' },
        { tag: 'Check the week', nets: ['facebook', 'instagram'], title: 'See what is scheduled', text: 'What is scheduled on Facebook and Instagram this week? List it by day.', lang: 'en' },
        { tag: 'In Arabic', nets: ['facebook'], title: 'Write in Egyptian Arabic', text: 'اكتب 3 بوستات لصفحتنا على فيسبوك للأسبوع الجاي واحفظهم مسودات أوافق عليهم.', lang: 'ar' },
      ],
      versus: {
        title: 'Paperclip, Claude Code or Hermes Agent?',
        sub: 'Paperclip runs a team of agents; Claude Code and Hermes Agent are runtimes those agents can run on. This page is for Paperclip.',
        items: [
          { name: 'Paperclip', body: 'An open-source, self-hosted control plane for a team of AI agents, with an org chart, a task board and budgets. Add Tadween on the Plugins page.', href: 'self' },
          { name: 'Claude Code', body: 'Anthropic’s coding agent in the terminal. Used by itself, one claude mcp add command adds Tadween.', href: 'claude-code' },
          { name: 'Hermes Agent', body: 'Nous Research’s self-hosted agent. Used by itself, one hermes mcp add command adds Tadween.', href: 'hermes-agent' },
        ],
      },
      notes: [
        'Paperclip is self-hosted: it runs locally or on a server you control.',
        'Add Tadween on the Plugins page. A server added to a runtime’s own config (claude mcp add, ~/.hermes/config.yaml) doesn’t reach agents on Paperclip Runner.',
        'Paperclip labels Tadween Unverified server, because it isn’t in Paperclip’s reviewed catalog. The label is about review, not about whether it works.',
        'Active actions start as Allowed, including writes. Paperclip recommends turning writes Off and allowing them deliberately.',
      ],
      trouble: [
        'An agent can’t use Tadween: open the connection’s Permissions tab and check that the agent has access and the action isn’t Off.',
        'Paperclip reads the sign-in wrong with a key: use the Custom headers option, with Authorization: Bearer and your key.',
        'You added Tadween with claude mcp add or in ~/.hermes/config.yaml: agents on Paperclip Runner don’t see it. Add it on the Plugins page.',
        'Paperclip sees no channels: connect your social accounts in Tadween first, then ask an agent to list your channels.',
      ],
      faq: [
        {
          title: 'How do I connect Tadween to Paperclip?',
          content: 'Open Plugins in the sidebar, select Add > MCP server URL, paste {api}/mcp-oauth-dynamic, select Continue and then Check link. Paperclip takes you to Tadween to sign in; then set who can use it on the Permissions tab.',
        },
        {
          title: 'Why does Paperclip say Unverified server?',
          content: 'Tadween isn’t in Paperclip’s reviewed catalog, so Paperclip labels it Unverified server. The label is about review, not about whether the connection works.',
        },
        {
          title: 'Can I stop an agent from publishing by itself?',
          content: 'Yes. On the connection’s Permissions tab, set each action to Allowed, Ask first or Off. Active actions start as Allowed, including writes, and Paperclip recommends turning writes Off and allowing them deliberately.',
        },
        {
          title: 'Do I type “Bearer” before the key?',
          content: 'Paperclip’s docs don’t say whether Key or token adds it. Tadween accepts the key with or without “Bearer”, so enter the key alone.',
        },
      ],
    },
    rakazo: {
      title: 'Rakazo MCP: schedule social posts from your bot | Tadween',
      description: 'Add Tadween to Rakazo from Connect apps as a remote MCP server, connect with OAuth or a Bearer token, choose Use in this bot, and ask your bot to schedule posts.',
      h1: 'Schedule social posts with Rakazo',
      bullets: ['Add Tadween from Connect apps as a remote MCP server', 'Connect with OAuth, or paste an API key as a Bearer token', 'Choose Use in this bot, then ask in the chat'],
      blurb: 'A remote MCP server from Connect apps',
      methods: {
        oauth: {
          label: 'Sign in (OAuth)',
          how: 'A remote MCP server in Integrations',
          steps: [
            'On web or desktop, choose Connect apps at the bottom of the sidebar to open Integrations.',
            'Choose +, then MCP server, and add Tadween’s remote MCP server at the HTTPS address above.',
            'Choose Connect OAuth for the server (it’s listed under Manage MCP servers), then sign in to Tadween and approve access. Rakazo registers itself with Tadween on the first Connect OAuth, so no client ID is needed.',
            'To give it to the bot you’re chatting with, open the server in Integrations and choose Use in this bot. If a bot asks first, choose Approve.',
          ],
        },
        key: {
          label: 'API key (Bearer token)',
          how: 'The same server, with a Bearer token',
          steps: [
            'Copy your key from Tadween (Settings, API & MCP).',
            'In Rakazo, choose Connect apps at the bottom of the sidebar to open Integrations.',
            'Choose +, then MCP server, and enter this HTTPS address:',
            'Choose Bearer token as the authentication method, paste your key, then choose Verify and add:',
            'Open the server in Integrations and choose Use in this bot.',
          ],
        },
      },
      connect: {
        title: 'Add Tadween from Connect apps',
        body: 'In Rakazo, choose Connect apps, then + and MCP server, and add this address. Then choose Connect OAuth and sign in to Tadween.',
      },
      demo: {
        lang: 'en',
        prompt: 'Write this week’s roundup for Nile Studio on Facebook and Instagram and schedule both for Friday at 18:00.',
        tools: [
          { tool: 'integrationList', label: 'Found Nile Studio on Facebook and Instagram' },
          { tool: 'integrationSchedulePostTool', label: 'Scheduled 2 posts' },
        ],
        reply: 'Both are scheduled for Friday at 18:00, one for Facebook and a shorter one for Instagram.',
        posts: [
          { net: 'facebook', name: 'Nile Studio', text: 'This week at Nile Studio: the new…', when: 'Fri 18:00' },
          { net: 'instagram', name: 'Nile Studio', text: 'A week at the studio, in four photos…', when: 'Fri 18:00' },
        ],
      },
      ask: {
        prompt: 'What goes out on our channels tomorrow?',
        reply: 'Two posts tomorrow: Facebook at 10:00 and Instagram at 18:00. Both are on your Tadween calendar.',
        nets: ['facebook', 'instagram'],
      },
      alsoTry: ['List my Tadween channels', 'What is scheduled this week?', 'Draft Sunday’s post and save it as a draft'],
      compare: {
        title: 'OAuth or Bearer token: which should I use?',
        sub: 'Both reach the same Tadween tools. Rakazo’s docs give the Bearer token steps in full; the OAuth steps have one choice the docs don’t name.',
        head: ['Method', 'Sign in (OAuth)', 'API key (Bearer token)'],
        rows: [
          ['Address', '{api}/mcp-oauth-dynamic', '{api}/mcp'],
          ['What you choose', 'Add the server, then Connect OAuth', 'Bearer token, then Verify and add'],
          ['Where the secret lives', 'There is no key: you approve Rakazo in a Tadween window', 'In the server you saved in Rakazo'],
          ['How to switch it off', 'Revoke Rakazo under Settings, Approved apps', 'Rotate the key under Settings, API & MCP'],
        ],
        note: 'Rakazo’s Connect apps page lists No auth, Bearer token and API key header for a new server, and doesn’t say which to pick before Connect OAuth. If that step is unclear in your version, use the Bearer token method.',
      },
      prompts: [
        { tag: 'Weekly roundup', nets: ['facebook', 'instagram'], title: 'A roundup every Friday', text: 'Every Friday at 16:00, write a roundup of our week for Facebook and Instagram and schedule both for 18:00.', lang: 'en' },
        { tag: 'Morning check', nets: ['linkedin-page', 'threads'], title: 'Tell me what goes out today', text: 'Every morning, tell me what is scheduled on our channels today and which have nothing.', lang: 'en' },
        { tag: 'When it happens', nets: ['linkedin'], title: 'Post when something happens', text: 'When I send you a customer review, turn it into a LinkedIn post and save it as a draft.', lang: 'en' },
        { tag: 'In Arabic', nets: ['instagram'], title: 'Write in Egyptian Arabic', text: 'كل خميس اكتب بوست إنستغرام عن عروض الويك إند وجدوله الساعة 8 بالليل.', lang: 'ar' },
      ],
      versus: {
        title: 'Rakazo, OpenClaw or Hermes Agent?',
        sub: 'All three are open-source agents you can run yourself; Rakazo also comes hosted. This page is for Rakazo.',
        items: [
          { name: 'Rakazo', body: 'An always-on bot platform from Inbox Zero Inc., hosted at app.rakazo.com or self-hosted. Each bot has its own memory, routines and computer. Add Tadween from Connect apps.', href: 'self' },
          { name: 'OpenClaw', body: 'A self-hosted assistant that runs as a Gateway and talks to you through chat apps. One command in a terminal saves Tadween.', href: 'openclaw' },
          { name: 'Hermes Agent', body: 'Nous Research’s self-hosted agent, run from the terminal, a desktop app or a messaging gateway. One command adds Tadween.', href: 'hermes-agent' },
        ],
      },
      notes: [
        'The OAuth steps have a gap in Rakazo’s docs: they don’t say which authentication method to pick before Connect OAuth. The Bearer token method is documented end to end.',
        'Hosted Rakazo is a paid plan with a 7-day free trial; self-hosting is free.',
        'A custom MCP server must be at a public HTTPS address, which Tadween’s is. Custom servers work on any Rakazo server, including self-hosted ones without an app catalog.',
        'A tool call stops after six minutes with no answer or progress from the server.',
      ],
      trouble: [
        'You can’t find Connect OAuth: the server is listed under Manage MCP servers. If the OAuth route is unclear in your version, use the Bearer token method.',
        'The bot doesn’t use Tadween: open the server in Integrations and choose Use in this bot. If the bot asks first, choose Approve.',
        'With a Bearer token: check that the key has no extra spaces and wasn’t rotated.',
        'Rakazo sees no channels: connect your social accounts in Tadween first, then ask the bot to list your channels.',
      ],
      faq: [
        {
          title: 'How do I connect Tadween to Rakazo?',
          content:
            'On web or desktop, choose Connect apps, then + and MCP server, and add {api}/mcp-oauth-dynamic. Choose Connect OAuth, sign in to Tadween, then choose Use in this bot. With an API key, use {api}/mcp and choose Bearer token instead.',
        },
        {
          title: 'OAuth or Bearer token: which should I use?',
          content: 'OAuth leaves no key to store, and Rakazo registers itself with Tadween on the first Connect OAuth. The Bearer token steps are the ones Rakazo’s docs give in full, so use them if the OAuth route is unclear in your version.',
        },
        {
          title: 'Does it work on a self-hosted Rakazo?',
          content: 'Yes. Custom MCP servers work on any Rakazo server, including self-hosted ones without an app catalog. Tadween is at a public HTTPS address, so MCP_ALLOW_PRIVATE_ENDPOINT, the setting that allows private addresses, isn’t needed.',
        },
        {
          title: 'Do I need a paid Rakazo plan?',
          content: 'Hosted Rakazo is a paid plan with a 7-day free trial, and self-hosting is free. On the Tadween side the MCP connection comes with every plan.',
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
