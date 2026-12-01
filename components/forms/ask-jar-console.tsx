'use client';

import { useRef, useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { prompts } from '@/lib/cms/data';
import { askJarSchema } from '@/lib/validation/ask-jar';

type Receipt = { question: string; followUp: boolean };

export function AskJarConsole({ initialQuestion = '' }: { initialQuestion?: string }) {
  const [question, setQuestion] = useState(initialQuestion);
  const [receipt, setReceipt] = useState<Receipt>();
  const [followUp, setFollowUp] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const questionField = useRef<HTMLTextAreaElement>(null);
  const pending = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    setError('');

    const fields = new FormData(event.currentTarget);
    const parsed = askJarSchema.safeParse({
      message: question.trim(),
      name: followUp ? String(fields.get('name')).trim() : undefined,
      email: followUp ? String(fields.get('email')).trim() : undefined,
      company: followUp ? String(fields.get('company')).trim() || undefined : undefined,
    });
    if (!parsed.success) {
      setError('Check your question and any contact details, then try again.');
      return;
    }

    pending.current = true;
    setBusy(true);
    try {
      const response = await fetch('/api/ask-jar', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      if (!response.ok) throw new Error('Submission failed');

      const { conversation, lead } = await response.json();
      if (typeof conversation?.id !== 'string') throw new Error('Invalid receipt');
      setReceipt({ question: parsed.data.message, followUp: Boolean(lead) });
      setQuestion('');
      setFollowUp(false);
    } catch {
      setError('We couldn’t submit your question. Your entries are still here. Please try again.');
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  function selectPrompt(prompt: string) {
    setQuestion(prompt);
    setReceipt(undefined);
    setError('');
    requestAnimationFrame(() => questionField.current?.focus());
  }

  return (
    <div className="workspace-grid">
      <div className="form-surface">
        {receipt ? (
          <div className="form-success" role="status">
            <Check size={24} aria-hidden="true" />
            <h2>Question submitted.</h2>
            <p>{receipt.followUp ? 'Your contact details were included for advisory follow-up.' : 'Your question has been recorded.'}</p>
            <blockquote>{receipt.question}</blockquote>
            <button type="button" className="btn btn-outline" onClick={() => selectPrompt('')}>Ask another question <ArrowRight size={17} /></button>
          </div>
        ) : (
          <form method="post" onSubmit={submit}>
            <fieldset disabled={busy}>
              <label className="field">
                Your strategic question
                <textarea ref={questionField} value={question} onChange={event => setQuestion(event.target.value)} aria-describedby="ask-hint" rows={5} minLength={3} maxLength={4000} required />
              </label>
              <p id="ask-hint" className="field-hint">Include the decision you’re facing and any context you’re comfortable sharing.</p>
              <label className="contact-opt-in">
                <input type="checkbox" checked={followUp} onChange={event => setFollowUp(event.target.checked)} />
                I’d like JAR to follow up with me
              </label>
              {followUp && (
                <div className="contact-details">
                  <div className="form-pair">
                    <label className="field">Name<input name="name" autoComplete="name" required minLength={2} maxLength={120} /></label>
                    <label className="field">Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
                  </div>
                  <label className="field">Organization <span>(optional)</span><input name="company" autoComplete="organization" maxLength={160} /></label>
                </div>
              )}
              {error && <p className="form-error" role="alert">{error}</p>}
              <button className="btn btn-primary" type="submit">{busy ? 'Submitting question…' : 'Submit question'} <ArrowUpRight size={17} /></button>
            </fieldset>
          </form>
        )}
      </div>
      <aside className="prompt-list">
        <h2>Example questions</h2>
        {prompts.map(prompt => (
          <button key={prompt} type="button" disabled={busy} onClick={() => selectPrompt(prompt)}>
            {prompt}<ArrowRight size={18} />
          </button>
        ))}
      </aside>
    </div>
  );
}
