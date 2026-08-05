"use client";
import { useEffect, useState } from "react";
import { ArrowRight, Cloud, Globe2, Radio, ShieldCheck, Zap } from "lucide-react";
import { motion } from "framer-motion";

function Count() {
  const [count, setCount] = useState(473);
  useEffect(() => {
    const t = setInterval(() => setCount(n => n + (Math.random() > .52 ? 1 : -1)), 2600);
    return () => clearInterval(t);
  }, []);
  return <span>{count}</span>;
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: .65, ease: [.22, 1, .36, 1] as const } },
};

export default function Home() {
  return (
    <main className="fixed inset-0 overflow-hidden bg-[#080000] flex flex-col">

      {/* Grid bg */}
      <div className="site-grid pointer-events-none absolute inset-0" />

      {/* Red glow blobs */}
      <div className="pointer-events-none absolute left-[30%] top-[-140px] h-[500px] w-[500px] rounded-full bg-[#dc2626]/15 blur-[120px]" />
      <div className="pointer-events-none absolute right-[-80px] bottom-[-80px] h-[360px] w-[360px] rounded-full bg-[#991b1b]/10 blur-[100px]" />

      {/* Nav */}
      <nav className="relative z-20 flex items-center justify-between px-5 py-4 lg:px-12 lg:py-5">
        <a href="#" className="flex items-center gap-2.5 text-sm font-semibold tracking-tight">
          <span className="grid h-7 w-7 place-items-center rounded-[8px] bg-gradient-to-br from-[#ff6060] to-[#991b1b] text-white">
            <Radio size={14} />
          </span>
          MEDIA<span className="text-[#ff4444]">SHARE</span>
        </a>
        <div className="flex items-center gap-3 lg:gap-5">
          <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[.14em] text-[#e07070]">
            <span className="live-dot h-1.5 w-1.5 rounded-full bg-[#ff4444]" />
            System live
          </span>
          <a href="#" className="rounded-full border border-[#cc333344] px-3 py-1.5 text-[11px] text-[#ffcccc] hover:border-[#cc3333aa] transition-colors">
            Get access <ArrowRight size={11} className="ml-1 inline" />
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 flex flex-1 items-center px-5 lg:px-12">
        <div className="grid w-full items-center gap-8 lg:gap-14 lg:grid-cols-[1.15fr_.85fr]">

          {/* Left */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="eyebrow">Private media network / 04.26</span>
              <span className="h-px w-8 bg-[#7a2222]" />
            </div>

            <h1 className="text-[2.8rem] font-semibold leading-[.92] tracking-[-.055em] sm:text-[4rem] lg:text-[5.8rem]">
              Your files.<br />
              <span className="gradient-text">Always in reach.</span>
            </h1>

            <p className="mt-5 max-w-md text-[13px] leading-7 text-[#aa9090] lg:text-[14px]">
              A private, high-speed place for the things worth keeping close.
              Stream, share, and stay connected without the noise.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#" className="rounded-full bg-gradient-to-r from-[#ff4444] to-[#991b1b] px-5 py-3 text-[12px] font-semibold text-white hover:opacity-90 transition-opacity">
                Enter the network <ArrowRight size={12} className="ml-3 inline" />
              </a>
              <a href="#" className="rounded-full border border-[#cc333333] px-5 py-3 text-[12px] text-[#ffcccc] hover:border-[#cc3333aa] transition-colors">
                See how it works
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5 text-[10px] uppercase tracking-[.14em] text-[#6e5555]">
              <span className="flex items-center gap-2">
                <ShieldCheck size={12} className="text-[#cc4444]" />
                End-to-end private
              </span>
              <span className="flex items-center gap-2">
                <Zap size={12} className="text-[#cc4444]" />
                High speed connection
              </span>
            </div>
          </motion.div>

          {/* Right — hidden on small mobile, shown from md up */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: .15 }}
            className="relative hidden md:block"
          >
            <div className="glass relative overflow-hidden rounded-2xl p-5 shadow-2xl shadow-[#0009]">
              <div className="flex items-center justify-between border-b border-[#ff333312] pb-4">
                <span className="flex items-center gap-2 text-[11px] text-[#cc8888]">
                  <span className="live-dot h-2 w-2 rounded-full bg-[#ff4444]" />
                  Live network pulse
                </span>
                <span className="font-mono text-[10px] text-[#6e4444]">MS / 9F2A</span>
              </div>

              <div className="py-7">
                <div className="mb-3 flex items-end justify-between">
                  <span className="font-mono text-5xl tracking-tight"><Count /></span>
                  <span className="mb-1 text-[10px] uppercase tracking-[.14em] text-[#ff7070]">people online</span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-[#2a0808]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "72%" }}
                    transition={{ duration: 1.5, delay: .5 }}
                    className="h-full rounded-full bg-gradient-to-r from-[#7a1515] via-[#dd3333] to-[#ff7070]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[#ff222219] bg-[#100404aa] p-4">
                  <Cloud size={16} className="mb-6 text-[#cc5555]" />
                  <div className="text-lg text-[#ffe0e0]">84.7 TB</div>
                  <div className="mt-1 text-[10px] uppercase tracking-widest text-[#6e4444]">in orbit</div>
                </div>
                <div className="rounded-xl border border-[#ff222219] bg-[#100404aa] p-4">
                  <Globe2 size={16} className="mb-6 text-[#cc5555]" />
                  <div className="text-lg text-[#ffe0e0]">31 ms</div>
                  <div className="mt-1 text-[10px] uppercase tracking-widest text-[#6e4444]">global latency</div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 glass rounded-xl px-4 py-3 text-[10px]">
              <span className="mr-2 font-semibold text-[#ff4444]">LIVE UPDATE</span>
              <span className="text-[#cc9999]">New drop from Tokyo relay</span>
            </div>
          </motion.div>

          {/* Mobile-only compact stats bar */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: .2 }}
            className="glass flex items-center justify-between rounded-xl px-4 py-3 md:hidden"
          >
            <div className="text-center">
              <div className="flex items-center gap-1.5 text-[10px] text-[#cc8888] mb-1">
                <span className="live-dot h-1.5 w-1.5 rounded-full bg-[#ff4444]" />
                Online
              </div>
              <span className="font-mono text-lg text-[#ffe0e0]"><Count /></span>
            </div>
            <div className="h-8 w-px bg-[#ff333318]" />
            <div className="text-center">
              <div className="text-[10px] text-[#6e4444] mb-1 uppercase tracking-wider">In orbit</div>
              <span className="font-mono text-lg text-[#ffe0e0]">84.7 TB</span>
            </div>
            <div className="h-8 w-px bg-[#ff333318]" />
            <div className="text-center">
              <div className="text-[10px] text-[#6e4444] mb-1 uppercase tracking-wider">Latency</div>
              <span className="font-mono text-lg text-[#ffe0e0]">31 ms</span>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-20 flex items-center justify-between px-5 pb-4 pt-2 text-[9px] uppercase tracking-[.13em] text-[#5a3535] lg:px-12 lg:text-[10px] lg:pb-5">
        <span className="font-semibold text-[#aa6666]">MEDIA<span className="text-[#ff4444]">SHARE</span></span>
        <span className="hidden sm:block">High Speed Connection · Secure Portal</span>
        <span className="text-[#ff5555]">● All systems operational</span>
      </footer>
    </main>
  );
}
