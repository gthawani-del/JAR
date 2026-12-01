import Link from 'next/link';
import { ArrowUpRight, Compass, Workflow, ShieldCheck } from 'lucide-react';
import { aiServices } from '@/lib/cms/ai-services';

const icons = {
  'ai-advisory': Compass,
  'ai-engineering': Workflow,
  'ai-governance': ShieldCheck,
};

export function AiQuestions() {
  return (
    <section className="jar-questions">
      <div className="container section-space">
        <h2>Start with your AI question</h2>
        <ul className="jar-question-list">
          {aiServices.map(({ slug, question, context, title, summary }) => {
            const Icon = icons[slug];
            return (
            <li key={slug}>
              <Link href={`/expertise/${slug}`} className="jar-service-link jar-motion-link">
                <Icon size={26} aria-hidden="true" className="jar-service-icon" />
                <span className="jar-service-context">{context}</span>
                <strong>{question}</strong>
                <p>{summary}</p>
                <span className="jar-service-name">{title} <ArrowUpRight size={17} aria-hidden="true" /></span>
              </Link>
            </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
