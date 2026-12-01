import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { prompts } from '@/lib/cms/data';

export function AskJarSection() {
  return (
    <section className="ask-band">
      <div className="container section-space section-split">
        <div className="section-intro">
          <p className="eyebrow">Ask JAR</p>
          <h2>What decision are you working through?</h2>
          <p>Submit a strategic question. Add your contact details if you’d like JAR to follow up.</p>
          <Link className="btn btn-primary" href="/ask-jar">Submit a question <ArrowUpRight size={17} /></Link>
        </div>
        <div className="prompt-list">
          <h3>Example questions</h3>
          {prompts.map((prompt, index) => (
            <Link key={prompt} href={'/ask-jar?example=' + (index + 1)}>{prompt}<ArrowRight size={18} /></Link>
          ))}
        </div>
      </div>
    </section>
  );
}
