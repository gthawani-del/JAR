'use client';

import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import type { AiServiceSlug } from '@/lib/cms/ai-services';

type Props = {
  topics: { slug: AiServiceSlug; title: string }[];
  initialService?: AiServiceSlug;
};

export function ContactForm({ topics, initialService }: Props) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'failed' | 'sent'>('idle');
  const pending = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;

    const values = new FormData(event.currentTarget);
    const body = {
      name: String(values.get('name')).trim(),
      email: String(values.get('email')).trim(),
      company: String(values.get('company')).trim() || undefined,
      message: String(values.get('message')).trim(),
      source: 'contact',
      service: values.get('service') || undefined,
    };

    pending.current = true;
    setStatus('sending');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
      setStatus(res.ok ? 'sent' : 'failed');
    } catch {
      setStatus('failed');
    } finally {
      pending.current = false;
    }
  }

  return (
    <div className="form-surface">
      {status === 'sent' ? (
        <div role="status" className="form-success">
          <Check size={24} aria-hidden="true" />
          <h2>Inquiry received.</h2>
          <p>Your message has been submitted for advisory review.</p>
        </div>
      ) : (
        <form method="post" onSubmit={submit}>
          <fieldset disabled={status === 'sending'}>
            <div className="form-pair">
              <label className="field">Name<input name="name" autoComplete="name" required minLength={2} maxLength={120} /></label>
              <label className="field">Work email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
            </div>
            <label className="field">Organization <span>(optional)</span><input name="company" autoComplete="organization" maxLength={160} /></label>
            <label className="field">Service <span>(optional)</span>
              <select name="service" defaultValue={initialService ?? ''}>
                <option value="">General inquiry</option>
                {topics.map(({ slug, title }) => <option value={slug} key={slug}>{title}</option>)}
              </select>
            </label>
            <label className="field">How can we help?<textarea name="message" required minLength={3} maxLength={4000} rows={5} /></label>
            {status === 'failed' && <p className="form-error" role="alert">We couldn’t send your inquiry. Your entries are still here. Please try again.</p>}
            <button className="btn btn-primary" type="submit">{status === 'sending' ? 'Sending inquiry…' : 'Send inquiry'} <ArrowUpRight size={17} /></button>
          </fieldset>
        </form>
      )}
    </div>
  );
}
