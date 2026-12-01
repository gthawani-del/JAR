export const siteNavigation = [
  { label: 'Services', href: '/expertise' },
  { label: 'Approach', href: '/approach' },
  { label: 'Technologies', href: '/technologies' },
  { label: 'Sectors', href: '/sectors' },
  { label: 'Insights', href: '/intelligence' },
  { label: 'Ask JAR', href: '/ask-jar' },
  { label: 'About', href: '/about' },
] as const;

export const sectors = [
  { slug: 'government', title: 'Government', summary: 'Policy design, governance and evidence for institutional decisions.', focus: 'Define the policy objective, map affected stakeholders and identify how implementation will be reviewed.' },
  { slug: 'regulated-markets', title: 'Regulated Markets', summary: 'Market strategy shaped by licensing, oversight and operating constraints.', focus: 'Assess the operating model alongside regulatory obligations, market entry options and mechanisms for ongoing oversight.' },
  { slug: 'public-sector-modernization', title: 'Public Sector Modernization', summary: 'Service design and digital operating models for public institutions.', focus: 'Map how people access the service today, identify points of friction and define how changes will be measured.' },
  { slug: 'digital-participation', title: 'Digital Participation', summary: 'Design for accessible participation and sustained engagement.', focus: 'Identify who can participate, where access breaks down and how the institution will use the input it collects.' },
  { slug: 'ai-transformation', title: 'AI Transformation', summary: 'AI use-case selection, governance and implementation planning.', focus: 'Start with a decision or operational task, assess the available evidence and define a human review path before piloting.' },
  { slug: 'gaming-engagement', title: 'Gaming & Engagement', summary: 'Engagement models, responsible participation and oversight.', focus: 'Evaluate incentives, user protections and the operating responsibilities that accompany engagement mechanics.' },
] as const;

export const briefs = [
  {
    slug: 'the-future-of-digital-participation-in-public-services',
    category: 'Public services',
    title: 'The Future of Digital Participation in Public Services',
    summary: 'Three questions to ask before designing a digital participation service.',
    sections: [
      ['Who can take part?', 'Map the people affected by the decision. Include those who may need assisted access, a different language or an offline route. Use that map to decide which channels the service needs.'],
      ['What can people influence?', 'Tell participants which decisions are open and how their input will be considered. Explain who owns the decision and how the outcome will be communicated.'],
      ['How will you know it is working?', 'Distinguish participation volume from whether the process reached the intended groups. Review both alongside the quality of the feedback and the follow-through after the decision.'],
    ],
  },
  {
    slug: 'regulatory-frameworks-for-sustainable-igaming-markets',
    category: 'Regulated markets',
    title: 'Regulatory Frameworks for Sustainable iGaming Markets',
    summary: 'A planning framework for discussing operating models, safeguards and oversight.',
    sections: [
      ['Define responsibilities', 'Identify the institutions and operators involved in licensing, monitoring and enforcement. Assign responsibility for decisions, reporting and escalation before designing the operating model.'],
      ['Design safeguards into operations', 'Discuss how participation safeguards will be communicated, applied and reviewed. Include a clear path for raising and resolving issues.'],
      ['Plan for review', 'Define the evidence decision-makers will need to assess the framework. Agree who gathers it, how it will be reviewed and when assumptions should be revisited.'],
    ],
  },
  {
    slug: 'ai-and-decision-intelligence-in-government',
    category: 'AI & governance',
    title: 'AI and Decision Intelligence in Government',
    summary: 'A starting framework for evaluating where AI can support public-sector decisions.',
    sections: [
      ['Name the decision', 'Describe the decision, who makes it, the evidence used today and the consequences of a mistake. This establishes the task a pilot needs to evaluate.'],
      ['Design for human review', 'Define when staff should check a result, how they can challenge it and what they should do if the system is unavailable or uncertain.'],
      ['Test in a bounded pilot', 'Choose a workflow with clear boundaries. Compare outputs against existing practice and record where the system saves effort, creates rework or introduces new failure modes.'],
    ],
  },
] as const;
