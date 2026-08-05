"use client";
import { useEffect, useState } from "react";
import { ArrowRight, Cloud, Globe2, Radio, ShieldCheck, Zap } from "lucide-react";

function Count() {
  const [count, setCount] = useState(473);
  useEffect(() => {
    const t = setInterval(() => setCount(n => n + (Math.random() > .52 ? 1 : -1)), 2600);
    return () => clearInterval(t);
  }, []);
  return <span>{count}</span>;
}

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
      <section className="relative z-10 flex flex-1 min-h-0 items-center px-5 lg:px-12">
        <div className="fade-in w-full">

          {/* Mobile layout */}
          <div className="flex flex-col gap-5 lg:hidden">
            <div className="flex items-center gap-3">
              <span className="eyebrow">Private media network</span>
              <span className="h-px w-8 bg-[#7a2222]" />
            </div>

            <h1 className="text-[2.6rem] font-semibold leading-[.9] tracking-[-.055em] sm:text-[3.4rem]">
              Your files.<br />
              <span className="gradient-text">Always in<br />reach.</span>
            </h1>

            <p className="text-[13px] leading-6 text-[#aa9090] max-w-sm">
              A private, high-speed place for the things worth keeping close.
            </p>

            <div className="flex flex-wrap gap-3">
              <a href="#" className="rounded-full bg-gradient-to-r from-[#ff4444] to-[#991b1b] px-5 py-3 text-[12px] font-semibold text-white">
                Enter the network <ArrowRight size={12} className="ml-2 inline" />
              </a>
              <a href="#" className="rounded-full border border-[#cc333344] px-5 py-3 text-[12px] text-[#ffcccc]">
                See how it works
              </a>
            </div>

            {/* Mobile compact stats */}
            <div className="glass flex items-center justify-around rounded-xl px-4 py-3.5 mt-1">
              <div className="text-center">
                <div className="flex items-center gap-1 text-[9px] text-[#cc8888] mb-1 justify-center">
                  <span className="live-dot h-1.5 w-1.5 rounded-full bg-[#ff4444]" />
                  Online
                </div>
                <span className="font-mono text-xl text-[#ffe0e0]"><Count /></span>
              </div>
              <div className="h-8 w-px bg-[#ff333318]" />
              <div className="text-center">
                <div className="text-[9px] text-[#6e4444] mb-1 uppercase tracking-wider">Storage</div>
                <span className="font-mono text-xl text-[#ffe0e0]">84.7 TB</span>
              </div>
              <div className="h-8 w-px bg-[#ff333318]" />
              <div className="text-center">
                <div className="text-[9px] text-[#6e4444] mb-1 uppercase tracking-wider">Latency</div>
                <span className="font-mono text-xl text-[#ffe0e0]">31 ms</span>
              </div>
            </div>

            <div className="flex items-center gap-5 text-[9px] uppercase tracking-[.12em] text-[#6e5555]">
              <span className="flex items-center gap-1.5"><ShieldCheck size={11} className="text-[#cc4444]" />End-to-end private</span>
              <span className="flex items-center gap-1.5"><Zap size={11} className="text-[#cc4444]" />High speed</span>
            </div>
          </div>

          {/* Desktop layout */}
          <div className="hidden lg:grid lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:gap-14">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="eyebrow">Private media network / 04.26</span>
                <span className="h-px w-8 bg-[#7a2222]" />
              </div>
              <h1 className="text-[5.8rem] font-semibold leading-[.92] tracking-[-.06em]">
                Your files.<br />
                <span className="gradient-text">Always in reach.</span>
              </h1>
              <p className="mt-7 max-w-md text-[14px] leading-7 text-[#aa9090]">
                A private, high-speed place for the things worth keeping close.
                Stream, share, and stay connected without the noise.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#" className="rounded-full bg-gradient-to-r from-[#ff4444] to-[#991b1b] px-5 py-3 text-[12px] font-semibold text-white hover:opacity-90 transition-opacity">
                  Enter the network <ArrowRight size={13} className="ml-4 inline" />
                </a>
                <a href="#" className="rounded-full border border-[#cc333333] px-5 py-3 text-[12px] text-[#ffcccc] hover:border-[#cc3333aa] transition-colors">
                  See how it works
                </a>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-6 text-[10px] uppercase tracking-[.14em] text-[#6e5555]">
                <span className="flex items-center gap-2"><ShieldCheck size={12} className="text-[#cc4444]" />End-to-end private</span>
                <span className="flex items-center gap-2"><Zap size={12} className="text-[#cc4444]" />High speed connection</span>
              </div>
            </div>

            {/* Desktop card */}
            <div className="relative">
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
                    <div className="progress-bar h-full rounded-full bg-gradient-to-r from-[#7a1515] via-[#dd3333] to-[#ff7070]" />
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
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-20 flex items-center justify-between px-5 pb-4 pt-2 text-[9px] uppercase tracking-[.13em] text-[#5a3535] lg:px-12 lg:pb-5 lg:text-[10px]">
        <span className="font-semibold text-[#aa6666]">MEDIA<span className="text-[#ff4444]">SHARE</span></span>
        <span className="hidden sm:block">High Speed Connection · Secure Portal</span>
        <span className="text-[#ff5555]">● All systems operational</span>
      </footer>
    </main>
  );
}
