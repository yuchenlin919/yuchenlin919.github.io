# AGENTS.md

## Project Mission

Build a personal portfolio for a growth marketer with strong experience in SEO-led acquisition, conversion-focused websites, lifecycle marketing, ecommerce SEO, analytics, and AI-assisted marketing workflows.

This portfolio should feel like a polished editorial digital product, not a generic resume website, a template portfolio, or a SaaS landing page.

The primary objective is to help hiring managers quickly understand:

- What kind of marketer this person is
- What business problems they can solve
- What proof they have
- How they think strategically
- Why they are worth interviewing

## Strategic Positioning

Position the portfolio around this core narrative:

A growth marketer who uses SEO, consumer psychology, website optimisation, lifecycle marketing, analytics, and AI-powered workflows to turn traffic into measurable business outcomes.

The portfolio should not present SEO, CRO, AI, email, analytics, and website building as separate skills.

Instead, connect them into one growth system:

1. Use SEO and search intent to attract relevant audiences
2. Use website journeys and CRO thinking to move visitors closer to action
3. Use lifecycle marketing and CRM to nurture potential buyers
4. Use analytics to identify friction and opportunities
5. Use AI workflows to research, build, test, and execute faster

The visitor should remember the candidate as:

A growth-minded marketer with strong SEO expertise, a conversion-first mindset, and practical AI workflow skills.

## Target Audience

The main audience is hiring managers, recruiters, and marketing leaders hiring for:

- Growth Marketing
- SEO and Content Marketing
- Digital Marketing
- Lifecycle Marketing
- Marketing Executive
- Ecommerce Marketing
- Startup or lean-team marketing roles

Assume most visitors will scan quickly before deciding whether to explore deeper.

The homepage must make the candidate’s value clear within the first 10 seconds.

## HR-First UX Principles

Design for fast understanding first, visual personality second.

Every major section should answer one of these questions:

- Who is this person?
- What do they specialise in?
- What business outcomes have they supported?
- What projects prove this?
- What tools and workflows can they use?
- Why should I speak to them?

Avoid hiding important proof behind excessive animation, vague labels, or overly abstract visuals.

The portfolio should feel impressive, but not confusing.

## Visual Style

Use this style direction:

Strategic editorial, typographic, refined, interaction-led, credible, and employable.

The design may borrow inspiration from creative developer portfolios, but it must remain appropriate for a marketing portfolio.

Use:

- Large editorial typography
- Strong spacing
- Clean grid systems
- Sharp hierarchy
- Light neutral backgrounds
- Near-black text
- Restrained accent colours
- Subtle borders
- Clear project cards
- Metric-led proof blocks
- Scroll-supported storytelling
- Purposeful visuals and diagrams

Avoid:

- Generic resume templates
- Generic SaaS landing page design
- Overused AI gradients
- Excessive glassmorphism
- Heavy purple-blue styling
- Too many nested cards
- Decorative blobs without meaning
- Overly playful animation
- Visual effects that reduce readability
- Long text walls
- Generic marketing buzzwords

Cards should usually use 8px border radius or less unless the design system is intentionally changed.

## Colour System

Use a restrained two-colour foundation:

- Primary colour: `#FAF8F3`
  - Warm neutral page background
  - Main canvas for homepage and project pages
  - Should keep the portfolio calm, editorial, and readable

- Secondary colour: `#B86B3F`
  - Terracotta emphasis colour
  - Use for small marks, selected states, dividers, tags, hover treatments, and proof highlights
  - Avoid using it as tiny body text on the primary background unless the contrast is checked

Keep near-black text as the main reading colour.

Use a darker secondary treatment where accessibility requires stronger contrast, especially for buttons, links, and small uppercase labels.

Avoid adding extra accent colours unless they serve a clear information-design purpose.

## Interaction and Motion

Use motion to support storytelling, not to show off.

Allowed:

- Subtle scroll reveals
- Hover states
- Smooth section transitions
- Project card reveal effects
- Light typographic movement
- Simple progress or journey animations
- Minimal cursor or micro-interactions if performance remains strong

Avoid:

- Heavy WebGL unless explicitly requested
- Scroll hijacking
- Animation that delays access to content
- Motion that makes text hard to read
- Interactions that hide key information
- Effects that do not respect `prefers-reduced-motion`

Always support `prefers-reduced-motion`.

## Content Source of Truth

Original source documents live in `source-pdfs/`.

Browser-accessible PDF copies live in `public/source-pdfs/`.

Use these files as canonical inputs:

- `source-pdfs/positioning.pdf`
- `source-pdfs/project-01.pdf`
- `source-pdfs/project-02.pdf`
- `source-pdfs/project-03.pdf`
- `source-pdfs/project-04.pdf`

Do not copy raw PDF text directly into pages.

Transform the material into concise, scannable, portfolio-ready storytelling.

Keep project content centralised in `src/data/portfolio.ts` unless there is a strong reason to introduce a different content system.

## Content Rules

Public website copy must be written in English.

Use British English if targeting UK roles, unless the user explicitly requests American English.

The tone should be:

- Clear
- Confident
- Modern
- Outcome-focused
- Commercially aware
- Personal enough to show how the candidate thinks

Avoid:

- Inflated claims
- Unsupported attribution
- Generic buzzwords
- Overly academic writing
- Sales-heavy language
- Long paragraphs
- Repetitive tool lists without context

Use concrete project evidence wherever possible.

Do not invent missing numbers, outcomes, tools, clients, or timelines.

If attribution is uncertain, use careful wording such as:

- Supported
- Contributed to
- Helped build
- Associated with
- During the period after
- Played a role in

Never expose credentials, API keys, passwords, raw CRM data, lead-level data, private company reports, or sensitive internal screenshots.

## Homepage Structure

The homepage should be built as a fast-scanning hiring manager journey.

Recommended structure:

1. Hero
   - One strong positioning statement
   - One short supporting sentence
   - Clear CTA to selected work and contact
   - Optional small proof strip with 3 to 4 strongest metrics

2. Selected Work
   - Show 4 main projects
   - Each card must include project type, business problem, role, and strongest proof
   - Avoid vague descriptions

3. Growth System
   - Explain how the candidate connects SEO, website journeys, CRM, analytics, and AI workflows
   - Use a visual diagram rather than a long text section

4. Skills in Context
   - Show skills as applied capabilities, not a generic tool list
   - Example: "SEO systems", "Website journey optimisation", "Lifecycle automation", "AI-assisted execution"

5. About
   - Explain the candidate’s background and thinking style
   - Keep it relevant to employability

6. Contact
   - Make the next step obvious
   - Include email, LinkedIn, CV, and project source links where appropriate

## Project Strategy

The four case studies should work together as one portfolio narrative.

Project 1: Odicci SEO Content Engine
Position as the acquisition layer.
Show how the candidate built a search-led content system from scratch.

Project 2: Odicci Website Journey Rebuild
Position as the conversion journey layer.
Show how the candidate connected SEO traffic to product education, exploration, proof, and demo intent.

Project 3: Odicci Email Repurposing System
Position as the lifecycle and CRM layer.
Show how the candidate extended SEO content into segmented email campaigns using HubSpot, n8n, and AI workflows.

Project 4: Vinito Shopify SEO Foundation
Position as ecommerce SEO proof.
Show how the candidate built category education and product discovery for a new Shopify canned wine brand.

Do not present the projects as isolated tasks.
Show how each one proves a different part of the candidate’s growth marketing system.

## Project Page Structure

Each project page should follow this structure:

1. Hero
   - Strong project title
   - One-sentence project summary
   - 3 to 5 metric cards

2. Snapshot
   - Role
   - Company
   - Timeline
   - Tools
   - Scope
   - Main objective

3. Business Problem
   - Explain the starting point and why it mattered

4. Insight
   - Explain what the candidate noticed that shaped the strategy

5. Strategy
   - Explain the thinking and decision-making

6. Execution
   - Show what was built, written, launched, automated, redesigned, or optimised

7. Results
   - Use specific metrics where available
   - Frame attribution carefully

8. What This Proves
   - Make the skill signal explicit for hiring managers

9. Reflection
   - Explain what the candidate learned and how they would improve or scale it

## Portfolio Copy Rules

Write for scanability.

Use:

- Short paragraphs
- Strong section headings
- Metric cards
- Bullets only when useful
- Tables for snapshots or comparisons
- Clear CTA labels
- Specific project language

Avoid:

- Large uninterrupted text blocks
- Repeating the same positioning on every page
- Listing every task from the PDFs
- Writing like a school report
- Writing like a SaaS product page
- Over-explaining tools without explaining business value

Each project card should communicate:

- What the problem was
- What the candidate did
- What changed
- What skill this proves

## Metrics and Attribution

Use metrics as proof, but do not overclaim causation.

When a result may have been influenced by multiple initiatives, say so clearly.

Preferred framing:

- "Supported 2x YoY growth in valid demo submissions"
- "Contributed to stronger product exploration"
- "Helped build the SEO foundation that later compounded"
- "Email touchpoints appeared in tracked demo journeys before conversion"

Avoid:

- "I caused"
- "I single-handedly drove"
- "Guaranteed"
- "Directly resulted in" unless the source clearly proves direct attribution

## Visual Content

Prioritise visuals that help hiring managers understand the work faster.

Use:

- Metric cards
- Before and after journey diagrams
- SEO topic cluster maps
- Website architecture diagrams
- Funnel maps
- CRM segmentation diagrams
- n8n workflow diagrams
- Content-to-email workflow visuals
- Ecommerce education-to-product-discovery diagrams
- Clean recreated charts using safe public data
- Public page screenshots where appropriate

Avoid publishing:

- Raw GA4 screenshots
- Raw GSC screenshots
- Raw HubSpot data
- Lead-level data
- Raw Hotjar recordings or heatmaps
- Internal dashboards
- Sensitive client or company information

If using analytics evidence publicly, recreate it as a simplified portfolio visual.

## Technical Stack

Use:

- Astro
- Tailwind CSS
- TypeScript if already configured
- Reusable Astro components

Do not add a separate framework, UI library, animation library, or state management tool unless the project clearly needs it.

Keep routes simple:

- `/`
- `/projects/[slug]`

## Implementation Rules
Use semantic HTML.
Use accessible labels.
Keep focus states visible.
Ensure responsive layouts across mobile, tablet, laptop, and desktop.
Avoid large one-off components when reusable components would be cleaner.
Do not rewrite the whole project when a targeted edit is enough.
Do not delete existing files, content, or structure unless explicitly asked.
Before changing architecture, explain the reason in the implementation summary.

## SEO and Metadata
Each important page should include:
- Clear page title
- Meta description
- Descriptive H1
- Logical H2 and H3 structure
- Descriptive image alt text
- Internal links between homepage and project pages
- Open Graph basics if the project already supports them

Do not keyword-stuff portfolio pages.

## Accessibility and Performance

Check:

- Text contrast
- Keyboard navigation
- Focus states
- Button and link labels
- Image alt text
- Responsive text sizing
- No text overflow
- No motion-only meaning
- `prefers-reduced-motion`
- Image optimisation
- Fast page load

## Quality Checklist

Before delivery, verify:

- `npm run build` passes
- Homepage renders correctly
- All project pages render correctly
- Project cards link to the correct pages
- CTA links work
- Source PDF links work
- Layout works across mobile, tablet, laptop, and desktop
- Text does not overflow buttons, cards, headers, or metric blocks
- Contrast is readable
- Focus states are visible
- Case-study pages remain consistent in structure and tone
- No sensitive information is exposed
- No invented metrics are added
- No unsupported claims are added

## Delivery Protocol

After implementation:

1. Summarise what changed
2. List edited files
3. Confirm whether `npm run build` passed
4. If the build failed, report the exact error and likely cause
5. If possible, run a local preview server
6. If preview cannot be started safely, provide the exact command the user should run

Never claim that something was tested if it was not actually tested.
