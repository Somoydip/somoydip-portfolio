import { ArrowUpRight, Briefcase, ExternalLink, Github, GraduationCap, Trophy, Users } from 'lucide-react';
import { about, achievements, experience, projects, skills } from '../data/portfolio.js';
import { Counter, Reveal, SectionHeading } from './ui.jsx';

const wrap = 'mx-auto max-w-6xl px-5 sm:px-8';

export function About() {
  return (
    <section id="about" className="scroll-mt-28 py-28">
      <div className={wrap}>
        <SectionHeading eyebrow="01 — About" title="Engineer by training," accent="product thinker by choice" />
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-6 text-lg leading-relaxed text-[#c9c9d6]">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}><p>{p}</p></Reveal>
            ))}
          </div>
          <Reveal delay={0.15}>
            <div className="glass rounded-3xl p-7">
              <p className="font-mono text-[11px] tracking-[0.3em] text-[#a1a1b3] uppercase">What I obsess over</p>
              <ul className="mt-5 space-y-3">
                {about.interests.map((interest) => (
                  <li key={interest} className="group flex items-center justify-between border-b border-white/6 pb-3 font-display text-lg font-medium last:border-0 last:pb-0">
                    {interest}
                    <ArrowUpRight size={18} className="text-[#55556a] transition-all group-hover:translate-x-0.5 group-hover:text-[#c6f000]" />
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex items-start gap-3 rounded-2xl bg-[#c6f000]/8 p-4 text-sm text-[#d8e6b0]">
                <GraduationCap className="mt-0.5 shrink-0 text-[#c6f000]" size={18} />
                B.Tech, Computer Science &amp; Engineering — KIIT University. Currently in industry at BeFiSc, Noida.
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-28 border-t border-white/6 bg-[#08080c] py-28">
      <div className={wrap}>
        <SectionHeading eyebrow="02 — Experience" title="Where I've" accent="worked & led" />
        <div className="relative mt-16 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-gradient-to-b before:from-[#c6f000]/70 before:via-white/15 before:to-transparent sm:before:left-1/2">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={0.05}>
              <div className={`relative pl-10 sm:w-1/2 sm:pl-0 ${i % 2 ? 'sm:ml-auto sm:pl-14' : 'sm:pr-14 sm:text-left'}`}>
                <span className={`absolute top-8 left-0 h-[15px] w-[15px] rounded-full border-2 border-[#c6f000] bg-[#050507] sm:left-auto ${i % 2 ? 'sm:-left-[7.5px]' : 'sm:-right-[7.5px]'}`} />
                <article className="glass group rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1 hover:border-white/20">
                  <p className="font-mono text-[11px] tracking-[0.28em] text-[#c6f000] uppercase">{job.period} · {job.place}</p>
                  <h3 className="font-display mt-3 text-2xl font-bold">{job.company}</h3>
                  <p className="mt-1 flex items-center gap-2 font-medium text-[#d6d6e0]">
                    <Briefcase size={16} className="text-[#a1a1b3]" /> {job.role}
                  </p>
                  <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-[#b9b9c9]">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c6f000]/80" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  return (
    <Reveal delay={(index % 2) * 0.1} className={project.featured ? 'sm:col-span-1' : ''}>
      <article
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/9 bg-[#0c0c11] p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-white/22"
        style={{ '--accent': project.accent }}
      >
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full opacity-0 blur-[70px] transition-opacity duration-700 group-hover:opacity-25"
          style={{ background: project.accent }}
          aria-hidden
        />
        <p className="font-mono text-[11px] tracking-[0.3em] uppercase" style={{ color: project.accent }}>
          Project {String(index + 1).padStart(2, '0')}
        </p>
        <h3 className="font-display mt-4 text-[26px] leading-tight font-bold">{project.title}</h3>
        <p className="font-serif mt-2 text-[17px] text-[#d6d6e0] italic">{project.tagline}</p>
        <p className="mt-4 flex-1 leading-relaxed text-[#b9b9c9]">{project.description}</p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-white/12 px-3 py-1 font-mono text-[11px] tracking-wide text-[#c9c9d6]">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/8 pt-6">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition-all hover:scale-[1.03]"
            >
              <Github size={16} /> View on GitHub
            </a>
          ) : (
            project.note && (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/12 px-5 py-2.5 font-mono text-[11px] tracking-wide text-[#9a9ab0]">
                {project.note}
              </span>
            )
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-[#c6f000]/70 hover:text-[#c6f000]"
            >
              <ExternalLink size={16} /> Live Demo
            </a>
          )}
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-28 overflow-hidden py-28">
      <div className="absolute top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#c6f000]/6 blur-[140px]" aria-hidden />
      <div className={`${wrap} relative`}>
        <SectionHeading eyebrow="03 — Projects" title="Work I'm" accent="proud to defend" />
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-lg text-[#b9b9c9]">
            Product case studies and working software — public projects link to real code and documents on GitHub.
            Ask me about any decision in them; that&apos;s the point.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-28 border-t border-white/6 bg-[#08080c] py-28">
      <div className={wrap}>
        <SectionHeading eyebrow="04 — Skills" title="The" accent="toolkit" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {skills.map((group, i) => (
            <Reveal key={group.category} delay={i * 0.07}>
              <div className="glass h-full rounded-3xl p-7 transition-colors hover:border-white/18">
                <h3 className="font-display text-xl font-bold">
                  <span className="mr-3 font-mono text-sm text-[#c6f000]">{String(i + 1).padStart(2, '0')}</span>
                  {group.category}
                </h3>
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="cursor-default rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-sm font-medium text-[#e2e2ea] transition-all hover:-translate-y-0.5 hover:border-[#c6f000]/60 hover:text-[#c6f000]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Achievements() {
  return (
    <section id="achievements" className="relative scroll-mt-28 overflow-hidden py-28">
      <div className="absolute -bottom-32 left-[-8%] h-[380px] w-[380px] rounded-full bg-cyan-400/8 blur-[120px]" aria-hidden />
      <div className={`${wrap} relative`}>
        <SectionHeading eyebrow="05 — Leadership" title="Numbers from" accent="leading people" />
        <Reveal delay={0.1}>
          <p className="mt-6 flex max-w-2xl items-start gap-3 text-lg text-[#b9b9c9]">
            <Users className="mt-1 shrink-0 text-[#c6f000]" size={20} />
            As President of Kraya &amp; Kuber, KIIT&apos;s Marketing &amp; Finance society, I coordinate large-scale
            marketing and finance events with a 400+ member team. These are the results.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08}>
              <div className="group glass h-full rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#c6f000]/40">
                <Trophy size={20} className="text-[#c6f000]" />
                <p className="font-display mt-5 text-5xl font-bold tracking-tight">
                  <Counter value={stat.value} suffix={stat.suffix} decimals={stat.decimals || 0} />
                </p>
                <p className="mt-2 font-semibold">{stat.label}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#a1a1b3]">{stat.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
