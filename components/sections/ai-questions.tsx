import Link from 'next/link';
import { ArrowUpRight, Plus } from 'lucide-react';

const questions = [
  {
    question: 'Where should we use AI?',
    answer: 'Start with the work people do today. Compare opportunities by business value, data readiness, and the risks of getting the result wrong. Use that shortlist to choose what to pilot.',
  },
  {
    question: 'How do we integrate it?',
    answer: 'Map the workflow, the systems it touches, and who owns each handoff. Design a bounded pilot around those constraints, with success criteria agreed before testing.',
  },
  {
    question: 'How do we govern it?',
    answer: 'Define who can use the system, what needs human review, and who takes action when something goes wrong. Agree how the team will monitor performance after rollout.',
  },
];

export function AiQuestions() {
  return (
    <section className="jar-questions">
      <div className="container section-space">
        <h2>Start with your AI question</h2>
        <div className="jar-question-list">
          {questions.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}<Plus size={20} aria-hidden="true" /></summary>
              <div className="jar-question-answer">
                <p>{answer}</p>
                <Link href="/contact" className="text-link">Discuss this with JAR <ArrowUpRight size={16} aria-hidden="true" /></Link>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
