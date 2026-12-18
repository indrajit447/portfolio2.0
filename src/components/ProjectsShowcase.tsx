"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { PROJECTS } from "@/data/portfolio";
import { ScrollLayer } from "@/components/MotionLayer";

export default function ProjectsShowcase() {
  return (
    <section id="builds" className="relative overflow-x-clip py-16 sm:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        {/* Layer 1: Header */}
        <ScrollLayer layer={0} direction="up">
          <div className="mb-10 sm:mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-2 font-mono text-xs uppercase tracking-widest text-[#a855f7]">
                04 // SHIPPED BUILDS
              </div>
              <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold text-white sm:text-5xl">
                PRODUCTION <span className="text-[#ff2a5f]">RELEASES.</span>
              </h2>
            </div>

            <a
              href="https://github.com/indrajit447?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs font-semibold text-slate-200 transition hover:border-[#bef264] hover:text-[#bef264]"
            >
              <GithubIcon className="h-4 w-4" />
              <span>ALL 28+ REPOS ON GITHUB</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </ScrollLayer>

        {/* Layer 2+: Staggered Project Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 32, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.52,
                delay: (idx % 3) * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className="group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0c0c16] p-6 transition-shadow hover:border-white/25 hover:shadow-[0_20px_70px_rgba(168,85,247,0.18)]"
            >
              <div
                className="absolute inset-x-0 top-0 h-1 opacity-80 transition-opacity group-hover:opacity-100"
                style={{ backgroundColor: project.accent }}
              />

              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider"
                    style={{
                      color: project.accent,
                      borderColor: `${project.accent}50`,
                      backgroundColor: `${project.accent}15`,
                    }}
                  >
                    <Sparkles className="h-3 w-3" />
                    {project.badge}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {project.metrics}
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-white transition group-hover:text-[#bef264]">
                  {project.title}
                </h3>
                <div className="mt-0.5 font-mono text-xs text-slate-400">
                  {project.tagline}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {project.features.slice(0, 3).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs text-slate-400"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: project.accent }}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10">
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-semibold text-white transition hover:border-white/35 hover:bg-white/10"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>SOURCE</span>
                  </a>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 font-mono text-xs font-bold text-black transition hover:opacity-90"
                      style={{ backgroundColor: project.accent }}
                    >
                      <span>LIVE DEMO</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
