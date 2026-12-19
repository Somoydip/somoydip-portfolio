import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, MapPin } from 'lucide-react';
import { profile } from '../data/portfolio.js';

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
});

const marqueeItems = [
  'Product Management', 'Data Analytics', 'GTM Strategy', 'SQL', 'User Research',
  'Fintech', 'Growth', 'PRDs', 'A/B Testing', 'Business Analysis',
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-36 pb-0 sm:pt-44">
      {/* Ambient background: grid + acid/cyan glows */}
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="absolute -top-40 right-[-10%] h-[480px] w-[480px] rounded-full bg-[#c6f000]/14 blur-[130px]" aria-hidden />
      <div className="absolute top-64 left-[-14%] h-[420px] w-[420px] rounded-full bg-cyan-400/10 blur-[130px]" aria-hidden />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <motion.p {...fadeUp(0)} className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.22em] text-[#d6d6e0] uppercase">
            <span className="animate-pulse-dot h-2 w-2 rounded-full bg-[#c6f000]" />
            {profile.availability}
          </motion.p>

          <motion.h1 {...fadeUp(0.1)} className="font-display mt-7 text-[13.5vw] leading-[0.95] font-bold tracking-tight sm:text-7xl lg:text-[86px]">
            Somoydip
            <br />
            <span className="font-serif italic font-semibold text-gradient">Chakraborty</span>
          </motion.h1>

          <motion.p {...fadeUp(0.2)} className="mt-6 font-mono text-xs tracking-[0.28em] text-[#a1a1b3] uppercase sm:text-sm">
            {profile.role}
          </motion.p>

          <motion.p {...fadeUp(0.3)} className="mt-6 max-w-xl text-lg leading-relaxed text-[#c9c9d6]">
            {profile.intro}
          </motion.p>

          <motion.div {...fadeUp(0.42)} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-[#c6f000] px-7 py-3.5 font-semibold text-black transition-all hover:scale-[1.03] hover:shadow-[0_0_36px_rgba(198,240,0,0.35)]"
            >
              Explore My Work
              <ArrowDown size={18} className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-semibold transition-colors hover:border-white/50 hover:bg-white/5"
            >
              Let&apos;s Connect
              <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <div className="flex items-center gap-3">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"
                 className="glass rounded-full p-3 transition-all hover:-translate-y-0.5 hover:border-[#c6f000]/60 hover:text-[#c6f000]">
                <Linkedin size={19} />
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"
                 className="glass rounded-full p-3 transition-all hover:-translate-y-0.5 hover:border-[#c6f000]/60 hover:text-[#c6f000]">
                <Github size={19} />
              </a>
            </div>
          </motion.div>

          <motion.p {...fadeUp(0.52)} className="mt-8 flex items-center gap-2 text-sm text-[#a1a1b3]">
            <MapPin size={15} className="text-[#c6f000]" /> {profile.location} · CSE, KIIT University · Demand Generation, BeFiSc
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="animate-floaty relative">
            <div className="absolute -inset-3 rounded-[32px] bg-gradient-to-br from-[#c6f000]/35 via-transparent to-cyan-400/25 blur-xl" aria-hidden />
            <img
              src={profile.photo}
              alt="Portrait of Somoydip Chakraborty"
              className="relative aspect-[4/5] w-full rounded-[28px] border border-white/12 object-cover"
            />
            <div className="glass absolute -bottom-5 -left-4 rounded-2xl px-5 py-4 sm:-left-8">
              <p className="font-display text-2xl font-bold">400+ <span className="text-sm font-medium text-[#a1a1b3]">members led</span></p>
              <p className="text-xs text-[#a1a1b3]">President, Kraya &amp; Kuber</p>
            </div>
            <div className="glass absolute -top-4 -right-3 rounded-2xl px-4 py-3 sm:-right-5">
              <p className="font-mono text-[11px] tracking-widest text-[#c6f000]">APM TRACK</p>
              <p className="text-xs text-[#d6d6e0]">Teardowns · PRDs · SQL</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Skills marquee */}
      <div className="relative mt-24 overflow-hidden border-y border-white/8 py-5 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="animate-marquee flex w-max gap-10 pr-10">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-10 font-mono text-sm tracking-[0.25em] whitespace-nowrap text-[#8b8b9e] uppercase">
              {item} <span className="text-[#c6f000]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
