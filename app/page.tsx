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

/* Desktop — ring countdown */
function CountdownRing({ size = 96 }: { size?: number }) {
  const [sec, setSec] = useState(TOTAL);
  const radius = (size - 10) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - sec / TOTAL);
  useEffect(() => {
    if (sec <= 0) { window.location.href = AD_URL; return; }
    const t = setTimeout(() => setSec(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [sec]);
  return (
    <div className="flex flex-col items-center gap-1.5">
      <p className="text-[9px] uppercase tracking-[.22em] text-[#00aff0] font-semibold">Auto Redirect</p>
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="absolute inset-0" style={{ transform: "rotate(-90deg)" }}>
          <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="rgba(0,175,240,0.15)" strokeWidth={5} />
          <circle cx={size/2} cy={size/2} r={radius} fill="none"
            stroke="url(#ringCyan)" strokeWidth={5} strokeLinecap="round"
            strokeDasharray={circumference} strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 0.9s cubic-bezier(.4,0,.2,1)" }}
          />
          <defs>
            <linearGradient id="ringCyan" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#33ccff" />
              <stop offset="100%" stopColor="#0088bb" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-bold text-[#e8f8ff] tabular-nums"
            style={{ fontSize: size * 0.38, lineHeight: 1 }}>
            {sec <= 0 ? 0 : sec}
          </span>
          <span className="text-[8px] uppercase tracking-[.14em] text-[#0088aa] mt-0.5">sec</span>
        </div>
      </div>
      <p className="text-[8px] uppercase tracking-[.16em] text-[#004466]">Entering site…</p>
    </div>
  );
}

/* Mobile — plain big number, no ring */
function CountdownInline() {
  const [sec, setSec] = useState(TOTAL);
  useEffect(() => {
    if (sec <= 0) { window.location.href = AD_URL; return; }
    const t = setTimeout(() => setSec(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [sec]);
  return (
    <div className="flex flex-col items-center leading-none">
      <span className="text-[9px] uppercase tracking-[.2em] text-[#00aff0] mb-1">Redirecting in</span>
      <span className="font-bold tabular-nums text-[#e8f8ff]" style={{ fontSize: 52, lineHeight: 1 }}>
        {sec <= 0 ? 0 : sec}
      </span>
      <span className="text-[9px] uppercase tracking-widest text-[#005577] mt-0.5">seconds</span>
    </div>
  );
}

export default function Home() {
  return (
    <main className="fixed inset-0 overflow-hidden bg-[#060d14] flex flex-col">

      {/* Video Background */}
      <video src="/heavy-rain.webm" autoPlay muted loop playsInline aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        style={{ zIndex: 0 }}
      />
      <div className="pointer-events-none absolute inset-0"
        style={{ background: "linear-gradient(135deg, rgba(3,10,20,0.60) 0%, rgba(4,14,24,0.50) 50%, rgba(5,12,22,0.58) 100%)", zIndex: 1 }}
      />
      <div className="site-grid pointer-events-none absolute inset-0" style={{ zIndex: 2 }} />
      <div className="pointer-events-none absolute left-[20%] top-[-160px] h-[560px] w-[560px] rounded-full bg-[#00aff0]/10 blur-[130px]" style={{ zIndex: 2 }} />
      <div className="pointer-events-none absolute right-[-60px] bottom-[-60px] h-[400px] w-[400px] rounded-full bg-[#0077aa]/8 blur-[110px]" style={{ zIndex: 2 }} />

      {/* Nav */}
      <nav className="relative z-20 flex items-center justify-between px-5 py-4 lg:px-12 lg:py-5">
        <a href={AD_URL} className="flex items-center gap-2.5 font-bold tracking-tight text-sm">
          <span className="grid h-7 w-7 place-items-center rounded-[8px] bg-gradient-to-br from-[#00ccff] to-[#0088bb] text-white">
            <Eye size={14} />
          </span>
          PRIV<span className="text-[#00aff0]">VAULT</span>
        </a>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[.15em] text-[#00aff0]">
            <span className="live-dot h-1.5 w-1.5 rounded-full bg-[#00aff0]" />
            Creators Live
          </span>
          <span className="rounded-full border border-[#00aff033] bg-[#04121e] px-3 py-1.5 text-[10px] font-bold text-[#00aff0] tracking-widest">
            18+
          </span>
        </div>
      </nav>

      {/* Main content */}
      <section className="relative z-10 flex flex-1 min-h-0 items-center justify-center px-5 lg:px-12">
        <div className="fade-in w-full max-w-5xl">

          {/* ── MOBILE ── */}
          <div className="flex flex-col items-center text-center gap-4 lg:hidden">

            <div className="flex items-center gap-2 rounded-full border border-[#00aff033] bg-[#04121e] px-4 py-1.5">
              <span className="live-dot h-2 w-2 rounded-full bg-[#00aff0]" />
              <span className="text-[10px] uppercase tracking-[.18em] text-[#00ccff] font-semibold">New Creators Live Now</span>
            </div>

            <h1 className="text-[2.8rem] font-bold leading-[.88] tracking-[-.05em]">
              Your Creators.<br />
              <span className="gradient-text">Your Content.</span><br />
              Unfiltered.
            </h1>

            <p className="text-[13px] leading-6 text-[#7aaabb] max-w-xs">
              Subscribe to thousands of exclusive creators — direct access, no limits, no middlemen.
            </p>

            {/* Viewers online */}
            <div className="glass w-full rounded-xl px-4 py-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] uppercase tracking-wider text-[#00aff0]">Creators online now</span>
                <span className="font-mono text-[10px] text-[#004466]">PV / LIVE</span>
              </div>
              <div className="flex items-end justify-between mb-2">
                <span className="font-mono text-3xl text-[#e8f8ff]"><Count /></span>
                <span className="text-[9px] uppercase tracking-widest text-[#00aff0] mb-1">active now</span>
              </div>
              <div className="h-0.5 overflow-hidden rounded-full bg-[#001a2a]">
                <div className="progress-bar h-full rounded-full bg-gradient-to-r from-[#004466] via-[#0088bb] to-[#00ccff]" />
              </div>
            </div>

            {/* CTA */}
            <a href={AD_URL}
              className="w-full rounded-xl bg-gradient-to-r from-[#00aff0] to-[#0077aa] py-4 text-[13px] font-bold text-white flex items-center justify-center gap-2">
              Subscribe Free — No Credit Card
              <ArrowRight size={14} />
            </a>

            {/* Countdown — big inline, no ring */}
            <CountdownInline />

            <div className="flex items-center gap-5 text-[9px] uppercase tracking-[.12em] text-[#004466]">
              <span className="flex items-center gap-1.5"><ShieldCheck size={10} className="text-[#0077aa]" />Private</span>
              <span className="flex items-center gap-1.5"><Lock size={10} className="text-[#0077aa]" />Encrypted</span>
              <span className="flex items-center gap-1.5"><Zap size={10} className="text-[#0077aa]" />Instant Access</span>
            </div>
          </div>

          {/* ── DESKTOP ── */}
          <div className="hidden lg:grid lg:grid-cols-[1.2fr_.8fr] lg:items-center lg:gap-16">
            <div>
              <div className="mb-7 flex items-center gap-3">
                <div className="flex items-center gap-2 rounded-full border border-[#00aff033] bg-[#04121e] px-4 py-1.5">
                  <span className="live-dot h-2 w-2 rounded-full bg-[#00aff0]" />
                  <span className="text-[10px] uppercase tracking-[.18em] text-[#00ccff] font-semibold">New Creators Live Now</span>
                </div>
                <span className="rounded-full border border-[#00aff033] bg-[#04121e] px-3 py-1 text-[10px] font-bold text-[#00aff0] tracking-widest">
                  18+ Only
                </span>
              </div>

              <h1 className="text-[5.2rem] font-bold leading-[.88] tracking-[-.06em]">
                Your Creators.<br />
                <span className="gradient-text">Your Content.</span><br />
                Unfiltered.
              </h1>

              <p className="mt-7 max-w-md text-[14px] leading-7 text-[#7aaabb]">
                Subscribe to thousands of exclusive creators — direct access from creator to fan, no limits, no middlemen, no censorship.
              </p>

              <div className="mt-8 flex items-center gap-6">
                <div className="flex flex-wrap gap-3">
                  <a href={AD_URL}
                    className="rounded-full bg-gradient-to-r from-[#00aff0] to-[#0077aa] px-6 py-3.5 text-[12px] font-bold text-white hover:opacity-90 transition-opacity flex items-center gap-3">
                    Subscribe Free — No Credit Card
                    <ArrowRight size={13} />
                  </a>
                  <a href={AD_URL}
                    className="rounded-full border border-[#00aff033] px-6 py-3.5 text-[12px] text-[#aaddee] hover:border-[#00aff0aa] transition-colors">
                    Explore Creators
                  </a>
                </div>
                <CountdownRing size={108} />
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-6 text-[10px] uppercase tracking-[.14em] text-[#004466]">
                <span className="flex items-center gap-2"><ShieldCheck size={12} className="text-[#0088aa]" />100% Private</span>
                <span className="flex items-center gap-2"><Lock size={12} className="text-[#0088aa]" />End-to-end Encrypted</span>
                <span className="flex items-center gap-2"><Zap size={12} className="text-[#0088aa]" />Instant Access</span>
              </div>
            </div>

            {/* Right card */}
            <div className="relative">
              <div className="glass relative overflow-hidden rounded-2xl p-5 shadow-2xl shadow-[#00000099]">
                <div className="flex items-center justify-between border-b border-[#00aff015] pb-4">
                  <span className="flex items-center gap-2 text-[11px] text-[#55bbdd]">
                    <span className="live-dot h-2 w-2 rounded-full bg-[#00aff0]" />
                    Creator Status
                  </span>
                  <span className="font-mono text-[10px] text-[#005577]">PV / 4F9B</span>
                </div>

                <div className="py-6">
                  <div className="mb-2 flex items-end justify-between">
                    <span className="font-mono text-5xl tracking-tight text-[#e8f8ff]"><Count /></span>
                    <span className="mb-1 text-[9px] uppercase tracking-[.14em] text-[#00aff0]">creators live</span>
                  </div>
                  <div className="h-1 overflow-hidden rounded-full bg-[#001a2a]">
                    <div className="progress-bar h-full rounded-full bg-gradient-to-r from-[#004466] via-[#0088bb] to-[#00ccff]" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[#00aff015] bg-[#04121eaa] p-4">
                    <Users size={15} className="mb-5 text-[#0099cc]" />
                    <div className="text-lg text-[#e8f8ff]">34,800+</div>
                    <div className="mt-1 text-[10px] uppercase tracking-widest text-[#005577]">creators</div>
                  </div>
                  <div className="rounded-xl border border-[#00aff015] bg-[#04121eaa] p-4">
                    <Eye size={15} className="mb-5 text-[#0099cc]" />
                    <div className="text-lg text-[#e8f8ff]">HD / 4K</div>
                    <div className="mt-1 text-[10px] uppercase tracking-widest text-[#005577]">content</div>
                  </div>
                </div>

                <a href={AD_URL}
                  className="mt-4 flex items-center justify-between rounded-xl bg-gradient-to-r from-[#00aff0] to-[#006688] px-4 py-3.5 text-[12px] font-bold text-white">
                  Subscribe Free
                  <ArrowRight size={14} />
                </a>
              </div>

              <div className="absolute -bottom-4 -left-4 glass rounded-xl px-4 py-3 text-[10px]">
                <span className="mr-2 font-bold text-[#00aff0]">JUST NOW</span>
                <span className="text-[#88ccdd]">New creator started streaming</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-20 flex items-center justify-between px-5 pb-4 pt-2 text-[9px] uppercase tracking-[.12em] text-[#003344] lg:px-12 lg:pb-5 lg:text-[10px]">
        <span className="font-bold text-[#006688]">PRIV<span className="text-[#00aff0]">VAULT</span></span>
        <span className="hidden sm:block">Creators you love · All in one place · 18+ Only</span>
        <span className="text-[#00aff0]">● Live Now</span>
      </footer>
    </main>
  );
}
