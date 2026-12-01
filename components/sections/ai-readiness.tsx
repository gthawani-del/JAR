import Link from 'next/link';
import { ArrowUpRight, Compass, FlaskConical, Workflow, ShieldCheck } from 'lucide-react';

const chapters = [
  {
    id: 'explore',
    label: 'Explore',
    title: 'Choose a problem worth solving.',
    decision: 'Decide what to pilot first',
    condition: 'You have ideas. The priority is still open.',
    description: 'Review the work your teams do today. Identify where delays, inconsistent decisions, or repetitive effort create a measurable problem.',
    output: 'A baseline, a shortlist, and one use case to test.',
    href: '/expertise/ai-advisory',
    link: 'Explore AI advisory',
    Icon: Compass,
  },
  {
    id: 'pilot',
    label: 'Pilot',
    title: 'Prove the workflow on real examples.',
    decision: 'Test the pilot against today’s process',
    condition: 'You have a use case and need evidence.',
    description: 'Test a small workflow against representative inputs, including the awkward cases. Compare the pilot with the current process before committing to wider use.',
    output: 'A pilot design, evaluation criteria, and a rollout decision.',
    href: '/expertise/ai-engineering',
    link: 'Explore AI engineering',
    Icon: FlaskConical,
  },
  {
    id: 'integrate',
    label: 'Integrate',
    title: 'Fit AI into the way teams work.',
    decision: 'Make the pilot usable in daily work',
    condition: 'A pilot works and must fit your existing systems.',
    description: 'Connect data sources and permissions, define the points that need human review, and give teams a fallback when the system is uncertain or unavailable.',
    output: 'An integration design, review paths, and a recovery plan.',
    href: '/technologies',
    link: 'Explore technology patterns',
    Icon: Workflow,
  },
  {
    id: 'scale',
    label: 'Scale',
    title: 'Expand with clear ownership.',
    decision: 'Agree when and how to expand',
    condition: 'AI is in use and needs consistent controls.',
    description: 'Assign responsibility for quality, exceptions, and incidents. Review performance against agreed criteria before expanding to new teams or workflows.',
    output: 'A rollout plan, monitoring responsibilities, and escalation steps.',
    href: '/expertise/ai-governance',
    link: 'Explore AI governance',
    Icon: ShieldCheck,
  },
] as const;

export function AiReadiness({ heading = 'Where are you with AI?' }: { heading?: string }) {
  return (
    <section className="jar-readiness" aria-labelledby="jar-readiness-heading">
      <div className="container section-space">
        <div className="jar-readiness-intro">
          <h2 id="jar-readiness-heading">{heading}</h2>
          <p>Choose the stage that describes your organization. See the next decision and what an engagement could deliver.</p>
        </div>
        <fieldset className="jar-readiness-control">
          <legend className="sr-only">Your AI adoption stage</legend>
          <div className="jar-readiness-steps">
            {chapters.map(({ id, label, Icon }, index) => (
              <label key={id}>
                <input className="sr-only" type="radio" name="jar-ai-stage" value={id} defaultChecked={index === 0} aria-controls={`jar-stage-${id}`} />
                <span><Icon size={20} aria-hidden="true" />{label}</span>
              </label>
            ))}
          </div>
          <div className="jar-readiness-panels">
            {chapters.map(({ id, title, condition, description, output, href, link, decision }) => (
              <div className="jar-readiness-panel" id={`jar-stage-${id}`} key={id}>
                <div className="jar-readiness-detail">
                  <p className="jar-stage-condition">{condition}</p>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <div className="jar-stage-output">
                  <p className="eyebrow">Next decision</p>
                  <strong>{decision}</strong>
                  <p>{output}</p>
                  <Link className="text-link jar-motion-link" href={href}>{link}<ArrowUpRight size={17} aria-hidden="true" /></Link>
                </div>
              </div>
            ))}
          </div>
        </fieldset>
      </div>
    </section>
  );
}
