'use client';

import { useState } from 'react';

// "Pro Notes" email signup for painters. Goes through the same /api/lead
// pipe as estimates (Monday + Sheet), tagged lane "pro" so it never mixes
// with customer leads.
export default function ProSignup() {
  const [form, setForm] = useState({ name: '', email: '', company: '', language: 'English' });
  const [state, setState] = useState('idle'); // idle | sending | done | error

  async function submit(e) {
    e.preventDefault();
    if (!form.email.trim()) return;
    setState('sending');
    try {
      const r = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lead: {
            lane: 'pro',
            qualified: false,
            name: form.name.trim() || 'Pro Notes signup',
            email: form.email.trim(),
            business_name: form.company.trim(),
            project: 'Pro Notes signup',
            summary: `Painter signed up for Pro Notes. Language: ${form.language}.${form.company ? ` Company: ${form.company}.` : ''}`
          }
        })
      });
      if (!r.ok) throw new Error('failed');
      setState('done');
      if (window.gtag) window.gtag('event', 'pro_notes_signup', { language: form.language });
    } catch {
      setState('error');
    }
  }

  if (state === 'done') {
    return (
      <div className="rounded-2xl bg-white/10 border border-cream/20 p-6 text-cream">
        <div className="font-pro uppercase text-2xl font-bold">You're on the list.</div>
        <p className="mt-2 text-sm text-cream/80">First Pro Notes lands in your inbox soon. Ya estás en la lista.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid sm:grid-cols-2 gap-3">
      <input
        className="form-input"
        placeholder="Name / Nombre"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        className="form-input"
        type="email"
        required
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        className="form-input"
        placeholder="Company (optional)"
        value={form.company}
        onChange={(e) => setForm({ ...form, company: e.target.value })}
      />
      <select
        className="form-input"
        value={form.language}
        onChange={(e) => setForm({ ...form, language: e.target.value })}
      >
        <option>English</option>
        <option>Español</option>
      </select>
      <button
        type="submit"
        disabled={state === 'sending'}
        className="sm:col-span-2 font-pro uppercase tracking-wide font-bold text-lg rounded-full bg-sage text-white px-6 py-3 hover:bg-sage-dark disabled:opacity-60"
      >
        {state === 'sending' ? 'Sending…' : 'Send me Pro Notes'}
      </button>
      {state === 'error' ? (
        <p className="sm:col-span-2 text-sm text-red-200">
          That did not go through. Email jose@alvarezpainters.com and we will add you.
        </p>
      ) : null}
    </form>
  );
}
