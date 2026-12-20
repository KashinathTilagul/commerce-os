export const CONTACT_EMAIL = 'kashinathtilagul@gmail.com'
export const GITHUB_URL = 'https://github.com/KashinathTilagul/commerce-os'
export const PRODUCT_SUMMARY =
  'A desktop where orders, inventory, finance, campaigns and an AI workforce share one organisation. Consequential actions wait for a person.'

export const modules = [
  ['Command Center', 'A founder view of company health, work in progress, and decisions waiting on you.'],
  ['Workforce', 'Agents organised by role and reporting line. Assign work and inspect progress.'],
  ['Sales & Orders', 'Omnichannel orders in the same desktop as the rest of the company.'],
  ['Inventory & Ops', 'Stock and supply work next to the orders that consume it.'],
  ['Finance', 'P&L and cash in a window, not a separate login.'],
  ['Campaigns', 'Marketing work with an owner, a timeline, and an approval step.'],
  ['Product Launches', 'Research through publish, with a person signing off each stage.'],
  ['Content Studio', 'Draft, review, approve, and schedule content with the evidence attached.'],
  ['Customers', 'Buyer records in the same organisation as orders and campaigns.'],
  ['Brand Intelligence', 'Brand checks beside the work that needs them.'],
  ['Memory Explorer', 'Entities, events, and relationships retained from work across the organisation.'],
  ['Integrations', 'Organisation-owned connections. A connection is not permission to act.'],
]

export const steps = [
  ['01', 'Create the workspace', 'Sign up, name the organisation, and finish onboarding. That organisation is the boundary for settings, credentials, memory, and work.'],
  ['02', 'Open the desktop', 'Modules open as windows: command, sales, inventory, finance, campaigns, launches, and the workforce.'],
  ['03', 'Connect your own accounts', 'Shopify, WooCommerce, Razorpay, n8n, and other adapters stay on the organisation that configured them. Nothing is inherited from another workspace.'],
  ['04', 'Draft, then approve', 'Agents can prepare work. Publishing, payments, messages, and other external changes wait for a named approver and a provider receipt.'],
]

export const integrations = ['Shopify', 'WooCommerce', 'Razorpay', 'Stripe', 'n8n', 'Gmail', 'Slack', 'Google Calendar', 'Meta', 'LinkedIn', 'Composio', 'Supabase']

export const tiers = [
  {
    name: 'Private beta',
    price: 'Start free',
    body: 'A workspace for one organisation. The signup form is the real account flow.',
    points: ['Organisation and onboarding', 'Desktop modules in the product', 'Organisation-owned credentials', 'Approval queue for sensitive actions'],
    action: 'signup',
    cta: 'Start free',
  },
  {
    name: 'Team',
    price: 'Indicative',
    body: 'For a team running agents against live tools. Not billed in the app today.',
    points: ['Everything in private beta', 'More people in the organisation', 'Workflows and scheduled jobs', 'Scoped with you before any invoice'],
    action: 'demo',
    cta: 'Book a demo',
  },
  {
    name: 'Enterprise',
    price: 'Indicative',
    body: 'For multi-organisation control, SSO, and a tighter operating agreement. Not billed in the app today.',
    points: ['Organisation isolation', 'SSO and role boundaries where configured', 'Audit trail of actions and receipts', 'A conversation, not a checkout'],
    action: 'demo',
    cta: 'Book a demo',
  },
]

export const faqs = [
  ['What is Commerce OS?', 'A web desktop for a commerce company. People, AI teammates, orders, inventory, finance, campaigns, and connected apps share one organisation.'],
  ['Does signing up need a database?', 'Yes. Creating an account writes the organisation to PostgreSQL. The marketing pages do not. If signup fails, the production database is still being connected.'],
  ['Can an agent publish or spend on its own?', 'Not by default. External and sensitive actions can be held for a named approver. Missing credentials, media, or evidence keeps the operation blocked.'],
  ['Which tools can I connect?', 'The product includes adapters and toolkit entries for commerce, mail, chat, ads, and automation, including Shopify, WooCommerce, Razorpay, n8n, and Composio. A listed service is connected only after your organisation configures it.'],
  ['Is the source public?', 'Yes. Commerce OS is open source under the MIT License at https://github.com/KashinathTilagul/commerce-os and can be self-hosted via Docker Compose.'],
  ['Are the prices live?', 'No. The tiers describe packaging. The app does not charge a card. Private beta signup is the only self-serve path.'],
]
