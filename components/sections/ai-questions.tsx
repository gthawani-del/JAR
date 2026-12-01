import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { aiServices } from '@/lib/cms/ai-services';

export function AiQuestions() {
  return (
    <section className="jar-questions" aria-labelledby="jar-questions-heading">
      <div className="container section-space jar-services-layout">
        <div className="jar-services-intro">
          <p className="eyebrow">AI consulting services</p>
          <h2 id="jar-questions-heading">Start with your AI question</h2>
        </div>
        <ul className="jar-question-list">
          {aiServices.map(({ slug, question, title, summary }) => (
            <li key={slug}>
              <Link href={`/expertise/${slug}`} className="jar-service-link jar-motion-link">
                <div>
                  <p className="jar-service-question">{question}</p>
                  <h3>{title}</h3>
                  <p className="jar-service-summary">{summary}</p>
                </div>
                <ArrowUpRight size={22} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
