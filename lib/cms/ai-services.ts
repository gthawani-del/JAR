export const aiServices = [
  {
    slug: 'ai-advisory',
    question: 'Where should we use AI?',
    context: 'Planning your first initiative',
    title: 'AI strategy and readiness',
    summary: 'Find the workflows worth improving and identify what your organization needs to run a useful pilot.',
    deliverables: [
      ['Use-case shortlist', 'Rank opportunities by business value, feasibility, and the consequences of getting a result wrong.'],
      ['Readiness assessment', 'Check available data, current workflows, internal ownership, and adoption constraints.'],
      ['Pilot recommendation', 'Choose an initial workflow, define a baseline, and agree what a pilot needs to demonstrate.'],
    ],
  },
  {
    slug: 'ai-engineering',
    question: 'How do we integrate it?',
    context: 'You have a use case to pilot',
    title: 'AI engineering and integration',
    summary: 'Design a bounded AI pilot around your existing workflows, systems, and operating constraints.',
    deliverables: [
      ['Integration design', 'Map source systems, access boundaries, and the handoffs between people and automation.'],
      ['Pilot scope', 'Specify the workflow, representative test cases, and what happens when the system is uncertain or unavailable.'],
      ['Evaluation plan', 'Compare results with the baseline and define what has to improve before the pilot can expand.'],
    ],
  },
  {
    slug: 'ai-governance',
    question: 'How do we govern it?',
    context: 'Preparing for rollout or scale',
    title: 'AI governance and rollout',
    summary: 'Set the controls, ownership, and monitoring a team needs before putting AI into wider use.',
    deliverables: [
      ['Decision ownership', 'Document who can use the system, what needs human review, and who can pause it.'],
      ['Monitoring and escalation', 'Define what the team will track and what it will do when quality drops or an incident occurs.'],
      ['Rollout plan', 'Sequence adoption, staff training, and operational handover, with criteria for expanding or pausing.'],
    ],
  },
] as const;

export type AiServiceSlug = (typeof aiServices)[number]['slug'];

export function findAiService(slug: unknown) {
  return aiServices.find(service => service.slug === slug);
}
