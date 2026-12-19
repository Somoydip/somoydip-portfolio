import { useState } from 'react';
import { ArrowUp, Github, Linkedin, Mail, Send } from 'lucide-react';
import { profile } from '../data/portfolio.js';
import { Reveal, SectionHeading } from './ui.jsx';

/**
 * Contact form — no backend required.
 * On submit it composes an email in the visitor's own mail app (mailto),
 * addressed to profile.email with the name/message pre-filled.
 * To switch to a form service later (Formspree, Web3Forms, etc.),
 * replace handleSubmit with a fetch() POST to that service.
 */
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || 'a visitor'}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const inputClass =
    'w-full rounded-2xl border border-white/12 bg-white/[0.03] px-5 py-4 text-white placeholder:text-[#6d6d80] outline-none transition-colors focus:border-[#c6f000]/70';

  return (
    <section id="contact" className="relative scroll-mt-28 overflow-hidden border-t border-white/6 bg-[#08080c] py-28">
      <div className="absolute -top-24 right-[-6%] h-[360px] w-[360px] rounded-full bg-[#c6f000]/10 blur-[120px]" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="06 — Contact" title="Let's build" accent="something" />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-[#b9b9c9]">
              Hiring for an APM or Product Analyst role, building a fintech product, or just want to argue
              about CRED&apos;s rewards model? My inbox is open.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-9 space-y-4">
              <a href={`mailto:${profile.email}`} className="group flex items-center gap-4 text-[#e2e2ea]">
                <span className="glass rounded-full p-3 transition-colors group-hover:text-[#c6f000]"><Mail size={18} /></span>
                {profile.email}
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="group flex items-center gap-4 text-[#e2e2ea]">
                <span className="glass rounded-full p-3 transition-colors group-hover:text-[#c6f000]"><Linkedin size={18} /></span>
                linkedin.com/in/somoydip
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="group flex items-center gap-4 text-[#e2e2ea]">
                <span className="glass rounded-full p-3 transition-colors group-hover:text-[#c6f000]"><Github size={18} /></span>
                github.com/Somoydip
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <form onSubmit={handleSubmit} className="glass rounded-3xl p-7 sm:p-9">
            <div className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block font-mono text-[11px] tracking-[0.28em] text-[#a1a1b3] uppercase">Your name</label>
                <input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                       placeholder="Priya Sharma" className={inputClass} />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block font-mono text-[11px] tracking-[0.28em] text-[#a1a1b3] uppercase">Your email</label>
                <input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                       placeholder="priya@company.com" className={inputClass} />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block font-mono text-[11px] tracking-[0.28em] text-[#a1a1b3] uppercase">Message</label>
                <textarea id="message" required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                          placeholder="Hi Somoydip, I saw your CRED teardown and…" className={`${inputClass} resize-none`} />
              </div>
            </div>
            <button type="submit"
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#c6f000] px-7 py-4 font-semibold text-black transition-all hover:scale-[1.015] hover:shadow-[0_0_36px_rgba(198,240,0,0.3)]">
              Send Message <Send size={17} />
            </button>
            <p className="mt-4 text-center text-xs text-[#8b8b9e]">
              {sent
                ? 'Your mail app should have opened with the message ready — just press send there.'
                : 'Opens your mail app with the message pre-filled. Nothing is stored on this site.'}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/8 py-10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 sm:px-8">
        <p className="font-display text-lg font-bold">
          Somoydip<span className="text-[#c6f000]">.</span>
          <span className="ml-3 text-sm font-normal text-[#8b8b9e]">
            © {new Date().getFullYear()} Somoydip Chakraborty. Built with React, Vite &amp; Tailwind.
          </span>
        </p>
        <div className="flex items-center gap-3">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"
             className="glass rounded-full p-3 transition-all hover:-translate-y-0.5 hover:text-[#c6f000]"><Linkedin size={17} /></a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"
             className="glass rounded-full p-3 transition-all hover:-translate-y-0.5 hover:text-[#c6f000]"><Github size={17} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"
             className="glass rounded-full p-3 transition-all hover:-translate-y-0.5 hover:text-[#c6f000]"><Mail size={17} /></a>
          <a href="#home" aria-label="Back to top"
             className="glass rounded-full p-3 transition-all hover:-translate-y-0.5 hover:text-[#c6f000]"><ArrowUp size={17} /></a>
        </div>
      </div>
    </footer>
  );
}
