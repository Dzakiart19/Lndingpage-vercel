"use client";
import { useEffect, useState } from "react";
import { ArrowRight, Eye, Lock, ShieldCheck, Users, Zap } from "lucide-react";

function Count() {
  const [count, setCount] = useState(8241);
  useEffect(() => {
    const t = setInterval(() => setCount(n => n + (Math.random() > .45 ? 1 : -1)), 1800);
    return () => clearInterval(t);
  }, []);
  return <span suppressHydrationWarning>{count.toLocaleString()}</span>;
}

const AD_URL = "https://turbulentrefreshments.com/khj65tru?key=188aaea14e197cc95790b8dca5bbbdfd";
const TOTAL = 3;

function CountdownRing({ size = 96 }: { size?: number }) {
  const [sec, setSec] = useState(TOTAL);
  const radius = (size - 10) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = sec / TOTAL;
  const offset = circumference * (1 - progress);

  useEffect(() => {
    if (sec <= 0) {
      window.location.href = AD_URL;
      return;
    }
    const t = setTimeout(() => setSec(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [sec]);

  return (
    <div className="flex flex-col items-center gap-1.5">
      <p className="text-[9px] uppercase tracking-[.22em] text-[#bb66ff] font-semibold">
        Auto Redirect
      </p>
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="absolute inset-0" style={{ transform: "rotate(-90deg)" }}>
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(140,0,220,0.18)" strokeWidth={5} />
          <circle
            cx={size / 2} cy={size / 2} r={radius} fill="none"
            stroke="url(#ringGradPurple)" strokeWidth={5} strokeLinecap="round"
            strokeDasharray={circumference} strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 0.9s cubic-bezier(.4,0,.2,1)" }}
          />
          <defs>
            <linearGradient id="ringGradPurple" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#cc55ff" />
              <stop offset="100%" stopColor="#7700cc" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="font-bold text-[#f0e8ff] tabular-nums"
            style={{ fontSize: size * 0.38, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}
          >
            {sec <= 0 ? 0 : sec}
          </span>
          <span className="text-[8px] uppercase tracking-[.14em] text-[#9944bb] mt-0.5">sec</span>
        </div>
      </div>
      <p className="text-[8px] uppercase tracking-[.16em] text-[#553377]">
        Entering site…
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="fixed inset-0 overflow-hidden bg-[#07000f] flex flex-col">

      {/* GIF Background */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://media.giphy.com/media/LwFIumL1KB78EulhCr/giphy.gif"
        alt="" aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        style={{ zIndex: 0 }}
      />
      {/* Dark overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "linear-gradient(135deg, rgba(5,0,15,0.85) 0%, rgba(8,0,18,0.76) 50%, rgba(10,0,20,0.84) 100%)", zIndex: 1 }}
      />

      {/* Grid bg */}
      <div className="site-grid pointer-events-none absolute inset-0" style={{ zIndex: 2 }} />

      {/* Glow blobs */}
      <div className="pointer-events-none absolute left-[20%] top-[-160px] h-[560px] w-[560px] rounded-full bg-[#8800cc]/14 blur-[130px]" style={{ zIndex: 2 }} />
      <div className="pointer-events-none absolute right-[-60px] bottom-[-60px] h-[400px] w-[400px] rounded-full bg-[#550088]/10 blur-[110px]" style={{ zIndex: 2 }} />

      {/* Nav */}
      <nav className="relative z-20 flex items-center justify-between px-5 py-4 lg:px-12 lg:py-5">
        <a href={AD_URL} className="flex items-center gap-2.5 font-bold tracking-tight text-sm">
          <span className="grid h-7 w-7 place-items-center rounded-[8px] bg-gradient-to-br from-[#cc44ff] to-[#7700cc] text-white">
            <Eye size={14} />
          </span>
          PRIV<span className="text-[#bb44ff]">VAULT</span>
        </a>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[.15em] text-[#bb55ee]">
            <span className="live-dot h-1.5 w-1.5 rounded-full bg-[#aa33ff]" />
            Live now
          </span>
          <span className="rounded-full border border-[#9900ff33] bg-[#110022] px-3 py-1.5 text-[10px] font-bold text-[#aa44ff] tracking-widest">
            18+
          </span>
        </div>
      </nav>

      {/* Main content */}
      <section className="relative z-10 flex flex-1 min-h-0 items-center justify-center px-5 lg:px-12">
        <div className="fade-in w-full max-w-5xl">

          {/* ── MOBILE ─────────────────────────────────── */}
          <div className="flex flex-col items-center text-center gap-4 lg:hidden">

            <div className="flex items-center gap-2 rounded-full border border-[#9922ff33] bg-[#110022] px-4 py-1.5">
              <span className="live-dot h-2 w-2 rounded-full bg-[#aa33ff]" />
              <span className="text-[10px] uppercase tracking-[.18em] text-[#cc55ff] font-semibold">Live Update</span>
            </div>

            <h1 className="text-[2.8rem] font-bold leading-[.88] tracking-[-.05em]">
              Exclusive.<br />
              <span className="gradient-text">Uncensored.</span><br />
              Private.
            </h1>

            <p className="text-[13px] leading-6 text-[#aa88cc] max-w-xs">
              Premium adult content. No subscriptions hidden. Direct access to your creators.
            </p>

            {/* Live counter */}
            <div className="glass w-full rounded-xl px-4 py-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] uppercase tracking-wider text-[#cc66ff]">Members online now</span>
                <span className="font-mono text-[10px] text-[#442266]">PV / LIVE</span>
              </div>
              <div className="flex items-end justify-between mb-2">
                <span className="font-mono text-3xl text-[#ece0ff]"><Count /></span>
                <span className="text-[9px] uppercase tracking-widest text-[#cc66ff] mb-1">active now</span>
              </div>
              <div className="h-0.5 overflow-hidden rounded-full bg-[#1a002a]">
                <div className="progress-bar h-full rounded-full bg-gradient-to-r from-[#440066] via-[#8822cc] to-[#cc55ff]" />
              </div>
            </div>

            {/* CTA + Countdown */}
            <div className="w-full flex items-center gap-4">
              <a href={AD_URL} className="flex-1 rounded-xl bg-gradient-to-r from-[#8822dd] to-[#550088] py-4 text-[13px] font-bold text-white flex items-center justify-center gap-2">
                Enter Now — Free Access
                <ArrowRight size={14} />
              </a>
              <CountdownRing size={80} />
            </div>

            <div className="flex items-center gap-5 text-[9px] uppercase tracking-[.12em] text-[#4a2266]">
              <span className="flex items-center gap-1.5"><ShieldCheck size={10} className="text-[#772299]" />Anonymous</span>
              <span className="flex items-center gap-1.5"><Lock size={10} className="text-[#772299]" />Encrypted</span>
              <span className="flex items-center gap-1.5"><Zap size={10} className="text-[#772299]" />No Lag</span>
            </div>
          </div>

          {/* ── DESKTOP ────────────────────────────────── */}
          <div className="hidden lg:grid lg:grid-cols-[1.2fr_.8fr] lg:items-center lg:gap-16">
            <div>
              <div className="mb-7 flex items-center gap-3">
                <div className="flex items-center gap-2 rounded-full border border-[#9922ff33] bg-[#110022] px-4 py-1.5">
                  <span className="live-dot h-2 w-2 rounded-full bg-[#aa33ff]" />
                  <span className="text-[10px] uppercase tracking-[.18em] text-[#cc55ff] font-semibold">Live Update</span>
                </div>
                <span className="rounded-full border border-[#9900ff33] bg-[#110022] px-3 py-1 text-[10px] font-bold text-[#aa44ff] tracking-widest">
                  18+ Only
                </span>
              </div>

              <h1 className="text-[5.2rem] font-bold leading-[.88] tracking-[-.06em]">
                Exclusive.<br />
                <span className="gradient-text">Uncensored.</span><br />
                Private.
              </h1>

              <p className="mt-7 max-w-md text-[14px] leading-7 text-[#aa88cc]">
                Premium adult content platform. Direct access to thousands of creators — no hidden fees, no delays, no censorship.
              </p>

              {/* CTA row + big countdown */}
              <div className="mt-8 flex items-center gap-6">
                <div className="flex flex-wrap gap-3">
                  <a href={AD_URL} className="rounded-full bg-gradient-to-r from-[#8822dd] to-[#550088] px-6 py-3.5 text-[12px] font-bold text-white hover:opacity-90 transition-opacity flex items-center gap-3">
                    Enter Now — Free Access
                    <ArrowRight size={13} />
                  </a>
                  <a href={AD_URL} className="rounded-full border border-[#9922ff33] px-6 py-3.5 text-[12px] text-[#ddbbff] hover:border-[#9922ffaa] transition-colors">
                    Browse Creators
                  </a>
                </div>
                <CountdownRing size={108} />
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-6 text-[10px] uppercase tracking-[.14em] text-[#4a2266]">
                <span className="flex items-center gap-2"><ShieldCheck size={12} className="text-[#9922bb]" />100% Anonymous</span>
                <span className="flex items-center gap-2"><Lock size={12} className="text-[#9922bb]" />End-to-end Encrypted</span>
                <span className="flex items-center gap-2"><Zap size={12} className="text-[#9922bb]" />Zero Buffering</span>
              </div>
            </div>

            {/* Right card */}
            <div className="relative">
              <div className="glass relative overflow-hidden rounded-2xl p-5 shadow-2xl shadow-[#00000099]">
                <div className="flex items-center justify-between border-b border-[#9900ff15] pb-4">
                  <span className="flex items-center gap-2 text-[11px] text-[#bb77ee]">
                    <span className="live-dot h-2 w-2 rounded-full bg-[#aa33ff]" />
                    Live Portal Status
                  </span>
                  <span className="font-mono text-[10px] text-[#552299]">PV / 4F9B</span>
                </div>

                <div className="py-6">
                  <div className="mb-2 flex items-end justify-between">
                    <span className="font-mono text-5xl tracking-tight text-[#ece0ff]"><Count /></span>
                    <span className="mb-1 text-[9px] uppercase tracking-[.14em] text-[#cc66ff]">online now</span>
                  </div>
                  <div className="h-1 overflow-hidden rounded-full bg-[#150020]">
                    <div className="progress-bar h-full rounded-full bg-gradient-to-r from-[#440066] via-[#8822cc] to-[#cc55ff]" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[#9900ff15] bg-[#11002aaa] p-4">
                    <Users size={15} className="mb-5 text-[#aa44cc]" />
                    <div className="text-lg text-[#ece0ff]">24,800+</div>
                    <div className="mt-1 text-[10px] uppercase tracking-widest text-[#552299]">creators</div>
                  </div>
                  <div className="rounded-xl border border-[#9900ff15] bg-[#11002aaa] p-4">
                    <Eye size={15} className="mb-5 text-[#aa44cc]" />
                    <div className="text-lg text-[#ece0ff]">HD / 4K</div>
                    <div className="mt-1 text-[10px] uppercase tracking-widest text-[#552299]">quality</div>
                  </div>
                </div>

                <a href={AD_URL} className="mt-4 flex items-center justify-between rounded-xl bg-gradient-to-r from-[#7700cc] to-[#440077] px-4 py-3.5 text-[12px] font-bold text-white">
                  Click to Continue
                  <ArrowRight size={14} />
                </a>
              </div>

              <div className="absolute -bottom-4 -left-4 glass rounded-xl px-4 py-3 text-[10px]">
                <span className="mr-2 font-bold text-[#aa33ff]">LIVE UPDATE</span>
                <span className="text-[#cc88ff]">New creator just went live</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-20 flex items-center justify-between px-5 pb-4 pt-2 text-[9px] uppercase tracking-[.12em] text-[#3a2255] lg:px-12 lg:pb-5 lg:text-[10px]">
        <span className="font-bold text-[#774499]">PRIV<span className="text-[#bb44ff]">VAULT</span></span>
        <span className="hidden sm:block">High Speed Connection · Secure Portal · 18+ Only</span>
        <span className="text-[#aa44ff]">● Connection Ready</span>
      </footer>
    </main>
  );
}
