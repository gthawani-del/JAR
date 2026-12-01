import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { aiServices } from '@/lib/cms/ai-services';

export function AiQuestions() {
  return (
    <section className="jar-questions">
      <div className="container section-space">
        <h2>Start with your AI question</h2>
        <ul className="jar-question-list">
          {aiServices.map(({ slug, question, context, title }) => (
            <li key={slug}>
              <Link href={`/expertise/${slug}`} className="jar-service-link">
                <span className="jar-service-context">{context}</span>
                <strong>{question}</strong>
                <span className="jar-service-name">{title} <ArrowUpRight size={17} aria-hidden="true" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
