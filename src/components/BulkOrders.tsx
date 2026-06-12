import { useState } from 'react';
import { PartyPopper, Send, Check } from 'lucide-react';
import { Reveal } from './Reveal';

export default function BulkOrders() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', event: 'Birthday', qty: '', message: '' });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', phone: '', event: 'Birthday', qty: '', message: '' });
  };

  const field = 'w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-cream placeholder-cream/40 outline-none focus:border-lime focus:bg-white/10 transition-colors';

  return (
    <section id="bulk" className="relative py-24 md:py-32 bg-gradient-to-b from-jamun to-jamun-deep overflow-hidden">
      <img src="/assets/jamun-cluster.png" alt="" className="absolute right-[-40px] top-20 w-48 opacity-30 animate-float pointer-events-none" />
      <div className="mx-auto max-w-5xl px-5">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full bg-lime/15 border border-lime/30 px-4 py-1.5 text-xs font-semibold text-lime">
                <PartyPopper className="w-4 h-4" /> Parties · Events · Offices
              </div>
              <h2 className="mt-5 font-display text-[clamp(2rem,5vw,3.6rem)] font-bold text-cream leading-tight">
                Bulk Orders &amp; <span className="italic text-lime">Catering</span>
              </h2>
              <p className="mt-4 text-cream/65 max-w-md leading-relaxed">
                Birthdays, corporate parties, college fests or house gatherings — we’ll bring the jamun shots and sandwiches in bulk. Tell us what you need and we’ll craft a custom quote.
              </p>
              <ul className="mt-6 space-y-2.5">
                {['Custom shot platters', 'Sandwich grazing boxes', 'Special event pricing'].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-cream/80">
                    <span className="grid place-items-center w-5 h-5 rounded-full bg-lime"><Check className="w-3 h-3 text-jamun-deep" /></span>
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <form onSubmit={submit} className="rounded-3xl glass p-6 md:p-7 space-y-3">
              <div className="grid sm:grid-cols-2 gap-3">
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" className={field} />
                <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone number" type="tel" className={field} />
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <select value={form.event} onChange={(e) => setForm({ ...form, event: e.target.value })} className={field}>
                  {['Birthday', 'Corporate', 'College Fest', 'House Party', 'Wedding', 'Other'].map((o) => <option key={o} className="bg-jamun-deep">{o}</option>)}
                </select>
                <input required value={form.qty} onChange={(e) => setForm({ ...form, qty: e.target.value })} placeholder="Quantity (e.g. 50 shots)" className={field} />
              </div>
              <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us more about your event..." rows={3} className={field} />
              <button type="submit" className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-lime py-3.5 font-semibold text-jamun-deep hover:bg-lime/90 transition-colors">
                {sent ? <><Check className="w-5 h-5" /> Request Sent!</> : <><Send className="w-4 h-4" /> Get a Quote</>}
              </button>
              {sent && <p className="text-center text-sm text-lime">Thanks! We’ll WhatsApp you shortly.</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
