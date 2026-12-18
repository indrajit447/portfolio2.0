"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, ShieldCheck, Calendar, MapPin } from "lucide-react";
import { EXPERIENCES, EDUCATION, CERTIFICATIONS } from "@/data/portfolio";

export default function JourneySection() {
  return (
    <section id="journey" className="relative py-16 sm:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <div className="mb-2 font-mono text-xs uppercase tracking-widest text-[#ff2a5f]">
            05 // CAREER QUEST LOG
          </div>
          <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold text-white sm:text-5xl">
            EXPERIENCE, DEGREE <span className="text-[#22d3ee]">&amp; CREDENTIALS.</span>
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Experience Column */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-slate-300">
              <Briefcase className="h-4 w-4 text-[#bef264]" />
              <span>WORK &amp; INTERNSHIPS</span>
            </div>

            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="relative rounded-3xl border border-white/10 bg-[#0c0c16] p-6 transition hover:border-white/25"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: exp.accent }}
                      />
                      <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold text-white">
                        {exp.role}
                      </h3>
                    </div>
                    <div className="mt-1 text-sm font-semibold text-slate-300">
                      {exp.company}
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase ${
                      exp.status === "ACTIVE"
                        ? "border border-[#bef264]/40 bg-[#bef264]/15 text-[#bef264]"
                        : "border border-white/15 bg-white/5 text-slate-300"
                    }`}
                  >
                    {exp.status}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-4 font-mono text-xs text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {exp.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {exp.location} · {exp.type}
                  </span>
                </div>

                <p className="mt-3 text-sm text-slate-300">{exp.description}</p>

                <ul className="mt-4 space-y-1.5">
                  {exp.achievements.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-400"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: exp.accent }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Education & Certifications Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-slate-300">
              <GraduationCap className="h-4 w-4 text-[#a855f7]" />
              <span>EDUCATION</span>
            </div>

            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-3xl border border-white/10 bg-[#0c0c16] p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold text-black"
                    style={{ backgroundColor: edu.accent }}
                  >
                    {edu.badge}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {edu.duration}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-white">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-300">
                  {edu.institution}
                </p>
                <p className="text-xs text-slate-400">{edu.campus}</p>
                <ul className="mt-3 space-y-1.5">
                  {edu.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs text-slate-400">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: edu.accent }}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="pt-2 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-slate-300">
              <ShieldCheck className="h-4 w-4 text-[#22d3ee]" />
              <span>VERIFIED CERTIFICATIONS</span>
            </div>

            <div className="grid gap-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.credentialId}
                  className="rounded-2xl border border-white/10 bg-[#0c0c16] p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-bold text-white">{cert.title}</h4>
                    <span className="font-mono text-[11px] text-[#bef264]">
                      {cert.date}
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-slate-300">{cert.issuer}</div>
                  <div className="mt-2 font-mono text-[10px] text-slate-500">
                    ID: {cert.credentialId}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cert.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
