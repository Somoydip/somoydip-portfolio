import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks, profile } from '../data/portfolio.js';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#home');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      // Highlight the section currently crossing the upper third of the viewport.
      let current = '#home';
      for (const link of navLinks) {
        const el = document.querySelector(link.href);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = link.href;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass shadow-[0_8px_40px_rgba(0,0,0,0.45)]' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#home" className="font-display text-lg font-bold tracking-tight">
          Somoydip<span className="text-[#c6f000]">.</span>
          <span className="ml-3 hidden font-mono text-[10px] font-normal tracking-[0.3em] text-[#a1a1b3] uppercase sm:inline">
            Product · Data · Growth
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active === link.href
                    ? 'bg-white/10 text-white'
                    : 'text-[#a1a1b3] hover:text-white'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="ml-2 rounded-full bg-[#c6f000] px-5 py-2 text-sm font-semibold text-black transition-transform hover:scale-[1.04]"
            >
              Let&apos;s Connect
            </a>
          </li>
        </ul>

        <button
          className="rounded-full border border-white/15 p-2 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <ul className="glass mx-4 mb-4 rounded-2xl p-3 md:hidden">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-base font-medium text-[#d6d6e0] hover:bg-white/5"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
