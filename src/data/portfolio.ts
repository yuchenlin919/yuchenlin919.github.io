export type Project = {
  slug: string;
  eyebrow: string;
  layer: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  company: string;
  industry: string;
  role: string;
  timeline: string;
  tools: string[];
  focus: string[];
  metrics: { value: string; label: string }[];
  summary: string;
  challenge: string;
  strategy: string[];
  execution: string[];
  results: string[];
  reflection: string;
  visual: "seo-engine" | "website-journey" | "email-automation" | "ecommerce-seo";
  sourcePdf: string;
};

export const profile = {
  name: "Yuchen",
  role: "Growth Marketer",
  headline: "Growth marketer turning search traffic into measurable business outcomes.",
  statement:
    "I combine SEO, consumer psychology, website optimization, and AI-powered workflows to help brands attract the right audience, improve conversion journeys, and build marketing systems that move closer to revenue.",
  location: "London, UK",
  contactEmail: "yuchenlin20207@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/yuchen-lin-uk/",
  cvUrl: "",
  strengths: [
    "SEO-led acquisition",
    "Conversion-focused website journeys",
    "AI-assisted marketing workflows",
    "Lifecycle and CRM thinking"
  ],
  focusAreas: [
    {
      title: "Search-led growth",
      description:
        "I use keyword research, search intent, content clusters, and performance data to build organic acquisition systems that compound over time."
    },
    {
      title: "Conversion journeys",
      description:
        "I connect traffic to clearer website paths, product education, proof points, and CTAs that match the visitor's stage of awareness."
    },
    {
      title: "AI-native execution",
      description:
        "I use AI as a workflow advantage for research, segmentation, landing page production, content repurposing, and faster iteration."
    }
  ]
};

export const growthSystem = [
  {
    title: "Search Intent",
    description: "Find what high-intent audiences are already trying to solve."
  },
  {
    title: "SEO Content Engine",
    description: "Turn search behavior into content clusters and acquisition paths."
  },
  {
    title: "Website Journey",
    description: "Move visitors from education to product understanding and proof."
  },
  {
    title: "CRM Nurture",
    description: "Repurpose content into segmented lifecycle touchpoints."
  },
  {
    title: "Measurement & Iteration",
    description: "Use analytics to spot friction, prioritize fixes, and improve the system."
  }
];

export const aiWorkflowLayer = [
  "AI research",
  "Prompt systems",
  "AI-assisted coding",
  "Content repurposing",
  "Automation",
  "Faster testing"
];

export const capabilityGroups = [
  {
    title: "Search-led Growth",
    capabilities: ["Keyword research", "Topic clusters", "SERP analysis", "Content strategy", "Internal linking"],
    tools: ["Ahrefs", "Google Search Console", "GA4", "WordPress", "Shopify"]
  },
  {
    title: "Website Journey & CRO",
    capabilities: ["Landing pages", "Information architecture", "CTA logic", "Case study hubs", "UX review"],
    tools: ["GA4", "Hotjar", "Miro", "Elementor", "VS Code", "Codex"]
  },
  {
    title: "Lifecycle & CRM",
    capabilities: ["Segmentation", "Email repurposing", "CRM nurture", "Campaign performance review"],
    tools: ["HubSpot", "n8n", "Google Sheets", "Google Docs", "Gemini API"]
  },
  {
    title: "AI-powered Execution",
    capabilities: ["Research acceleration", "Prompt systems", "Landing page build", "Content repurposing", "Workflow automation"],
    tools: ["ChatGPT", "Claude", "Gemini", "Codex", "n8n"]
  }
];

export const projects: Project[] = [
  {
    slug: "odicci-seo-content-engine",
    eyebrow: "B2B SaaS SEO",
    layer: "Acquisition layer",
    title: "Building Odicci's First SEO Content Engine from Scratch",
    shortTitle: "Odicci SEO Content Engine",
    subtitle:
      "How I planned, wrote, and published 63 SEO articles to grow organic visibility, build topical authority, and support a stronger search-led acquisition journey for a B2B SaaS gamification platform.",
    company: "Odicci",
    industry: "B2B SaaS, gamification marketing platform",
    role: "Growth Marketing Manager",
    timeline: "October 2025 to April 2026",
    tools: ["Ahrefs", "Google Search Console", "GA4", "ChatGPT", "Claude", "Gemini", "WordPress"],
    focus: ["SEO strategy", "Topic clusters", "Commercial keyword research", "AI-assisted content workflow"],
    metrics: [
      { value: "63", label: "SEO articles published" },
      { value: "+56.6%", label: "organic search sessions YoY" },
      { value: "+474%", label: "blog clicks YoY" },
      { value: "39.3 -> 11.8", label: "blog average position improvement" }
    ],
    summary:
      "I built Odicci's first structured SEO blog program from zero, owning the strategy, keyword research, writing, publishing, and performance tracking. The work turned the blog into a stronger acquisition layer for a B2B SaaS brand in a competitive gamification category.",
    challenge:
      "Odicci had a strong product, customer stories, and a category worth educating, but it did not have a mature SEO content system or enough topical authority to compete immediately for broad, high-volume terms.",
    strategy: [
      "Built the program around topic clusters instead of isolated keywords, with seasonal campaigns, Shopify ecommerce, gamification marketing, customer engagement, and loyalty as the core themes.",
      "Prioritized low-competition, commercially relevant keywords to create early ranking momentum for a domain with limited authority.",
      "Filtered topics by ICP fit, product relevance, funnel stage, and whether the article could support a meaningful next step in the website journey."
    ],
    execution: [
      "Used Ahrefs, SERP analysis, and competitor research to identify realistic content opportunities and gaps.",
      "Used AI tools to accelerate research, outlines, and structure while keeping final judgment, tone, and strategic fit under manual control.",
      "Published and optimized articles in WordPress with SEO metadata, internal links, and performance tracking through GSC, GA4, and Ahrefs."
    ],
    results: [
      "Published 63 SEO articles across commercially relevant clusters.",
      "Increased organic search sessions by 56.6% YoY.",
      "Increased blog impressions by 688% YoY and blog clicks by 474% YoY.",
      "Improved blog average position from 39.3 to 11.8, moving the blog close to first-page visibility."
    ],
    reflection:
      "This project taught me that SEO is not just content production. It is a system that connects search intent, buyer pain points, product positioning, website journeys, and business outcomes.",
    visual: "seo-engine",
    sourcePdf: "/source-pdfs/project-01.pdf"
  },
  {
    slug: "odicci-website-journey-rebuild",
    eyebrow: "Website Growth and CRO",
    layer: "Website journey layer",
    title: "From Traffic to Demo Intent: Rebuilding Odicci's Website Journey",
    shortTitle: "Odicci Website Journey",
    subtitle:
      "How I redesigned Odicci's website architecture, product pages, and CTA journey to turn growing SEO traffic into deeper product exploration and stronger demo intent.",
    company: "Odicci",
    industry: "B2B SaaS, gamification marketing platform",
    role: "Growth Marketing Manager",
    timeline: "January 2026 to May 2026",
    tools: ["GA4", "Hotjar", "Miro", "Canva Whiteboard", "Claude Code", "Codex", "VS Code", "WordPress", "Elementor", "GTM"],
    focus: ["Information architecture", "Website journey", "CRO", "AI-assisted front-end execution"],
    metrics: [
      { value: "1.67 -> 2.81", label: "views per active user" },
      { value: "+68.3%", label: "deeper page exploration" },
      { value: "2x", label: "valid Book a Demo submissions YoY" },
      { value: "20+", label: "new product, industry, and proof pages" }
    ],
    summary:
      "After the SEO program started bringing more visitors into Odicci, I rebuilt the website journey so traffic had clearer paths into product education, proof, and demo intent.",
    challenge:
      "The old website was outdated, lacked clear product and use case pages, and did not guide users effectively from discovery to exploration or demo conversion.",
    strategy: [
      "Mapped the site around a full-funnel journey: awareness and education, product exploration and consideration, then proof and demo intent.",
      "Used competitor analysis, GA4 path analysis, and Hotjar signals to identify missing pages, weak CTAs, and fragmented user paths.",
      "Created a clearer information architecture covering platform education, game mechanics, industry pages, customer stories, pricing, and demo routes."
    ],
    execution: [
      "Planned wireframes and page structures in Miro and Canva Whiteboard before building sections.",
      "Wrote conversion-focused page copy and used AI coding tools to create HTML, CSS, and JavaScript sections.",
      "Implemented pages in WordPress and Elementor, then supported tracking through GTM and GA4."
    ],
    results: [
      "Increased views per active user from 1.67 to 2.81, a 68.3% lift in deeper exploration.",
      "Supported 2x YoY growth in valid Book a Demo submissions from January to April 2026.",
      "Launched 15 live game mechanism pages and 5 industry pages.",
      "Created a clearer path from SEO traffic to product education, customer proof, and demo intent."
    ],
    reflection:
      "This project showed me that acquisition only matters when the website can help users understand, compare, trust, and take the next step.",
    visual: "website-journey",
    sourcePdf: "/source-pdfs/project-02.pdf"
  },
  {
    slug: "odicci-email-repurposing-system",
    eyebrow: "Lifecycle Automation",
    layer: "Lifecycle and CRM layer",
    title: "Building an Automated Email Repurposing System for Lifecycle Marketing",
    shortTitle: "Odicci Email Automation",
    subtitle:
      "How I used HubSpot CRM, n8n, and AI-assisted workflows to turn SEO content and customer stories into segmented B2B email campaigns.",
    company: "Odicci",
    industry: "B2B SaaS, gamification marketing platform",
    role: "Growth Marketing Manager",
    timeline: "Mid-March 2026 to May 2026, ongoing",
    tools: ["HubSpot", "n8n", "Google Sheets", "Google Docs", "Google Drive", "Gemini API", "AI agents"],
    focus: ["Lifecycle marketing", "CRM segmentation", "Content repurposing", "AI workflow design"],
    metrics: [
      { value: "20-40%", label: "typical open rate range" },
      { value: "3-10%", label: "typical CTR range" },
      { value: "51.16%", label: "best open rate" },
      { value: "27.27%", label: "best CTR" }
    ],
    summary:
      "I built a repeatable workflow that transformed Odicci's SEO content library into segmented HubSpot email campaigns, helping lifecycle marketing become more scalable without removing human review.",
    challenge:
      "Odicci had valuable SEO content and CRM contacts, but needed a more efficient way to match relevant content with the right buyer groups and produce campaign-ready email assets.",
    strategy: [
      "Used HubSpot CRM data and Gemini-assisted job title classification to group contacts into commercially meaningful segments.",
      "Designed segment-based personalization for marketing, ecommerce, CRM and loyalty, Shopify, and future industry-specific audiences.",
      "Built the workflow around content relevance, buyer pain point, CTA fit, and manual quality control."
    ],
    execution: [
      "Built an n8n workflow that pulled source content, generated a campaign brief, created subject lines and preview text, and produced HubSpot-ready HTML email drafts.",
      "Created AI prompts for audience selection, campaign strategy, message angle, email creative, and banner asset direction.",
      "Reviewed final outputs manually, uploaded assets into HubSpot, checked links and formatting, scheduled campaigns, and reviewed performance."
    ],
    results: [
      "Created a repeatable weekly workflow for repurposing blog articles and customer stories into segmented email campaigns.",
      "Achieved typical open rates between 20% and 40%, with CTR ranging from 3% to 10% depending on topic fit.",
      "The best-performing campaign reached a 51.16% open rate and 27.27% CTR.",
      "Email touchpoints appeared in at least three tracked demo journeys before conversion, suggesting support for multi-touch nurture."
    ],
    reflection:
      "This project helped me connect content, CRM, automation, and lifecycle marketing into one system. AI improved speed and consistency, but the strategy and final review stayed human.",
    visual: "email-automation",
    sourcePdf: "/source-pdfs/project-03.pdf"
  },
  {
    slug: "vinito-shopify-seo-foundation",
    eyebrow: "Ecommerce SEO",
    layer: "Ecommerce SEO proof",
    title: "Building the SEO Foundation for a New Shopify Canned Wine Brand",
    shortTitle: "Vinito Shopify SEO",
    subtitle:
      "How I helped Vinito build organic visibility from scratch through wine education content, Shopify ecommerce SEO, and migration support during its rebrand from Brixton Wine Club.",
    company: "Vinito",
    industry: "Ecommerce, Shopify, canned wine, wine subscription",
    role: "Marketing SEO Intern",
    timeline: "April 2025 to October 2025",
    tools: ["Ahrefs", "Shopify", "Google Sheets", "Excel", "Cloudflare", "Squarespace"],
    focus: ["Ecommerce SEO", "Consumer education", "Shopify publishing", "Migration redirects"],
    metrics: [
      { value: "53", label: "SEO blog articles published" },
      { value: "30+", label: "Shopify product pages optimized" },
      { value: "1,361", label: "ranking keywords within one year" },
      { value: "7,243", label: "estimated monthly organic visits" }
    ],
    summary:
      "During Vinito's rebrand from Brixton Wine Club, I helped create the SEO foundation for a new Shopify ecommerce site by building educational content, optimizing product pages, and supporting migration redirects.",
    challenge:
      "Canned wine had limited direct search demand, so the brand needed to educate consumers before expecting them to search for product-led canned wine terms.",
    strategy: [
      "Built demand through beginner-friendly wine education topics with stronger search volume and clearer learning intent.",
      "Connected informational articles to product discovery paths for canned wine, tasting kits, gifting, subscriptions, and product collections.",
      "Balanced broader wine education with ecommerce SEO opportunities across product pages, brand-led pages, and migration planning."
    ],
    execution: [
      "Planned, wrote, formatted, and published 53 SEO blog articles in Shopify across wine tips, canned wine, and food and wine categories.",
      "Optimized metadata, short descriptions, and image alt text for more than 30 Shopify product pages.",
      "Built a Squarespace to Shopify redirect mapping file and manually checked old URLs against the most relevant new Shopify destinations."
    ],
    results: [
      "Helped build visibility from near zero to 1,361 ranking keywords within one year, according to Ahrefs estimates.",
      "Contributed to growth to 7,243 estimated monthly organic visits within one year, according to Ahrefs estimates.",
      "Created an educational content library that later became the site's strongest organic landing-page foundation.",
      "Supported the rebrand and migration with redirect mapping to reduce broken journeys."
    ],
    reflection:
      "This project taught me how to adapt SEO strategy to a consumer ecommerce context, where category education and product discovery need to work together.",
    visual: "ecommerce-seo",
    sourcePdf: "/source-pdfs/project-04.pdf"
  }
];

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#capabilities", label: "Skills" },
  { href: "/#projects", label: "Projects" }
];
