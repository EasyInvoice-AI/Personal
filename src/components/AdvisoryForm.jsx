'use client';

import { useState } from 'react';

// ─── PASTE YOUR APPS SCRIPT WEB APP URL HERE ───────────────────
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz9eTYhke6mxF774cxAzi65KCUsjr3L0PZMAqlh1ZKt2kqefwGUgJap9u8DAzhv1fAH/exec';
// ────────────────────────────────────────────────────────────────

export default function AdvisoryForm() {
  const [form, setForm] = useState({ name: '', email: '', interest: 'Startup Advisory', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const inputClass = "w-full bg-[#1e1e1e] border border-[#4a4a4a] rounded px-4 py-3 focus:outline-none focus:border-[#A0A0A0] transition-colors text-[#E0E0E0] placeholder-[#606060]";
  const labelClass = "block text-[10px] uppercase tracking-widest mb-2 text-[#808080]";

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('loading');
    try {
      await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Apps Script requires no-cors
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      // no-cors means we can't read the response — assume success if no throw
      setStatus('success');
      setForm({ name: '', email: '', interest: 'Startup Advisory', message: '' });
    } catch (err) {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-10 h-10 rounded-full border border-[#A3A3A3] flex items-center justify-center mb-6 text-[#A3A3A3] text-xl">✓</div>
        <p className="text-[#E0E0E0] text-lg mb-2">Inquiry received.</p>
        <p className="text-[#606060] text-[12px] uppercase tracking-widest">I'll be in touch shortly.</p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-8 text-[10px] uppercase tracking-widest text-[#606060] hover:text-[#A3A3A3] transition-colors"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className={labelClass}>Name</label>
        <input
          required
          type="text"
          placeholder="Your name"
          value={form.name}
          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>Email</label>
        <input
          required
          type="email"
          placeholder="you@company.com"
          value={form.email}
          onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>What are you looking for?</label>
        <select
          value={form.interest}
          onChange={e => setForm(f => ({ ...f, interest: e.target.value }))}
          className={inputClass + ' appearance-none cursor-pointer'}
        >
          <option>Startup Advisory</option>
          <option>AE Coaching</option>
          <option>Other</option>
        </select>
      </div>

      <div>
        <label className={labelClass}>Message <span className="normal-case text-[#484848]">(optional)</span></label>
        <textarea
          rows={3}
          placeholder="Tell me a bit about what you're working on..."
          value={form.message}
          onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
          className={inputClass + ' resize-none'}
        />
      </div>

      {status === 'error' && (
        <p className="text-red-400 text-[11px] uppercase tracking-widest">
          Something went wrong. Try emailing yousuf@mangosteen.studio directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full bg-[#3a3a3a] hover:bg-[#4a4a4a] disabled:opacity-50 disabled:cursor-not-allowed text-[#E0E0E0] py-4 rounded font-bold uppercase tracking-widest text-[11px] transition-colors mt-2 border border-[#5a5a5a]"
      >
        {status === 'loading' ? 'Sending...' : 'Send Inquiry'}
      </button>
    </form>
  );
}
