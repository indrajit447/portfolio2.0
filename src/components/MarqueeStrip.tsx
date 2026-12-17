"use client";

const ITEMS = [
  "NEXT.JS 16",
  "THREE.JS & R3F",
  "MERN STACK",
  "AI AGENTS & LLMS",
  "SOCKET.IO REALTIME",
  "TYPESCRIPT",
  "SEO ARCHITECT",
  "REACT NATIVE",
  "CLOUDFLARE WORKERS",
  "DOCKER & REDIS",
];

export default function MarqueeStrip() {
  return (
    <div className="relative overflow-hidden border-y border-black/30 bg-[#bef264] py-3 text-[#06060b]">
      <div className="animate-marquee flex items-center gap-8 font-mono text-xs font-extrabold tracking-widest uppercase">
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <div key={idx} className="flex items-center gap-8 whitespace-nowrap">
            <span>{item}</span>
            <span className="text-[#7c3aed]">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
