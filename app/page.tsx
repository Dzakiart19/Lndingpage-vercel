"use client";
import { useEffect, useState, useRef } from "react";
import { ArrowRight, Eye, Lock, Shield, Wifi, Crown, Star, ShieldCheck } from "lucide-react";

const AD_URL = "https://www.effectivecpmnetwork.com/vtbkhxvj?key=ff14b5fa0bc30a4aad4f8edbc5042307";

/* ─── Fake data ─────────────────────────────────────────── */
const COMMENTS = [
  { user: "sarah_kv",      text: "omg finally!! 🔥",              badge: null },
  { user: "mike_fan09",    text: "been waiting all day 😍",        badge: "crown" },
  { user: "xo_lover22",   text: "🔥🔥🔥 yessss",                  badge: null },
  { user: "priv_member",  text: "private link only 🙈",           badge: "shield" },
  { user: "anon_viewer",  text: "HD stream finally 👀",            badge: null },
  { user: "night_fan22",  text: "exclusive never disappoints 🔒", badge: "crown" },
  { user: "vip_sub24",    text: "worth every second ✨",           badge: "star" },
  { user: "vip_access",   text: "💎 she's live bro",              badge: "star" },
  { user: "streamlvr_x",  text: "this is actually insane 🔥",     badge: null },
  { user: "hidden_fan",   text: "finally got the link!! 😤",      badge: null },
  { user: "fan_2025",     text: "she went live!! 😍",             badge: null },
  { user: "night_mode1",  text: "premium quality fr 💯",          badge: "crown" },
  { user: "sub_only_vip", text: "private room hits different",    badge: "star" },
  { user: "naughty_99",   text: "LETS GOOO 🙌",                   badge: null },
] as const;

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
type BadgeType = "crown" | "shield" | "star" | null;
type CItem = { id: number; user: string; text: string; badge: BadgeType };

/* Muted, premium palette for usernames — no neon, no primary colors */
const NAME_COLORS = ["#d8c9a3", "#c7a9a0", "#a3b7c2", "#b7a8c2", "#a3c2b0", "#cbb989"];
function nameColor(user: string) {
  let hash = 0;
  for (let i = 0; i < user.length; i++) hash = user.charCodeAt(i) + ((hash << 5) - hash);
  return NAME_COLORS[Math.abs(hash) % NAME_COLORS.length];
}

function ChatBadge({ type }: { type: BadgeType }) {
  const cls = "flex-shrink-0 text-[#cbb989]/80";
  if (type === "crown")  return <Crown size={10} className={cls} />;
  if (type === "shield") return <ShieldCheck size={10} className={cls} />;
  if (type === "star")   return <Star size={10} className={cls} />;
  return null;
}

function CommentFeed() {
  const [items, setItems] = useState<CItem[]>([]);
  const ctr = useRef(0);
  useEffect(() => {
    const push = () => {
      const src = COMMENTS[Math.floor(Math.random() * COMMENTS.length)];
      setItems(prev => [{ ...src, id: ++ctr.current }, ...prev].slice(0, 8));
    };
    push(); push(); push();
    const iv = setInterval(() => push(), 750 + Math.random() * 650);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="relative w-full rounded-xl overflow-hidden">
      {/* Cohesive glass panel behind the whole list, not per-row bubbles */}
      <div className="pointer-events-none absolute inset-0"
        style={{ background: "linear-gradient(180deg, transparent 0%, rgba(6,11,18,.5) 38%, rgba(6,11,18,.7) 100%)" }} />
      {/* Slim gold hairline top edge — quiet premium accent */}
      <div className="pointer-events-none absolute top-0 inset-x-3 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(203,185,137,.4), transparent)" }} />

      <div className="relative flex flex-col-reverse gap-[7px] px-3 py-3 max-h-[210px] overflow-hidden">
        {items.map(c => (
          <div key={c.id} className="chat-row flex items-baseline gap-1.5 leading-snug">
            {c.badge && <ChatBadge type={c.badge} />}
            <span
              className="text-[12px] font-semibold tracking-tight whitespace-nowrap"
              style={{ color: nameColor(c.user) }}
            >
              {c.user}
            </span>
            <span className="text-[12px] text-white/65 font-light">
              {c.text}
            </span>
          </div>
        ))}
      </div>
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
    <div className="card-panel fade-in rounded-2xl overflow-hidden w-full max-w-[340px] mx-auto shadow-2xl shadow-black/60">

      {/* Top bar */}
      <div className="flex items-center justify-between px-6 pt-6 pb-4">
        <div className="flex items-center gap-2">
          <span className="live-dot h-[7px] w-[7px] rounded-full bg-[#ff3b3b]" />
          <span className="text-[10px] font-semibold tracking-[0.2em] text-white/85 uppercase">Live</span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="flex items-center gap-1 text-white/40">
            <Eye size={11} strokeWidth={1.75} />
          </span>
          <span className="font-mono text-[11px] text-white/70 tabular-nums"><ViewerCount /></span>
          <span className="rounded-[3px] border border-white/15 px-1.5 py-[1px] text-[9px] font-medium tracking-[0.15em] text-white/55">HD</span>
        </div>
      </div>

      {/* Minimal ring loader */}
      <div className="flex items-center justify-center py-6">
        <div className="relative h-11 w-11">
          <div className="absolute inset-0 rounded-full border border-white/10" />
          <div className={`absolute inset-0 rounded-full border border-transparent spinner-thin
            ${ready ? "border-t-[#cbb989]" : "border-t-[#cbb989]/80"}`}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`h-1 w-1 rounded-full transition-colors duration-500 ${ready ? "bg-[#cbb989]" : "bg-white/30"}`} />
          </div>
        </div>
      </div>

      {/* Status text */}
      <div className="text-center px-8 pb-1">
        <p className="text-[14px] font-medium text-white/90 tracking-tight">
          {ready ? "Entering stream…" : STATUS_STEPS[step]}
        </p>
        <p className="mt-1.5 text-[10px] text-white/35 tracking-[0.1em] uppercase">
          {ready ? "Stream loaded · Redirecting" : "Secure · Private · Encrypted"}
        </p>
      </div>

      {/* Progress line — thin, no glow */}
      <div className="px-8 mt-5">
        <div className="h-px w-full bg-white/10 overflow-hidden">
          <div
            className="h-full bg-[#cbb989] transition-all duration-75 ease-linear"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="mt-2.5 text-center text-[9px] text-white/30 tracking-[0.15em]">
          {ready ? "100% LOADED" : `${Math.round(pct)}% LOADING`}
        </p>
      </div>

      {/* Divider */}
      <div className="mx-6 mt-5 border-t border-white/[0.06]" />

      {/* Room info */}
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full border border-[#cbb989]/30 flex items-center justify-center">
            <Lock size={12} strokeWidth={1.75} className="text-[#cbb989]" />
          </div>
          <div>
            <p className="text-[12px] font-medium text-white/85 leading-tight tracking-tight">Private Room</p>
            <p className="text-[10px] text-white/35 mt-0.5 tracking-tight">Exclusive · Members Only</p>
          </div>
        </div>
        <Shield size={13} strokeWidth={1.75} className="text-white/25" />
      </div>

      {/* Join button — quiet, bordered, no gradient */}
      <div className="px-6 pb-6">
        <a
          href={AD_URL}
          className="group flex w-full items-center justify-between rounded-lg border border-[#cbb989]/40 bg-white/[0.02] px-5 py-3.5
            text-[11px] font-semibold tracking-[0.12em] uppercase text-[#e6d9b8] transition-colors hover:bg-[#cbb989]/10"
        >
          <span className="flex items-center gap-2.5">
            <Wifi size={13} strokeWidth={1.75} />
            {ready ? "Enter Stream" : "Joining broadcast…"}
          </span>
          <ArrowRight size={14} strokeWidth={1.75} className="transition-transform group-hover:translate-x-0.5" />
        </a>
        <p className="mt-3 text-center text-[9px] text-white/25 tracking-[0.15em] uppercase">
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

          {/* LEFT — Comments (desktop only) */}
          <div className="hidden lg:flex flex-col justify-end h-[440px] w-64 pb-4">
            <CommentFeed />
          </div>

          {/* CENTER — Live card */}
          <div className="flex-shrink-0 w-full max-w-[340px]">
            <LiveCard />
          </div>

          {/* RIGHT — Reactions (desktop only) */}
          <div className="hidden lg:flex flex-col justify-end h-[440px] w-20 pb-4">
            <FloatingReactions />
          </div>
        </div>
      </section>

      {/* ── MOBILE ONLY: chat overlay bottom-left, like TikTok/IG Live ── */}
      <div className="lg:hidden absolute bottom-10 left-0 z-20 px-3 pb-1"
        style={{ width: "78vw", maxWidth: 300 }}>
        <CommentFeed />
      </div>

      {/* ── MOBILE ONLY: reactions overlay bottom-right ── */}
      <div className="lg:hidden absolute bottom-12 right-3 z-20">
        <FloatingReactions />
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
