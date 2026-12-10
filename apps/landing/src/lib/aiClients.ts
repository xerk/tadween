import type { IconName } from '@/components/icons';

// The AI clients that can connect to Tadween's MCP server, as facts that don't change with
// the language: how each one connects, the exact snippets, and the vendor's own docs that
// back every step. Steps follow the vendor's current docs (checked 2026-10-10) and the same
// snippets as Settings → API & MCP in the app; where the app's wording is older, the notes
// file lists the differences. The words for each step live in content/aiClients.en.ts and
// content/aiClients.ar.ts, in the same order.
//
// A client is listed only when its vendor documents adding your own remote MCP server
// (OAuth sign-in or a URL with a header). Tadween has no app in any vendor's directory, so
// clients that only take listed apps are left out. docs/tadween/ai-client-pages-notes.md
// has the doc checks and the clients that were skipped, with the reasons.
//
// In code, {api} is the MCP base (NEXT_PUBLIC_MCP_URL or NEXT_PUBLIC_API_URL, else a placeholder) and the key is
// always a placeholder in a header or an environment variable, never in a URL.

export type ClientKind = 'assistant' | 'coding';
export type ClientAuth = 'oauth' | 'key';

/** A snippet a step shows under its text, with the label on its window. */
export interface ClientCode {
  label: string;
  code: string;
}

export interface ClientMethod {
  auth: ClientAuth;
  /** One entry per step: the snippet that step shows, or null when it is text only. */
  steps: (ClientCode | null)[];
}

export interface AiClientFacts {
  slug: string;
  /** The product's own name, always shown as text in its own spelling. */
  name: string;
  /** The product's mark (Simple Icons, CC0 SVG, unmodified, in the brand's colour) in
      public/logos. Used to say "works with"; the footer carries the trademark notice. */
  logo: string;
  kind: ClientKind;
  /** The first method is the one the page leads with ("Connect in N steps"). */
  methods: ClientMethod[];
  /** The vendor's documentation for adding a remote MCP server. */
  docs: { label: string; url: string }[];
  related: string[];
}

const OAUTH_URL = '{api}/mcp-oauth-dynamic';
const MCP_URL = '{api}/mcp';
const KEY = '<your-api-key>';

const json = (value: object) => JSON.stringify(value, null, 2);
/** Puts the key in an environment variable, in the shell profile, for clients that read it. */
const EXPORT_KEY = { label: 'Terminal', code: `export TADWEEN_API_KEY="${KEY}"` };

/** A neutral glyph per kind of client, for places that list clients without a page. */
export const KIND_ICON: Record<ClientKind, IconName> = { assistant: 'message-circle', coding: 'terminal' };

/** The MCP tools a client sees on {api}/mcp-oauth-dynamic and {api}/mcp, as the backend names
    them (libraries/nestjs-libraries/src/chat/tools): the ones a reader needs to know, not the
    full set. Helper tools (video status and options, upload widgets) and clipping, which depends
    on the server's configuration, are left out. What each one does is in the copy (page.mcpTools). */
export const MCP_TOOLS = [
  'integrationList',
  'groupList',
  'integrationSchema',
  'triggerTool',
  'integrationSchedulePostTool',
  'postsListTool',
  'postSettingsTool',
  'uploadFromUrlTool',
  'generateImageTool',
  'generateVideoTool',
] as const;
export type McpTool = (typeof MCP_TOOLS)[number];

/** The addresses the code window lists: sign-in for every client, a key in a header for
    clients that take one. */
export const MCP_ENDPOINTS: Record<ClientAuth, string> = { oauth: OAUTH_URL, key: MCP_URL };

const CLAUDE_DOCS = [
  { label: 'Claude Help Center: custom connectors using remote MCP', url: 'https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp' },
];

export const AI_CLIENTS: AiClientFacts[] = [
  {
    slug: 'chatgpt',
    logo: '/logos/chatgpt.svg',
    name: 'ChatGPT',
    kind: 'assistant',
    methods: [{ auth: 'oauth', steps: [null, { label: 'MCP server URL', code: OAUTH_URL }, null, null] }],
    docs: [
      { label: 'OpenAI Help Center: developer mode and MCP apps', url: 'https://help.openai.com/en/articles/12584461-developer-mode-and-mcp-apps-in-chatgpt' },
      { label: 'OpenAI: connect an MCP server to ChatGPT', url: 'https://developers.openai.com/plugins/deploy/connect-chatgpt' },
    ],
    related: ['claude', 'cursor'],
  },
  {
    slug: 'claude',
    logo: '/logos/claude.svg',
    name: 'Claude',
    kind: 'assistant',
    methods: [{ auth: 'oauth', steps: [null, { label: 'Remote MCP server URL', code: OAUTH_URL }, null, null, null] }],
    docs: CLAUDE_DOCS,
    related: ['chatgpt', 'cursor'],
  },
  {
    slug: 'cursor',
    logo: '/logos/cursor.svg',
    name: 'Cursor',
    kind: 'coding',
    methods: [
      { auth: 'oauth', steps: [{ label: '~/.cursor/mcp.json', code: json({ mcpServers: { tadween: { url: OAUTH_URL } } }) }, null, null] },
      {
        auth: 'key',
        steps: [EXPORT_KEY, { label: '~/.cursor/mcp.json', code: json({ mcpServers: { tadween: { url: MCP_URL, headers: { Authorization: 'Bearer ${env:TADWEEN_API_KEY}' } } } }) }, null],
      },
    ],
    docs: [{ label: 'Cursor docs: Model Context Protocol', url: 'https://cursor.com/docs/mcp' }],
    related: ['claude', 'chatgpt'],
  },
];

/** Clients that also connect (any remote MCP client does) but have no page of their own:
    the AI agent page names them under "Also works with", and their old pages redirect there
    (lib/redirects.ts). */
export const MORE_AI_CLIENTS: { slug: string; name: string }[] = [
  { slug: 'claude-cowork', name: 'Claude Cowork' },
  { slug: 'perplexity', name: 'Perplexity' },
  { slug: 'claude-code', name: 'Claude Code' },
  { slug: 'codex', name: 'Codex' },
  { slug: 'vscode', name: 'VS Code' },
  { slug: 'grok-build', name: 'Grok Build' },
];

/** The row of marks under the home page's agent section: clients the app's Settings → API & MCP
    guide covers. `page` is the slug of the client's own page; the others link to the agent
    page's connect steps (any remote MCP client follows them). `logo` is a single-colour mark in
    public/logos (Simple Icons, CC0; GitHub Copilot is Octicons, MIT, notice in the file) drawn as
    a CSS mask, so it takes the text colour and `brand` on hover. Hermes Agent has no openly
    licensed mark, so it shows its initial. Near-black brands keep the text colour on hover. */
export const WORKS_WITH: { name: string; logo?: string; brand?: string; page?: string }[] = [
  { name: 'ChatGPT', logo: '/logos/chatgpt.svg', brand: '#10a37f', page: 'chatgpt' },
  { name: 'Claude', logo: '/logos/claude.svg', brand: '#d97757', page: 'claude' },
  { name: 'Claude Code', logo: '/logos/claude.svg', brand: '#d97757' },
  { name: 'Cursor', logo: '/logos/cursor.svg', page: 'cursor' },
  { name: 'GitHub Copilot', logo: '/logos/github-copilot.svg' },
  { name: 'Windsurf', logo: '/logos/windsurf.svg' },
  { name: 'Gemini CLI', logo: '/logos/gemini.svg', brand: '#8e75b2' },
  { name: 'n8n', logo: '/logos/n8n.svg', brand: '#ea4b71' },
  { name: 'Hermes Agent' },
];

/** The cards of the home page's power grid, in order: the name of a WORKS_WITH client, which
    gives the card its mark, brand colour and page. Their words are in content (power.cards). */
export const POWER_CLIENTS = { chatgpt: 'ChatGPT', claude: 'Claude', claudeCode: 'Claude Code', cursor: 'Cursor', n8n: 'n8n' } as const;

/** The command the power grid's Claude Code terminal runs, the same one as the agent page's
    connect steps. */
export const CLAUDE_CODE_ADD = `claude mcp add --transport http tadween "${OAUTH_URL}"`;

/** The request the power grid's API card shows: the public API's create-post route
    (apps/backend public.integrations.controller.ts) with the body of CreatePostDto, one post
    to one channel. The key is a placeholder in a header, like every snippet here. */
export const API_POST_REQUEST = {
  method: 'POST',
  path: '/public/v1/posts',
  headers: [`Authorization: Bearer ${KEY}`, 'Content-Type: application/json'],
  body: (content: string) =>
    [
      '{',
      '  "type": "schedule",',
      '  "date": "2027-01-17T09:00:00.000Z",',
      '  "shortLink": false,',
      '  "tags": [],',
      '  "posts": [{',
      '    "integration": { "id": "<channel-id>" },',
      `    "value": [{ "content": ${JSON.stringify(content)}, "image": [] }],`,
      '    "settings": { "__type": "linkedin-page" }',
      '  }]',
      '}',
    ].join('\n'),
};

export const clientBySlug = (slug: string) => AI_CLIENTS.find((c) => c.slug === slug);
