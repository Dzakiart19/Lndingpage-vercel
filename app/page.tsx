"use client";
import { useEffect, useState, useRef } from "react";
import { ArrowRight, Eye, Lock, Shield, Wifi } from "lucide-react";

const AD_URL = "https://turbulentrefreshments.com/khj65tru?key=188aaea14e197cc95790b8dca5bbbdfd";

/* ─── Fake data ─────────────────────────────────────────── */
const COMMENTS = [
  { user: "sarah_kv",      text: "omg finally!! 🔥",              color: "#ff6b9d" },
  { user: "mike_fan09",    text: "been waiting all day 😍",        color: "#00aff0" },
  { user: "xo_lover22",   text: "🔥🔥🔥 yessss",                  color: "#ffd700" },
  { user: "priv_member",  text: "private link only 🙈",           color: "#a78bfa" },
  { user: "anon_viewer",  text: "HD stream finally 👀",            color: "#34d399" },
  { user: "night_fan22",  text: "exclusive 🔒 never disappoints", color: "#f87171" },
  { user: "vip_sub24",    text: "worth every second ✨",           color: "#60a5fa" },
  { user: "vip_access",   text: "💎💎 she's live bro",            color: "#fbbf24" },
  { user: "streamlvr_x",  text: "this is actually insane 🔥",     color: "#c084fc" },
  { user: "hidden_fan",   text: "finally got the link!! 😤",      color: "#2dd4bf" },
  { user: "fan_2025",     text: "she went live!! 😍😍",           color: "#fb923c" },
  { user: "night_mode1",  text: "premium quality fr 💯",          color: "#e879f9" },
  { user: "sub_only_vip", text: "private room hits different 🥵", color: "#4ade80" },
  { user: "naughty_99",   text: "🙌🙌🙌 LETS GOOO",              color: "#f472b6" },
];

const REACTIONS = ["❤️", "🔥", "😍", "💎", "👀", "🥵", "✨", "💯"];

const STATUS_STEPS = [
  "Preparing broadcast…",
  "Establishing secure connection…",
  "Loading private content…",
  "Almost ready…",
];

/* ─── Viewer count ──────────────────────────────────────── */
function ViewerCount() {
  const [n, setN] = useState(929744);
  useEffect(() => {
    const t = setInterval(() => setN(v => v + Math.floor(Math.random() * 7) - 2), 1100);
    return () => clearInterval(t);
  }, []);
  return <span suppressHydrationWarning>{n.toLocaleString()}</span>;
}

/* ─── Comment feed ──────────────────────────────────────── */
type CItem = { id: number; user: string; text: string; color: string };

function CommentFeed() {
  const [items, setItems] = useState<CItem[]>([]);
  const ctr = useRef(0);
  useEffect(() => {
    const push = () => {
      const src = COMMENTS[Math.floor(Math.random() * COMMENTS.length)];
      setItems(prev => [{ ...src, id: ++ctr.current }, ...prev].slice(0, 8));
    };
    push(); push();
    const iv = setInterval(() => push(), 650 + Math.random() * 700);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="flex flex-col-reverse gap-1.5 w-full">
      {items.map(c => (
        <div key={c.id} className="comment-life flex items-center gap-2">
          {/* Avatar */}
          <div
            className="h-6 w-6 flex-shrink-0 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-md"
            style={{ background: c.color }}
          >
            {c.user[0].toUpperCase()}
          </div>
          {/* Bubble */}
          <div className="glass rounded-2xl px-3 py-1 text-[11px] max-w-[210px]">
            <span className="font-semibold" style={{ color: c.color }}>{c.user}</span>
            <span className="text-white/75 ml-1">{c.text}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Floating reactions ────────────────────────────────── */
type RItem = { id: number; emoji: string; x: number };

function FloatingReactions() {
  const [items, setItems] = useState<RItem[]>([]);
  const ctr = useRef(0);
  useEffect(() => {
    const push = () =>
      setItems(prev => [
        { id: ++ctr.current, emoji: REACTIONS[Math.floor(Math.random() * REACTIONS.length)], x: 10 + Math.random() * 80 },
        ...prev,
      ].slice(0, 10));
    const iv = setInterval(push, 550 + Math.random() * 450);
    return () => clearInterval(iv);
  }, []);
  return (
    <div className="relative h-36 w-16 overflow-hidden">
      {items.map(r => (
        <span
          key={r.id}
          className="reaction-up absolute bottom-0 text-xl select-none"
          style={{ left: `${r.x}%` }}
        >
          {r.emoji}
        </span>
      ))}
    </div>
  );
}

/* ─── Main live card ────────────────────────────────────── */
function LiveCard() {
  const [pct, setPct] = useState(0);
  const [step, setStep] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Fill progress bar over 3s
    const iv = setInterval(() => setPct(p => (p >= 100 ? 100 : p + 2.2)), 66);
    const s1 = setTimeout(() => setStep(1), 700);
    const s2 = setTimeout(() => setStep(2), 1600);
    const s3 = setTimeout(() => setStep(3), 2500);
    const s4 = setTimeout(() => setReady(true), 3000);
    const redirect = setTimeout(() => { window.location.href = AD_URL; }, 3400);
    return () => { clearInterval(iv); [s1, s2, s3, s4, redirect].forEach(clearTimeout); };
  }, []);

  return (
    <div className="glass fade-in rounded-3xl overflow-hidden w-full max-w-[340px] mx-auto shadow-2xl shadow-black/60">

      {/* Top bar */}
      <div className="flex items-center justify-between px-5 pt-5 pb-3">
        <div className="flex items-center gap-2">
          <span className="live-dot h-2.5 w-2.5 rounded-full bg-[#ff3b3b] shadow-[0_0_6px_#ff3b3b]" />
          <span className="text-[11px] font-bold tracking-widest text-white uppercase">Live</span>
        </div>
        <div className="flex items-center gap-2">
          <Eye size={11} className="text-[#00aff0]" />
          <span className="font-mono text-[11px] text-white font-semibold"><ViewerCount /></span>
          <span className="rounded px-1.5 py-0.5 text-[9px] font-black tracking-widest text-white bg-[#00aff0]">HD</span>
        </div>
      </div>

      {/* Spinner */}
      <div className="flex items-center justify-center py-5">
        <div className="relative h-16 w-16">
          {/* Track */}
          <div className="absolute inset-0 rounded-full border-[3px] border-white/10" />
          {/* Arc */}
          <div className={`absolute inset-0 rounded-full border-[3px] border-transparent spinner
            ${ready ? "border-t-[#00aff0] border-r-[#00aff0]" : "border-t-[#00aff0]"}`}
          />
          {/* Center dot */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`h-2 w-2 rounded-full transition-colors duration-500 ${ready ? "bg-[#00aff0]" : "bg-white/40"}`} />
          </div>
        </div>
      </div>

      {/* Status text */}
      <div className="text-center px-6 pb-1">
        <p className="text-[15px] font-semibold text-white tracking-tight">
          {ready ? "Entering stream…" : STATUS_STEPS[step]}
        </p>
        <p className="mt-1 text-[11px] text-white/50">
          {ready ? "Stream loaded · Redirecting now" : "Secure · Private · Encrypted"}
        </p>
      </div>

      {/* Progress bar */}
      <div className="px-6 mt-4">
        <div className="h-[3px] w-full rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full progress-glow bg-gradient-to-r from-[#0077aa] to-[#00ccff] transition-all duration-75 ease-linear"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="mt-2 text-center text-[10px] text-white/35 tracking-wide">
          {ready ? "100% · Loaded" : `${Math.round(pct)}% · Loading stream`}
        </p>
      </div>

      {/* Divider */}
      <div className="mx-5 mt-4 border-t border-white/8" />

      {/* Room info */}
      <div className="flex items-center justify-between px-5 py-3.5">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#00aff0] to-[#0066aa] flex items-center justify-center shadow-md">
            <Lock size={14} className="text-white" />
          </div>
          <div>
            <p className="text-[13px] font-semibold text-white leading-tight">Private Room 🔒</p>
            <p className="text-[10px] text-white/50 mt-0.5">Exclusive Content · Members Only</p>
          </div>
        </div>
        <Shield size={14} className="text-[#00aff0]" />
      </div>

      {/* Join button */}
      <div className="px-5 pb-5">
        <a
          href={AD_URL}
          className="flex w-full items-center justify-between rounded-2xl bg-gradient-to-r from-[#00aff0] to-[#0077aa] px-5 py-3.5 text-[13px] font-bold text-white hover:opacity-90 transition-opacity"
        >
          <span className="flex items-center gap-2">
            <Wifi size={13} />
            {ready ? "Enter Stream Now" : "Joining broadcast…"}
          </span>
          <ArrowRight size={14} />
        </a>
        <p className="mt-2.5 text-center text-[9px] text-white/30 tracking-wide uppercase">
          Free Access · No Registration · 18+ Only
        </p>
      </div>
    </div>
  );
}

/* ─── Page ──────────────────────────────────────────────── */
export default function Home() {
  return (
    <main className="fixed inset-0 overflow-hidden bg-[#060d14] flex flex-col">

      {/* Video background */}
      <video src="/heavy-rain.webm" autoPlay muted loop playsInline aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        style={{ zIndex: 0 }}
      />
      {/* Overlay */}
      <div className="pointer-events-none absolute inset-0"
        style={{ background: "linear-gradient(135deg,rgba(3,10,20,.72),rgba(4,14,24,.62),rgba(5,12,22,.70))", zIndex: 1 }}
      />

      {/* Nav */}
      <nav className="relative z-20 flex items-center justify-between px-5 py-3.5 lg:px-10">
        <a href={AD_URL} className="flex items-center gap-2 font-bold tracking-tight text-sm">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-[#00ccff] to-[#0088bb] text-white">
            <Eye size={13} />
          </span>
          PRIV<span className="text-[#00aff0]">VAULT</span>
        </a>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[#00aff0]">
            <span className="live-dot h-1.5 w-1.5 rounded-full bg-[#ff3b3b] shadow-[0_0_5px_#ff3b3b]" />
            Live Now
          </span>
          <span className="rounded-full border border-[#00aff033] bg-[#04121e] px-2.5 py-1 text-[10px] font-bold text-[#00aff0] tracking-widest">18+</span>
        </div>
      </nav>

      {/* Main layout */}
      <section className="relative z-10 flex flex-1 min-h-0 items-center justify-center px-4">
        <div className="w-full max-w-4xl flex items-center justify-center gap-8">

          {/* LEFT — Comments (hidden on small screens) */}
          <div className="hidden lg:flex flex-col justify-end h-[440px] w-64 pb-4">
            <CommentFeed />
          </div>

          {/* CENTER — Live card */}
          <div className="flex-shrink-0 w-full max-w-[340px]">
            <LiveCard />
          </div>

          {/* RIGHT — Reactions (hidden on small screens) */}
          <div className="hidden lg:flex flex-col justify-end h-[440px] w-20 pb-4">
            <FloatingReactions />
          </div>
        </div>
      </section>

      {/* Mobile comments — shown below card on small screens */}
      <div className="relative z-20 lg:hidden px-4 pb-3 max-h-32 overflow-hidden">
        <CommentFeed />
      </div>

      {/* Footer */}
      <footer className="relative z-20 flex items-center justify-between px-5 pb-3 pt-1 text-[9px] uppercase tracking-widest text-[#003344] lg:px-10">
        <span className="font-bold text-[#006688]">PRIV<span className="text-[#00aff0]">VAULT</span></span>
        <span className="hidden sm:block">Secure · Private · Encrypted</span>
        <span className="text-[#00aff0]">● Streaming</span>
      </footer>
    </main>
  );
}
