import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Database, GitBranch, SearchCheck } from 'lucide-react';
import { PageHero } from '@/components/sections/page-hero';

export const metadata: Metadata = {
  title: 'Enterprise AI technologies',
  description: 'Explore practical AI technology patterns for knowledge retrieval, workflow automation, and model evaluation.',
};

const patterns = [
  {
    title: 'Knowledge retrieval',
    description: 'Use approved internal sources to help teams find answers. Preserve document permissions and show the underlying references so a person can verify an answer.',
    question: 'Which sources can the assistant use, and how will it handle missing or conflicting evidence?',
    Icon: Database,
  },
  {
    title: 'Workflow automation',
    description: 'Connect AI to bounded tasks in existing systems. Define which steps can run automatically, which actions require approval, and how someone takes over.',
    question: 'Who owns each handoff, and what should the workflow do when a dependency is unavailable?',
    Icon: GitBranch,
  },
  {
    title: 'Evaluation and monitoring',
    description: 'Measure quality against representative cases, including exceptions. Keep an evaluation set so changes to prompts, data, or models can be checked before release.',
    question: 'What constitutes a serious failure, how will it be detected, and who can pause the system?',
    Icon: SearchCheck,
  },
];

export default function TechnologiesPage() {
  return (
    <>
      <PageHero eyebrow="Technologies" title="Choose technology around the workflow." body="The right architecture depends on where the data lives, who can access it, and what happens when the system gets something wrong." />
      <section className="container section-space tech-patterns" aria-label="AI technology patterns">
        {patterns.map(({ title, description, question, Icon }) => (
          <article key={title}>
            <Icon size={28} aria-hidden="true" />
            <div><h2>{title}</h2><p>{description}</p><p><strong>Design question</strong> {question}</p></div>
          </article>
        ))}
        <Link href="/expertise/ai-engineering" className="btn btn-primary">Explore AI engineering <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </section>
    </>
  );
}
