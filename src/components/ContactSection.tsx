"use client";

import { useState } from "react";
import {
  Send,
  MapPin,
  Phone,
  Mail,
  CheckCircle2,
  Copy,
  Check,
} from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  InstagramIcon,
} from "@/components/BrandIcons";
import { PROFILE } from "@/data/portfolio";
import { ScrollLayer } from "@/components/MotionLayer";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState<string | null>(null);

  const copyText = async (key: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopied(key);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // ignore
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Could not send message.");
        return;
      }
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please email naskarindrajit447@gmail.com directly.");
    }
  };

  return (
    <footer id="contact" className="relative overflow-x-clip border-t border-white/10 pt-16 sm:pt-24 pb-28 sm:pb-32 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <ScrollLayer layer={0} direction="up">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-2 font-mono text-xs uppercase tracking-widest text-[#bef264]">
                07 // PING TERMINAL
              </div>
              <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold text-white sm:text-5xl">
                LET&apos;S BUILD SOMETHING <span className="text-[#a855f7]">UNFORGETTABLE.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-400">
              Open for full-time SWE roles, high-impact freelance builds, and technical collaborations. Response time &lt; 24h.
            </p>
          </div>
        </ScrollLayer>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <ScrollLayer layer={1} direction="left" className="min-w-0 lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-white/10 bg-[#0c0c16] p-5 flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#a855f7]/15 text-[#a855f7]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase text-slate-400">BASE</div>
                  <div className="font-semibold text-white">{PROFILE.location}</div>
                </div>
              </div>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300">
                REMOTE READY
              </span>
            </div>

            <button
              type="button"
              onClick={() => copyText("email", PROFILE.email)}
              className="w-full cursor-pointer rounded-2xl border border-white/10 bg-[#0c0c16] p-5 flex items-center justify-between text-left transition hover:border-[#bef264]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#bef264]/15 text-[#bef264]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase text-slate-400">EMAIL</div>
                  <div className="truncate font-semibold text-white">{PROFILE.email}</div>
                </div>
              </div>
              {copied === "email" ? (
                <Check className="h-4 w-4 shrink-0 text-[#bef264]" />
              ) : (
                <Copy className="h-4 w-4 shrink-0 text-slate-400" />
              )}
            </button>

            <button
              type="button"
              onClick={() => copyText("phone", PROFILE.phone)}
              className="w-full cursor-pointer rounded-2xl border border-white/10 bg-[#0c0c16] p-5 flex items-center justify-between text-left transition hover:border-[#22d3ee]"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#22d3ee]/15 text-[#22d3ee]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase text-slate-400">PHONE</div>
                  <div className="font-semibold text-white">{PROFILE.phone}</div>
                </div>
              </div>
              {copied === "phone" ? (
                <Check className="h-4 w-4 shrink-0 text-[#22d3ee]" />
              ) : (
                <Copy className="h-4 w-4 shrink-0 text-slate-400" />
              )}
            </button>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 pt-2">
              <a
                href="https://github.com/indrajit447"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 sm:gap-2 rounded-2xl border border-white/10 bg-[#0c0c16] py-3 sm:py-3.5 font-mono text-[11px] sm:text-xs font-semibold text-slate-200 transition hover:border-[#bef264] hover:text-[#bef264]"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GITHUB</span>
              </a>
              <a
                href="https://www.linkedin.com/in/indrajit-naskar/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 sm:gap-2 rounded-2xl border border-white/10 bg-[#0c0c16] py-3 sm:py-3.5 font-mono text-[11px] sm:text-xs font-semibold text-slate-200 transition hover:border-[#22d3ee] hover:text-[#22d3ee]"
              >
                <LinkedinIcon className="h-4 w-4" />
                <span>LINKEDIN</span>
              </a>
              <a
                href="https://www.instagram.com/icyyy7_/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 sm:gap-2 rounded-2xl border border-white/10 bg-[#0c0c16] py-3 sm:py-3.5 font-mono text-[11px] sm:text-xs font-semibold text-slate-200 transition hover:border-[#ff2a5f] hover:text-[#ff2a5f]"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>IG</span>
              </a>
            </div>
          </ScrollLayer>

          {/* Right: Terminal Contact Form */}
          <ScrollLayer layer={2} direction="right" className="min-w-0 lg:col-span-7 rounded-3xl border border-white/10 bg-[#0c0c16] p-6 sm:p-8">
            {status === "sent" ? (
              <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-center">
                <CheckCircle2 className="h-14 w-14 text-[#bef264]" />
                <h3 className="mt-4 font-[family-name:var(--font-syne)] text-2xl font-bold text-white">
                  TRANSMISSION RECEIVED
                </h3>
                <p className="mt-2 max-w-md text-sm text-slate-400">
                  Thanks for reaching out! Indrajit will get back to you within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 cursor-pointer rounded-xl border border-white/15 bg-white/5 px-5 py-2 font-mono text-xs font-semibold text-white hover:bg-white/10"
                >
                  SEND ANOTHER PING
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-400"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Recruiter / Founder Name"
                      className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#bef264]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-400"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#bef264]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Role details, project scope, or coffee chat..."
                    className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#bef264]"
                  />
                </div>

                {status === "error" && (
                  <p className="font-mono text-xs text-[#ff2a5f]">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#bef264] px-6 py-3.5 font-mono text-sm font-bold text-black transition hover:bg-[#d9f99d] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{status === "sending" ? "TRANSMITTING..." : "DISPATCH MESSAGE"}</span>
                </button>
              </form>
            )}
          </ScrollLayer>
        </div>

        {/* Footer Bottom Line */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 font-mono text-xs text-slate-500 sm:flex-row">
          <span>BUILT BY INDRAJIT NASKAR (@indrajit447) · NEXT.JS + THREE.JS</span>
          <span>KOLKATA, INDIA · 2026</span>
        </div>
      </div>
    </footer>
  );
}
