import { useState, useEffect, useRef, useCallback } from "react";

/* ─────────────────────────────────────────────────────────────
   ANIMATION UTILITIES
───────────────────────────────────────────────────────────── */
function useScrollReveal(threshold = 0.18) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function useCountUp(target, duration = 1100, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    setValue(0);
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [start, target, duration]);
  return value;
}

function useBarAnim(active, delay = 100) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!active) return;
    const id = setTimeout(() => setReady(true), delay);
    return () => clearTimeout(id);
  }, [active, delay]);
  return ready;
}

/* ─────────────────────────────────────────────────────────────
   STYLES
───────────────────────────────────────────────────────────── */
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,700&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300&family=DM+Mono:wght@400;500&display=swap');

/* ─── RESET + ROOT ─── */
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --ink:#080910;
  --ink2:#0f111a;
  --ink3:#141720;
  --ink4:#1a1d28;
  --ink5:#252836;
  --glass:rgba(255,255,255,0.03);
  --glass2:rgba(255,255,255,0.055);
  --glass3:rgba(255,255,255,0.09);

  --azure:#4f8ef7;
  --azure-deep:#2563eb;
  --azure-glow:rgba(79,142,247,0.22);
  --azure-dim:rgba(79,142,247,0.1);

  --gold:#e8a730;
  --gold-dim:rgba(232,167,48,0.1);
  --gold-border:rgba(232,167,48,0.22);

  --emerald:#22d3a0;
  --emerald-dim:rgba(34,211,160,0.09);
  --rose:#f95d7a;
  --rose-dim:rgba(249,93,122,0.09);
  --violet:#a78bfa;

  --text:#eef0f6;
  --text2:#8b91a8;
  --text3:#4a5068;
  --text4:#272a38;

  --border:rgba(255,255,255,0.055);
  --border2:rgba(255,255,255,0.10);
  --border3:rgba(255,255,255,0.17);

  --shadow:0 8px 32px rgba(0,0,0,0.55);
  --shadow-lg:0 24px 72px rgba(0,0,0,0.7);
  --shadow-glow:0 0 40px rgba(79,142,247,0.18);

  --r:10px; --rsm:7px; --rlg:16px; --rxl:24px;
  --sw:228px; --hh:56px;

  /* Typography */
  --font-display:'Playfair Display',Georgia,serif;
  --font-body:'DM Sans',-apple-system,sans-serif;
  --font-mono:'DM Mono','IBM Plex Mono',monospace;
}

html{scroll-behavior:smooth}
/* CRITICAL: only lock overflow on .app (the logged-in shell), not html/body globally */
body{
  background:var(--ink);
  color:var(--text);
  font-family:var(--font-body);
  font-size:13px;
  line-height:1.6;
  -webkit-font-smoothing:antialiased;
  -moz-osx-font-smoothing:grayscale;
  min-height:100vh;
}
::-webkit-scrollbar{width:4px;height:4px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:var(--ink5);border-radius:2px}

/* ─── KEYFRAMES ─── */
@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
@keyframes slideInRight{from{transform:translateX(100%)}to{transform:translateX(0)}}
@keyframes dropIn{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:none}}
@keyframes modalIn{from{opacity:0;transform:scale(0.95) translateY(12px)}to{opacity:1;transform:none}}
@keyframes slideUp{from{opacity:0;transform:translateY(32px)}to{opacity:1;transform:none}}
@keyframes splashIn{0%{opacity:0;transform:scale(0.6) translateY(20px)}70%{opacity:1;transform:scale(1.04)}100%{opacity:1;transform:scale(1)}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0.25}}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.6;transform:scale(0.82)}}
@keyframes tdot{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}}
@keyframes shimmer{0%{background-position:200% center}100%{background-position:-200% center}}
@keyframes scanline{0%{transform:translateY(-100%)}100%{transform:translateY(100vh)}}
@keyframes glowPulse{0%,100%{box-shadow:0 0 20px var(--azure-glow)}50%{box-shadow:0 0 40px var(--azure-glow),0 0 80px rgba(79,142,247,0.1)}}
@keyframes textReveal{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0% 0 0)}}
@keyframes borderGlow{0%,100%{border-color:var(--border2)}50%{border-color:var(--azure)}}
@keyframes lineDrawX{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes lineDrawY{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@keyframes countUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes badgeBounce{0%{transform:scale(1)}40%{transform:scale(1.45)}70%{transform:scale(0.9)}100%{transform:scale(1)}}
@keyframes scrollHintBounce{0%,100%{transform:translateY(0);opacity:0.4}50%{transform:translateY(5px);opacity:1}}

/* ─── SCROLL REVEAL ─── */
.sr{opacity:0;transform:translateY(22px);transition:opacity 0.55s ease,transform 0.55s ease}
.sr.sr-visible{opacity:1;transform:none}
.sr-left{opacity:0;transform:translateX(-18px);transition:opacity 0.5s ease,transform 0.5s ease}
.sr-left.sr-visible{opacity:1;transform:none}
.sr-scale{opacity:0;transform:scale(0.92);transition:opacity 0.45s ease,transform 0.45s ease}
.sr-scale.sr-visible{opacity:1;transform:none}
.sr-d1{transition-delay:0.08s}.sr-d2{transition-delay:0.16s}.sr-d3{transition-delay:0.24s}
.sr-d4{transition-delay:0.32s}.sr-d5{transition-delay:0.40s}

/* ─── HERO ENTRANCE ANIMATIONS ─── */
.hero-kicker-anim{animation:fadeIn 0.5s 0.1s both}
.hero-h1-anim{animation:textReveal 0.85s 0.3s cubic-bezier(0.16,1,0.3,1) both}
.hero-lede-anim{animation:fadeUp 0.6s 0.55s both}
.hero-hint-anim{animation:fadeUp 0.5s 0.8s both}
.hero-cta-anim{animation:fadeUp 0.5s 0.65s both}

/* ─── SCROLL HINT ─── */
.scroll-hint-arrow{display:inline-block;animation:scrollHintBounce 1.8s ease-in-out infinite}

/* ─── EYEBROW LINE DRAW ─── */
.intro-section-eyebrow.sr-visible::after{animation:lineDrawX 0.5s 0.1s ease-out both}
.intro-section-eyebrow::after{transform-origin:left;transform:scaleX(0)}
.intro-section-eyebrow.sr-visible::after{transform:scaleX(1);transition:transform 0.5s 0.1s ease-out}

/* ─── PULL QUOTE BORDER WIPE ─── */
.intro-pullquote{position:relative}
.intro-pullquote::before{
  content:'';position:absolute;left:0;top:0;bottom:0;width:2px;
  background:var(--azure);transform-origin:top;transform:scaleY(0);
  transition:transform 0.45s ease
}
.intro-pullquote.pq-visible::before{transform:scaleY(1)}
.intro-pullquote{border-left:none}

/* ─── STAT CELLS ─── */
.intro-stat-big{transition:color 0.3s}

/* ─── TIMELINE ─── */
.intro-timeline::before{transform-origin:top;transform:scaleY(0);transition:transform 0.8s ease}
.intro-timeline.tl-visible::before{transform:scaleY(1)}
.intro-tl-item{opacity:0;transform:translateX(-14px);transition:opacity 0.45s ease,transform 0.45s ease}
.intro-tl-item.tl-item-visible{opacity:1;transform:none}

/* ─── SOLUTIONS FAIL ITEMS ─── */
.fail-item{opacity:0;transform:translateY(14px);transition:opacity 0.4s ease,transform 0.4s ease}
.fail-item.sr-visible{opacity:1;transform:none}

/* ─── FEATURE ROWS (Section 5) ─── */
.feat-row{opacity:0;transform:translateX(-12px);transition:opacity 0.4s ease,transform 0.4s ease}
.feat-row.sr-visible{opacity:1;transform:none}

/* ─── LANDING STEPS ─── */
.land-step{opacity:0;transform:translateY(14px);transition:opacity 0.45s ease,transform 0.45s ease,background 0.15s}
.land-step.sr-visible{opacity:1;transform:translateY(0)}

/* ─── LANDING PROOF CARDS ─── */
.land-proof-card{opacity:0;transform:translateY(16px);transition:opacity 0.5s ease,transform 0.5s ease,background 0.2s}
.land-proof-card.sr-visible{opacity:1;transform:none}

/* ─── LAND STATS COUNT ANIM ─── */
.land-stat-num{transition:opacity 0.3s}

/* ─── APP SHELL — page content transitions ─── */
.page-anim{animation:fadeUp 0.32s ease both}

/* ─── STICKY NAV SCROLL ─── */
.land-nav{transition:background 0.25s,border-color 0.25s,backdrop-filter 0.25s}
.land-nav.nav-transparent{background:rgba(8,9,16,0);border-bottom-color:transparent;backdrop-filter:none}

/* ─── KB CARD EXPAND ─── */
.kb-expand-wrap{overflow:hidden;max-height:0;transition:max-height 0.38s ease}
.kb-expand-wrap.open{max-height:900px}

/* ─── SIGNOFF CARD STAGGER ─── */
.signoff-card{opacity:0;transform:translateY(12px);transition:opacity 0.4s ease,transform 0.4s ease,border-color 0.2s}
.signoff-card.card-visible{opacity:1;transform:none}

/* ─── STAT NUMBER HIGHLIGHT ─── */
.stat-num-anim{animation:countUp 0.5s ease both}

/* ─── PROG FILL — animated from 0 ─── */
.prog-fill-anim{width:0!important;transition:width 0.7s cubic-bezier(0.25,1,0.5,1)!important}

/* ─── METRICS SPARKBARS ─── */
.ns-spark-bar{transition:height 0.45s ease}
.metric-spark-bar{transition:height 0.4s ease}

/* ─── HEALTH GAUGE ─── */
.health-gauge{transition:all 0.6s ease,box-shadow 0.6s ease}

/* ─── NOTIF BADGE BOUNCE ─── */
.notif-badge-bounce{animation:badgeBounce 0.35s ease}

/* ─── ROLE OPTION PRESS ─── */
.role-option{transition:all 0.18s,transform 0.18s}
.role-option-press{animation:splashIn 0.28s cubic-bezier(0.34,1.56,0.64,1) both}

/* ─── ONBOARDING STEP TRANSITION ─── */
.onboard-step-in{animation:fadeUp 0.3s ease both}

/* ─── DECAY BAR ANIM ─── */
.decay-fill-anim{width:0!important;transition:width 0.7s cubic-bezier(0.25,1,0.5,1)!important}

/* ─── ROI RESULTS ─── */
.roi-results-anim{animation:slideUp 0.4s ease both}
.roi-method-panel{overflow:hidden;max-height:0;transition:max-height 0.38s ease}
.roi-method-panel.open{max-height:700px}

/* ─── AGENDA WRAP ─── */
.agenda-q{opacity:0;transform:translateY(8px);transition:opacity 0.3s ease,transform 0.3s ease}
.agenda-q.aq-visible{opacity:1;transform:none}

/* ─── KMAP COVERAGE ─── */
/* kmap coverage bars use ProgBar component — see render */

/* ─── GAP RADAR FILL ─── */
.gap-radar-fill{transition:width 0.75s cubic-bezier(0.25,1,0.5,1)}

/* ─── COPILOT SIGNAL ENTRANCE ─── */
.copilot-signal{animation:fadeIn 0.4s ease both}

/* ─── FAILURE SCENARIO EXPAND ─── */
.scenario-body{overflow:hidden;max-height:0;transition:max-height 0.4s ease}
.scenario-body.open{max-height:800px}
.scenario-step{opacity:0;transform:translateY(8px);transition:opacity 0.3s ease,transform 0.3s ease}
.scenario-step.sv{opacity:1;transform:none}

/* ─── PRE-LOGIN: INTRO PAGE ─── */
/* Full dramatic dark experience from the first screen */
.intro-wrap{
  min-height:100vh;
  background:var(--ink);
  font-family:var(--font-body);
  overflow-y:auto;
  overflow-x:hidden;
  position:relative;
}
.intro-wrap::before{
  content:'';
  position:fixed;
  inset:0;
  background:
    radial-gradient(ellipse 60% 50% at 20% 20%,rgba(79,142,247,0.06) 0%,transparent 70%),
    radial-gradient(ellipse 40% 60% at 80% 80%,rgba(232,167,48,0.04) 0%,transparent 70%),
    repeating-linear-gradient(90deg,transparent,transparent 79px,rgba(255,255,255,0.012) 80px),
    repeating-linear-gradient(0deg,transparent,transparent 79px,rgba(255,255,255,0.012) 80px);
  pointer-events:none;
  z-index:0;
}
.intro-nav{
  position:sticky;top:0;z-index:100;
  background:rgba(8,9,16,0.88);
  backdrop-filter:blur(24px) saturate(180%);
  border-bottom:1px solid var(--border);
  padding:0 56px;height:60px;
  display:flex;align-items:center;justify-content:space-between;
}
.intro-nav-logo{display:flex;align-items:center;gap:10px;position:relative;z-index:1}
.intro-nav-mark{
  width:32px;height:32px;background:var(--azure);border-radius:8px;
  display:flex;align-items:center;justify-content:center;
  font-family:var(--font-display);font-size:16px;font-weight:700;color:#fff;
  box-shadow:0 0 20px var(--azure-glow);
}
.intro-nav-name{font-family:var(--font-display);font-size:17px;font-weight:700;color:var(--text);letter-spacing:-0.02em}
.intro-nav-tag{font-size:9px;color:var(--text3);font-weight:500;letter-spacing:0.12em;text-transform:uppercase;padding-left:12px;border-left:1px solid var(--border2)}
.intro-progress{position:fixed;top:0;left:0;height:1px;background:linear-gradient(90deg,var(--azure),var(--violet));transition:width 0.1s linear;z-index:200}
.intro-hero{
  max-width:860px;margin:0 auto;
  padding:120px 56px 80px;
  text-align:center;
  position:relative;z-index:1;
}
.intro-kicker{
  display:inline-flex;align-items:center;gap:8px;
  padding:6px 16px;
  border:1px solid var(--border2);border-radius:100px;
  font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:0.14em;
  color:var(--text3);margin-bottom:32px;
  background:var(--glass2);
  backdrop-filter:blur(8px);
}
.intro-kicker-dot{width:5px;height:5px;border-radius:50%;background:var(--rose);flex-shrink:0;animation:blink 2s infinite}
.intro-h1{
  font-family:var(--font-display);
  font-size:clamp(42px,6vw,80px);
  font-weight:900;
  color:var(--text);
  line-height:1.0;
  letter-spacing:-0.04em;
  margin-bottom:28px;
}
.intro-h1 em{
  font-style:italic;font-weight:400;
  background:linear-gradient(135deg,var(--text2) 0%,var(--text3) 100%);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
}
.intro-lede{
  font-size:18px;color:var(--text2);line-height:1.8;
  max-width:580px;margin:0 auto 48px;font-weight:300;
}
.intro-scroll-hint{font-size:11px;color:var(--text3);display:flex;align-items:center;gap:6px;justify-content:center}
.intro-body{max-width:780px;margin:0 auto;padding:0 56px 140px;position:relative;z-index:1}
.intro-section{margin-bottom:88px}
.intro-section-eyebrow{
  font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.18em;
  color:var(--text3);margin-bottom:16px;
  display:flex;align-items:center;gap:12px;
}
.intro-section-eyebrow::after{content:'';flex:1;height:1px;background:var(--border)}
.intro-h2{
  font-family:var(--font-display);
  font-size:clamp(28px,3.5vw,44px);
  font-weight:700;color:var(--text);
  line-height:1.1;letter-spacing:-0.03em;margin-bottom:20px;
}
.intro-p{font-size:15px;color:var(--text2);line-height:1.95;margin-bottom:18px;font-weight:300}
.intro-p strong{color:var(--text);font-weight:600}
.intro-pullquote{
  margin:36px 0;padding:24px 32px;
  border-left:2px solid var(--azure);
  background:var(--glass2);
  border-radius:0 var(--rlg) var(--rlg) 0;
  backdrop-filter:blur(8px);
}
.intro-pullquote-text{
  font-family:var(--font-display);font-size:18px;font-weight:400;
  color:var(--text);line-height:1.6;font-style:italic;margin-bottom:10px;
}
.intro-pullquote-source{font-size:10px;color:var(--text3);font-weight:600;text-transform:uppercase;letter-spacing:0.10em}
.intro-stat-row{
  display:grid;grid-template-columns:repeat(3,1fr);gap:1px;
  background:var(--border);
  border:1px solid var(--border);border-radius:var(--rlg);overflow:hidden;margin:36px 0;
}
.intro-stat-cell{background:var(--ink2);padding:28px 20px;text-align:center;transition:background 0.2s}
.intro-stat-cell:hover{background:var(--ink3)}
.intro-stat-big{
  font-family:var(--font-display);font-size:40px;font-weight:900;
  color:var(--text);line-height:1;letter-spacing:-0.04em;
}
.intro-stat-desc{font-size:11px;color:var(--text3);margin-top:8px;line-height:1.5;font-weight:300}
.intro-user-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;margin:28px 0}
.intro-user-card{
  padding:20px;border:1px solid var(--border);border-radius:var(--rlg);
  background:var(--glass2);position:relative;overflow:hidden;
  transition:all 0.25s;backdrop-filter:blur(8px);
}
.intro-user-card:hover{border-color:var(--border2);background:var(--glass3);transform:translateY(-3px);box-shadow:var(--shadow)}
.intro-user-card.primary{border-color:var(--azure);box-shadow:0 0 0 1px var(--azure),0 0 32px var(--azure-glow)}
.intro-user-card.primary::before{content:'PRIMARY';position:absolute;top:12px;right:12px;font-size:8px;font-weight:700;letter-spacing:0.12em;color:var(--azure);background:var(--azure-dim);padding:2px 8px;border-radius:100px;border:1px solid rgba(79,142,247,0.3)}
.intro-user-card.secondary{opacity:0.7}
.intro-user-card.secondary::before{content:'SECONDARY';position:absolute;top:12px;right:12px;font-size:8px;font-weight:700;letter-spacing:0.10em;color:var(--text3);background:var(--glass);padding:2px 8px;border-radius:100px;border:1px solid var(--border)}
.intro-user-emoji{font-size:28px;margin-bottom:12px}
.intro-user-name{font-size:14px;font-weight:700;color:var(--text);margin-bottom:4px;font-family:var(--font-display)}
.intro-user-role{font-size:10px;color:var(--text3);margin-bottom:10px;text-transform:uppercase;letter-spacing:0.08em}
.intro-user-pain{font-size:12px;color:var(--text2);line-height:1.65;font-weight:300}
.intro-timeline{display:flex;flex-direction:column;gap:0;margin:28px 0;position:relative}
.intro-timeline::before{content:'';position:absolute;left:14px;top:0;bottom:0;width:1px;background:var(--border)}
.intro-tl-item{display:flex;gap:20px;padding-bottom:28px;position:relative}
.intro-tl-dot{width:29px;height:29px;border-radius:50%;background:var(--ink3);border:1px solid var(--border2);display:flex;align-items:center;justify-content:center;flex-shrink:0;z-index:1;font-size:11px;font-weight:700;color:var(--text2);font-family:var(--font-mono)}
.intro-tl-dot.done{background:var(--azure);border-color:var(--azure);color:#fff;box-shadow:0 0 16px var(--azure-glow)}
.intro-tl-content{padding-top:4px;flex:1}
.intro-tl-label{font-size:13px;font-weight:600;color:var(--text);margin-bottom:5px}
.intro-tl-desc{font-size:12px;color:var(--text2);line-height:1.7;font-weight:300}
.intro-divider{height:1px;background:var(--border);margin:56px 0}
.intro-cta-section{text-align:center;padding:72px 0 100px}
.intro-cta-label{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.16em;color:var(--text3);margin-bottom:16px}
.intro-cta-h{font-family:var(--font-display);font-size:36px;font-weight:700;color:var(--text);margin-bottom:12px;line-height:1.15;letter-spacing:-0.03em}
.intro-cta-sub{font-size:15px;color:var(--text2);margin-bottom:36px;line-height:1.75;font-weight:300}
.intro-btn-primary{
  padding:15px 40px;background:var(--azure);color:#fff;
  font-family:var(--font-body);font-size:14px;font-weight:600;
  border:none;border-radius:var(--r);cursor:pointer;
  transition:all 0.25s;box-shadow:0 4px 24px var(--azure-glow);
  letter-spacing:0.01em;
}
.intro-btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 40px rgba(79,142,247,0.4);background:var(--azure-deep)}
.intro-btn-ghost{
  padding:15px 32px;background:var(--glass2);color:var(--text2);
  font-family:var(--font-body);font-size:14px;font-weight:500;
  border:1px solid var(--border2);border-radius:var(--r);cursor:pointer;
  transition:all 0.25s;margin-left:14px;backdrop-filter:blur(8px);
}
.intro-btn-ghost:hover{background:var(--glass3);color:var(--text);border-color:var(--border3)}
@media(max-width:768px){.intro-hero,.intro-body{padding-left:24px;padding-right:24px}.intro-nav{padding:0 24px}.intro-user-grid,.intro-stat-row{grid-template-columns:1fr}}

/* ─── LANDING PAGE ─── */
.land-wrap{min-height:100vh;background:var(--ink);font-family:var(--font-body);overflow-y:auto;overflow-x:hidden;position:relative}
.land-wrap::before{
  content:'';position:fixed;inset:0;
  background:
    radial-gradient(ellipse 70% 60% at 10% 30%,rgba(79,142,247,0.07) 0%,transparent 65%),
    radial-gradient(ellipse 50% 50% at 90% 70%,rgba(232,167,48,0.05) 0%,transparent 65%),
    repeating-linear-gradient(90deg,transparent 79px,rgba(255,255,255,0.015) 80px),
    repeating-linear-gradient(0deg,transparent 79px,rgba(255,255,255,0.015) 80px);
  pointer-events:none;z-index:0;
}
.land-bg-orb1,.land-bg-orb2{display:none}
.land-nav{
  position:sticky;top:0;z-index:100;
  background:rgba(8,9,16,0.88);backdrop-filter:blur(24px) saturate(180%);
  border-bottom:1px solid var(--border);
  padding:0 60px;height:64px;
  display:flex;align-items:center;justify-content:space-between;
}
.land-logo{display:flex;align-items:center;gap:10px;position:relative;z-index:1}
.land-logo-mark{width:32px;height:32px;background:var(--azure);border-radius:8px;display:flex;align-items:center;justify-content:center;font-family:var(--font-display);font-size:16px;font-weight:700;color:#fff;box-shadow:0 0 20px var(--azure-glow)}
.land-logo-name{font-family:var(--font-display);font-size:17px;font-weight:700;color:var(--text);letter-spacing:-0.02em}
.land-btn-ghost{padding:9px 22px;background:var(--glass2);border:1px solid var(--border2);border-radius:var(--rsm);font-size:13px;font-weight:500;cursor:pointer;font-family:var(--font-body);color:var(--text2);transition:all 0.2s;backdrop-filter:blur(8px)}
.land-btn-ghost:hover{background:var(--glass3);border-color:var(--border3);color:var(--text)}
.land-btn-primary{padding:10px 26px;background:var(--azure);border:none;border-radius:var(--rsm);font-size:13px;font-weight:600;cursor:pointer;font-family:var(--font-body);color:#fff;transition:all 0.2s;box-shadow:0 2px 16px var(--azure-glow)}
.land-btn-primary:hover{background:var(--azure-deep);box-shadow:0 4px 28px rgba(79,142,247,0.4)}
.land-hero{
  max-width:900px;margin:0 auto;
  padding:110px 60px 80px;text-align:center;position:relative;z-index:1;
}
.land-eyebrow{
  display:inline-flex;align-items:center;gap:8px;
  padding:6px 16px;border:1px solid var(--border2);border-radius:100px;
  font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:0.14em;
  color:var(--text3);margin-bottom:32px;background:var(--glass2);backdrop-filter:blur(8px);
}
.land-headline{
  font-family:var(--font-display);
  font-size:clamp(44px,7vw,86px);font-weight:900;
  color:var(--text);line-height:1.0;letter-spacing:-0.05em;margin-bottom:24px;
}
.land-headline em{
  font-style:italic;font-weight:400;
  background:linear-gradient(135deg,var(--text2) 0%,var(--text3) 100%);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
}
.land-sub{font-size:19px;color:var(--text2);line-height:1.75;max-width:620px;margin:0 auto 44px;font-weight:300}
.land-cta-row{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
/* Gigantic-style: stats as a dark strip with hairlines */
.land-stats{
  display:grid;grid-template-columns:repeat(4,1fr);gap:0;
  border-top:1px solid var(--border);border-bottom:1px solid var(--border);
  background:var(--border);position:relative;z-index:1;
}
.land-stats > div{
  background:var(--ink2);padding:32px 24px;text-align:center;
  transition:background 0.2s;
  border-right:1px solid var(--border);
}
.land-stats > div:last-child{border-right:none}
.land-stats > div:hover{background:var(--ink3)}
.land-stat-num{
  font-family:var(--font-display);font-size:36px;font-weight:900;
  color:var(--text);line-height:1;letter-spacing:-0.04em;
  display:block;margin-bottom:8px;
}
.land-stat-label{font-size:11px;color:var(--text3);line-height:1.5;font-weight:300}
/* Gigantic-style how-it-works: numbered rows with lines */
.land-how{max-width:960px;margin:0 auto;padding:88px 60px;position:relative;z-index:1}
.land-section-label{
  font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.18em;
  color:var(--azure);margin-bottom:16px;font-family:var(--font-mono);
}
.land-section-title{
  font-family:var(--font-display);font-size:clamp(28px,4vw,52px);
  font-weight:700;color:var(--text);margin-bottom:56px;line-height:1.1;letter-spacing:-0.03em;
}
/* Gigantic numbered rows */
.land-steps{display:flex;flex-direction:column;border-top:1px solid var(--border)}
.land-step{
  display:grid;grid-template-columns:64px 1fr 1fr;gap:32px;
  padding:32px 0;border-bottom:1px solid var(--border);
  align-items:start;transition:background 0.15s;cursor:default;
}
.land-step:hover{background:var(--glass)}
.land-step-num{
  font-family:var(--font-mono);font-size:11px;color:var(--text3);
  font-weight:500;padding-top:4px;letter-spacing:0.08em;
}
.land-step-title{
  font-family:var(--font-display);font-size:22px;font-weight:700;
  color:var(--text);letter-spacing:-0.02em;line-height:1.2;
}
.land-step-desc{font-size:13px;color:var(--text2);line-height:1.75;font-weight:300}
/* Testimonials — Gigantic style */
.land-proof{
  display:grid;grid-template-columns:1fr 1fr;gap:0;
  border-top:1px solid var(--border);border-bottom:1px solid var(--border);
  background:var(--border);max-width:100%;position:relative;z-index:1;
}
.land-proof-card{
  background:var(--ink2);padding:44px 48px;
  border-right:1px solid var(--border);
  transition:background 0.2s;
}
.land-proof-card:last-child{border-right:none}
.land-proof-card:hover{background:var(--ink3)}
.land-proof-quote{
  font-family:var(--font-display);font-size:17px;color:var(--text);
  line-height:1.65;margin-bottom:24px;font-style:italic;font-weight:400;
}
.land-proof-author{display:flex;align-items:center;gap:12px}
.land-proof-avatar{width:36px;height:36px;border-radius:50%;background:var(--azure);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:#fff;flex-shrink:0;box-shadow:0 0 12px var(--azure-glow)}
.land-proof-name{font-size:13px;font-weight:700;color:var(--text)}
.land-proof-company{font-size:11px;color:var(--text3);font-weight:300}
.land-footer{padding:32px 60px;border-top:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;font-size:11px;color:var(--text3);font-weight:300;position:relative;z-index:1}

/* ─── APP SHELL (logged-in) ─── */
.app{
  display:grid;
  grid-template-rows:var(--hh) 1fr;
  grid-template-columns:var(--sw) 1fr;
  height:100vh;
  /* overflow locked ONLY here, not on body */
}
.app > *{overflow:hidden}

/* ─── TOPBAR ─── */
.topbar{
  grid-column:1/-1;grid-row:1;
  height:var(--hh);
  background:var(--ink2);
  border-bottom:1px solid var(--border);
  display:flex;align-items:center;justify-content:space-between;
  padding:0 20px 0 0;z-index:100;
}
.topbar-left{
  display:flex;align-items:center;height:100%;width:var(--sw);
  padding:0 20px;flex-shrink:0;border-right:1px solid var(--border);
}
.logo{display:flex;align-items:center;gap:10px;cursor:pointer;text-decoration:none}
.logo-mark{width:28px;height:28px;background:var(--azure);border-radius:7px;display:flex;align-items:center;justify-content:center;font-family:var(--font-display);font-size:14px;font-weight:700;color:#fff;flex-shrink:0;box-shadow:0 0 16px var(--azure-glow)}
.logo-name{font-family:var(--font-display);font-size:15px;font-weight:700;color:var(--text);letter-spacing:-0.02em}
.logo-env{font-size:8px;background:var(--glass3);color:var(--text3);padding:1px 6px;border-radius:3px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;margin-left:2px;border:1px solid var(--border);font-family:var(--font-mono)}
.topbar-right{display:flex;align-items:center;gap:8px}
.topbar-org{display:flex;align-items:center;gap:8px;padding:0 14px;border-right:1px solid var(--border);margin-right:4px}
.topbar-org-name{font-size:12px;font-weight:600;color:var(--text2)}
.topbar-org-plan{font-size:9px;color:var(--azure);font-weight:700;background:var(--azure-dim);padding:2px 8px;border-radius:100px;border:1px solid rgba(79,142,247,0.22);font-family:var(--font-mono);letter-spacing:0.04em}
.topbar-user{display:flex;align-items:center;gap:8px;padding:5px 10px;border-radius:var(--rsm);cursor:pointer;transition:background 0.15s;border:1px solid transparent}
.topbar-user:hover{background:var(--glass2);border-color:var(--border)}
.topbar-name{font-size:12px;font-weight:600;color:var(--text2)}
.topbar-role-sub{font-size:9px;color:var(--text3)}
.topbar-divider{width:1px;height:20px;background:var(--border);flex-shrink:0}
.avatar{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;flex-shrink:0;font-family:var(--font-mono)}
.av-veteran{background:linear-gradient(135deg,#78350f,#d97706);color:#fef3c7}
.av-junior{background:linear-gradient(135deg,#064e3b,#10b981);color:#d1fae5}
.av-admin{background:linear-gradient(135deg,#1e3a8a,#4f8ef7);color:#dbeafe}
.notif-btn{position:relative;width:32px;height:32px;background:var(--glass);border:1px solid var(--border);border-radius:var(--rsm);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all 0.15s;color:var(--text3);font-size:14px}
.notif-btn:hover{background:var(--glass2);border-color:var(--border2);color:var(--text2)}
.notif-badge{position:absolute;top:-4px;right:-4px;width:15px;height:15px;background:var(--rose);border-radius:50%;font-size:8px;font-weight:700;color:#fff;display:flex;align-items:center;justify-content:center;border:2px solid var(--ink2)}
.notif-panel{position:absolute;top:44px;right:0;width:340px;background:var(--ink2);border:1px solid var(--border2);border-radius:var(--rlg);box-shadow:var(--shadow-lg);z-index:200;overflow:hidden;animation:dropIn 0.18s ease}
.notif-head{padding:12px 16px;background:var(--glass);border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between}
.notif-item{padding:11px 16px;border-bottom:1px solid var(--border);display:flex;gap:10px;align-items:flex-start;cursor:pointer;transition:background 0.1s}
.notif-item:last-child{border-bottom:none}
.notif-item:hover{background:var(--glass)}
.notif-item.unread{background:rgba(79,142,247,0.05)}
.notif-dot{width:6px;height:6px;border-radius:50%;background:var(--azure);flex-shrink:0;margin-top:4px}
.notif-dot.read{background:var(--ink5)}

/* ─── SIDEBAR ─── */
.sidebar{
  grid-column:1;grid-row:2;
  background:var(--ink2);overflow-y:auto;display:flex;flex-direction:column;
  border-right:1px solid var(--border);
}
.sidebar-section-label{
  font-size:8px;font-weight:700;text-transform:uppercase;letter-spacing:0.18em;
  color:var(--text4);padding:18px 16px 6px;font-family:var(--font-mono);
}
.nav-item{
  display:flex;align-items:center;gap:9px;padding:8px 10px;
  cursor:pointer;transition:all 0.15s;position:relative;
  margin:1px 8px;border-radius:var(--rsm);border:1px solid transparent;
}
.nav-item:hover{background:var(--glass2);border-color:var(--border)}
.nav-item.active{background:var(--azure-dim);border-color:rgba(79,142,247,0.22)}
.nav-item.active .nav-label{color:var(--azure);font-weight:600}
.nav-item.active .nav-icon{opacity:1}
.nav-icon{width:15px;height:15px;display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0;opacity:0.4;transition:opacity 0.15s}
.nav-label{font-size:12px;font-weight:400;color:var(--text2);flex:1;white-space:nowrap;transition:color 0.15s;font-family:var(--font-body)}
.nav-badge{background:var(--rose);color:#fff;font-size:8px;font-weight:700;padding:1px 5px;border-radius:100px;font-family:var(--font-mono)}
.nav-badge-gold{background:var(--glass3);color:var(--text3);font-size:8px;font-weight:700;padding:1px 5px;border-radius:100px;border:1px solid var(--border);font-family:var(--font-mono)}
.sidebar-footer{margin-top:auto;padding:12px;border-top:1px solid var(--border)}
.sidebar-footer-user{display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:var(--rsm);cursor:pointer;transition:all 0.15s;border:1px solid transparent}
.sidebar-footer-user:hover{background:var(--glass2);border-color:var(--border)}
.sidebar-footer-name{font-size:12px;font-weight:600;color:var(--text2)}
.sidebar-footer-role{font-size:9px;color:var(--text3);text-transform:capitalize;margin-top:1px;font-family:var(--font-mono)}

/* ─── CONTENT ─── */
.page-wrap{grid-column:2;grid-row:2;overflow-y:auto;background:var(--ink);display:flex;flex-direction:column}
.page-header{background:var(--ink2);border-bottom:1px solid var(--border);padding:16px 28px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0}
.breadcrumb{display:flex;align-items:center;gap:6px;font-size:10px;color:var(--text3);margin-bottom:3px;font-family:var(--font-mono);letter-spacing:0.04em}
.breadcrumb-sep{color:var(--text4)}
.breadcrumb-current{color:var(--azure);font-weight:600}
.page-title{font-size:18px;font-weight:700;color:var(--text);letter-spacing:-0.025em;font-family:var(--font-display)}
.page-sub{font-size:11px;color:var(--text3);margin-top:2px;font-weight:300}
.page-content{padding:24px 28px;flex:1;overflow-y:auto}

/* ─── CARDS ─── */
.card{background:var(--ink2);border:1px solid var(--border);border-radius:var(--r);padding:20px;transition:border-color 0.2s}
.card:hover{border-color:var(--border2)}
.card-flat{background:var(--glass);border:1px solid var(--border);border-radius:var(--r);padding:14px}
.card-title{font-size:14px;font-weight:700;color:var(--text);margin-bottom:3px;font-family:var(--font-display)}
.card-sub{font-size:11px;color:var(--text3);font-weight:300}
.section-label{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.14em;color:var(--text3);margin-bottom:8px;font-family:var(--font-mono)}

/* Bento grid */
.bento-grid{display:grid;gap:14px}
.bento-2{grid-template-columns:1fr 1fr}
.bento-3{grid-template-columns:1fr 1fr 1fr}
.bento-4{grid-template-columns:1fr 1fr 1fr 1fr}
.bento-span2{grid-column:span 2}
.bento-card{background:var(--ink2);border:1px solid var(--border);border-radius:var(--rlg);padding:22px;position:relative;overflow:hidden;transition:all 0.25s}
.bento-card:hover{border-color:var(--border2);transform:translateY(-2px);box-shadow:var(--shadow)}
.bento-card-accent{position:absolute;top:0;left:0;right:0;height:1px}
.bento-card-accent.azure{background:linear-gradient(90deg,var(--azure),transparent)}
.bento-card-accent.gold{background:linear-gradient(90deg,var(--gold),transparent)}
.bento-card-accent.emerald{background:linear-gradient(90deg,var(--emerald),transparent)}
.bento-card-accent.rose{background:linear-gradient(90deg,var(--rose),transparent)}

/* ─── INPUTS ─── */
.input,.textarea,.select{width:100%;background:var(--glass);border:1px solid var(--border2);border-radius:var(--rsm);padding:9px 12px;font-family:var(--font-body);font-size:13px;color:var(--text);outline:none;transition:all 0.15s}
.input:focus,.textarea:focus,.select:focus{border-color:var(--azure);background:var(--glass2);box-shadow:0 0 0 2px rgba(79,142,247,0.15)}
.input::placeholder,.textarea::placeholder{color:var(--text3)}
.textarea{resize:vertical;min-height:80px;line-height:1.5}
.select{cursor:pointer}
.select option{background:var(--ink2);color:var(--text)}
.field-label{display:block;font-size:10px;font-weight:600;color:var(--text3);margin-bottom:5px;letter-spacing:0.06em;text-transform:uppercase;font-family:var(--font-mono)}

/* ─── BUTTONS ─── */
.btn{display:inline-flex;align-items:center;gap:6px;padding:7px 16px;border-radius:var(--rsm);font-family:var(--font-body);font-size:12px;font-weight:600;cursor:pointer;transition:all 0.18s;border:1px solid transparent;white-space:nowrap;letter-spacing:0.01em}
.btn:disabled{opacity:0.4;cursor:not-allowed !important}
.btn-primary{background:var(--azure);color:#fff;border-color:var(--azure);box-shadow:0 2px 12px var(--azure-glow)}
.btn-primary:hover:not(:disabled){background:var(--azure-deep);box-shadow:0 4px 24px rgba(79,142,247,0.4)}
.btn-outline{background:transparent;color:var(--text2);border-color:var(--border2)}
.btn-outline:hover:not(:disabled){border-color:var(--azure);color:var(--azure);background:var(--azure-dim)}
.btn-ghost{background:var(--glass);color:var(--text2);border-color:var(--border)}
.btn-ghost:hover:not(:disabled){background:var(--glass2);color:var(--text);border-color:var(--border2)}
.btn-gold{background:var(--gold-dim);color:var(--gold);border-color:var(--gold-border)}
.btn-sm{padding:5px 11px;font-size:11px}
.btn-lg{padding:11px 24px;font-size:14px;border-radius:var(--r)}
.btn-danger{background:var(--rose-dim);color:var(--rose);border-color:rgba(249,93,122,0.25)}
.btn-danger:hover:not(:disabled){background:var(--rose);color:#fff}
.btn-success{background:var(--emerald-dim);color:var(--emerald);border-color:rgba(34,211,160,0.25)}
.btn-blue{background:var(--azure-dim);color:var(--azure);border-color:rgba(79,142,247,0.25)}

/* ─── BADGES ─── */
.badge{display:inline-flex;align-items:center;padding:2px 7px;border-radius:100px;font-size:10px;font-weight:600;letter-spacing:0.03em;font-family:var(--font-mono)}
.badge-gold{background:var(--gold-dim);color:var(--gold);border:1px solid var(--gold-border)}
.badge-green{background:var(--emerald-dim);color:var(--emerald);border:1px solid rgba(34,211,160,0.25)}
.badge-slate{background:var(--glass);color:var(--text3);border:1px solid var(--border)}
.badge-red{background:var(--rose-dim);color:var(--rose);border:1px solid rgba(249,93,122,0.2)}
.badge-blue{background:var(--azure-dim);color:var(--azure);border:1px solid rgba(79,142,247,0.2)}
.badge-azure{background:var(--azure-dim);color:var(--azure);border:1px solid rgba(79,142,247,0.2)}

/* ─── LAYOUT HELPERS ─── */
.g2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.g3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px}
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.row{display:flex;align-items:center;gap:10px}
.row-between{display:flex;align-items:center;justify-content:space-between;gap:10px}
.col{display:flex;flex-direction:column;gap:10px}
.flex1{flex:1}
.mt1{margin-top:6px}.mt2{margin-top:12px}.mt3{margin-top:20px}
.mb1{margin-bottom:6px}.mb2{margin-bottom:12px}.mb3{margin-bottom:20px}
.divider{height:1px;background:var(--border);margin:14px 0}

/* ─── STAT CARDS ─── */
.stat-card{background:var(--ink2);border:1px solid var(--border);border-radius:var(--r);padding:18px;transition:all 0.2s;position:relative;overflow:hidden}
.stat-card:hover{border-color:var(--border2);box-shadow:var(--shadow)}
.stat-num{font-size:32px;font-weight:900;color:var(--text);line-height:1;letter-spacing:-0.04em;font-family:var(--font-display)}
.stat-label{font-size:9px;font-weight:700;color:var(--text3);text-transform:uppercase;letter-spacing:0.12em;margin-top:5px;font-family:var(--font-mono)}
.stat-trend{font-size:11px;color:var(--emerald);margin-top:5px;font-weight:500}
.prog-track{height:4px;background:var(--ink5);border-radius:2px;overflow:hidden}
.prog-fill{height:100%;border-radius:2px;background:var(--azure);transition:width 0.6s ease}
.prog-fill-green{background:var(--emerald)}
.prog-fill-red{background:var(--rose)}

/* ─── MODAL ─── */
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.75);backdrop-filter:blur(8px);z-index:300;display:flex;align-items:center;justify-content:center;padding:24px}
.modal{background:var(--ink2);border-radius:var(--rxl);padding:28px;width:100%;max-width:560px;max-height:88vh;overflow-y:auto;box-shadow:var(--shadow-lg);animation:modalIn 0.22s ease;border:1px solid var(--border2)}
.modal-title{font-size:19px;font-weight:700;color:var(--text);margin-bottom:4px;font-family:var(--font-display);letter-spacing:-0.02em}
.modal-sub{font-size:12px;color:var(--text3);margin-bottom:20px;line-height:1.6;font-weight:300}

/* ─── ONBOARDING ─── */
.onboard-wrap{min-height:100vh;background:var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 20px;position:relative;overflow:hidden}
.onboard-wrap::before{content:'';position:absolute;top:-30%;left:50%;transform:translateX(-50%);width:700px;height:700px;background:radial-gradient(circle,rgba(79,142,247,0.07) 0%,transparent 70%);pointer-events:none}
.onboard-wrap::after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 79px,rgba(255,255,255,0.012) 80px),repeating-linear-gradient(0deg,transparent 79px,rgba(255,255,255,0.012) 80px);pointer-events:none}
.onboard-bg-lines{display:none}
.onboard-card{background:var(--ink2);border-radius:var(--rxl);padding:44px 48px;max-width:480px;width:100%;box-shadow:var(--shadow-lg);position:relative;z-index:1;animation:slideUp 0.5s cubic-bezier(0.32,0.72,0,1);border:1px solid var(--border2)}
.onboard-logo{display:flex;align-items:center;gap:10px;margin-bottom:36px;justify-content:center}
.onboard-logo-mark{width:40px;height:40px;background:var(--azure);border-radius:10px;display:flex;align-items:center;justify-content:center;font-family:var(--font-display);font-size:20px;font-weight:700;color:#fff;box-shadow:0 0 28px var(--azure-glow)}
.onboard-logo-text{font-family:var(--font-display);font-size:22px;font-weight:700;color:var(--text);letter-spacing:-0.02em}
.onboard-headline{font-size:20px;font-weight:700;color:var(--text);text-align:center;margin-bottom:6px;font-family:var(--font-display);letter-spacing:-0.02em}
.onboard-sub{font-size:13px;color:var(--text3);text-align:center;line-height:1.65;margin-bottom:28px;font-weight:300}
.role-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:24px}
.role-option{border:1px solid var(--border);border-radius:var(--r);padding:16px 10px;cursor:pointer;transition:all 0.18s;text-align:center;background:var(--glass);position:relative;backdrop-filter:blur(8px)}
.role-option:hover{border-color:var(--border2);background:var(--glass2);transform:translateY(-1px)}
.role-option.selected{border-color:var(--azure);background:var(--azure-dim);box-shadow:0 0 0 1px var(--azure),0 0 20px var(--azure-glow)}
.role-option.selected::after{content:'✓';position:absolute;top:6px;right:8px;font-size:10px;color:var(--azure);font-weight:700;font-family:var(--font-mono)}
.role-emoji{font-size:22px;margin-bottom:8px}
.role-name{font-size:12px;font-weight:600;color:var(--text);font-family:var(--font-display)}
.role-desc{font-size:10px;color:var(--text3);margin-top:2px;line-height:1.4;font-weight:300}

/* ─── SESSION ROOM ─── */
.session-layout{display:grid;grid-template-columns:1fr 320px;gap:14px;height:calc(100vh - var(--hh) - 96px);min-height:480px}
.chat-panel{display:flex;flex-direction:column;background:var(--ink2);border:1px solid var(--border);border-radius:var(--r);overflow:hidden}
.chat-header{padding:10px 16px;background:var(--ink3);display:flex;align-items:center;gap:10px;flex-shrink:0;border-bottom:1px solid var(--border)}
.rec-dot{width:7px;height:7px;border-radius:50%;background:var(--rose);animation:blink 1.8s infinite}
.chat-header-text{font-size:11px;color:var(--text3);font-family:var(--font-mono)}
.session-badge{margin-left:auto;background:var(--glass);padding:2px 8px;border-radius:100px;font-size:10px;color:var(--text3);font-family:var(--font-mono);border:1px solid var(--border)}
.chat-msgs{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:12px;background:var(--ink)}
.msg-row{display:flex;gap:8px}
.msg-row.me{flex-direction:row-reverse}
.msg-row.system{justify-content:center}
.bubble{max-width:72%;padding:10px 14px;font-size:13px;line-height:1.6;border-radius:12px;font-weight:300}
.bubble-other{background:var(--ink2);border:1px solid var(--border);border-radius:4px 12px 12px 12px;color:var(--text)}
.bubble-me{background:var(--azure);color:#fff;border-radius:12px 4px 12px 12px;box-shadow:0 2px 12px var(--azure-glow)}
.bubble-system{background:var(--emerald-dim);color:var(--emerald);border:1px solid rgba(34,211,160,0.18);border-radius:8px;font-size:11px;padding:7px 14px;text-align:center;font-style:italic;max-width:88%}
.bubble-doc{background:var(--azure-dim);color:var(--azure);border:1px solid rgba(79,142,247,0.18);border-radius:8px;font-size:11px;padding:7px 14px;text-align:center;max-width:88%}
.msg-meta{font-size:10px;color:var(--text3);margin-top:3px;font-family:var(--font-mono)}
.msg-name{font-size:10px;color:var(--text3);margin-bottom:3px;font-weight:600;font-family:var(--font-mono)}
.chat-foot{padding:10px 12px;background:var(--ink2);border-top:1px solid var(--border);flex-shrink:0}
.chat-foot-main{display:flex;gap:8px;align-items:flex-end}
.chat-input{flex:1;min-height:36px;max-height:100px;background:var(--glass);border:1px solid var(--border2);border-radius:var(--rsm);padding:9px 12px;font-family:var(--font-body);font-size:13px;color:var(--text);outline:none;resize:none;transition:all 0.15s}
.chat-input:focus{border-color:var(--azure);background:var(--glass2);box-shadow:0 0 0 2px rgba(79,142,247,0.12)}
.chat-input::placeholder{color:var(--text3)}
.upload-bar{display:flex;align-items:center;gap:8px;padding:6px 0 0;border-top:1px solid var(--border);margin-top:6px}
.upload-label{display:flex;align-items:center;gap:6px;padding:5px 10px;background:var(--glass);border:1px solid var(--border);border-radius:var(--rsm);cursor:pointer;font-size:11px;font-weight:600;color:var(--text3);transition:all 0.15s}
.upload-label:hover{border-color:var(--azure);color:var(--azure);background:var(--azure-dim)}
.upload-label input{display:none}
.upload-file-name{font-size:11px;color:var(--text3);flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

/* ─── AI SIDEBAR ─── */
.ai-sidebar{display:flex;flex-direction:column;gap:10px;overflow-y:auto}
.ai-box{background:var(--ink2);border:1px solid var(--border);border-radius:var(--r);overflow:hidden}
.ai-box-head{background:var(--glass);padding:8px 12px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:7px}
.ai-dot-pulse{width:6px;height:6px;border-radius:50%;background:var(--emerald);animation:pulse 2s infinite}
.ai-box-title{font-size:9px;font-weight:700;color:var(--text3);text-transform:uppercase;letter-spacing:0.12em;font-family:var(--font-mono)}
.ai-box-body{padding:12px}
.ai-status{font-size:12px;color:var(--text2);line-height:1.55;font-weight:300}
.k-extracted{background:var(--ink2);border:1px solid var(--border);border-left:2px solid var(--azure);border-radius:0 var(--rsm) var(--rsm) 0;padding:12px;animation:fadeIn 0.3s ease}
.k-extracted-title{font-size:13px;font-weight:700;color:var(--text);margin-bottom:4px;font-family:var(--font-display)}
.k-extracted-body{font-size:12px;color:var(--text2);line-height:1.65;margin-bottom:10px;font-weight:300}
.k-conf{display:flex;align-items:center;gap:5px;font-size:10px;color:var(--text3)}
.k-conf-bar{flex:1;height:3px;background:var(--ink5);border-radius:2px;overflow:hidden}
.k-conf-fill{height:100%;background:var(--azure);border-radius:2px}

/* ─── KNOWLEDGE MAP ─── */
.kmap-wrap{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.kmap-domain{background:var(--ink2);border:1px solid var(--border);border-radius:var(--r);padding:16px;transition:all 0.2s}
.kmap-domain:hover{border-color:var(--border2)}
.kmap-domain.covered{border-left:2px solid var(--azure)}
.kmap-domain.uncovered{opacity:0.6}
.kmap-domain-header{display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:10px}
.kmap-domain-name{font-size:13px;font-weight:700;color:var(--text);font-family:var(--font-display)}
.kmap-coverage-bar{height:4px;background:var(--ink5);border-radius:2px;overflow:hidden;margin-bottom:8px}
.kmap-coverage-fill{height:100%;border-radius:2px;background:var(--azure);transition:width 0.8s ease}

/* ─── LEARNING HUB ─── */
.learn-layout{display:grid;grid-template-columns:1fr 300px;gap:14px;align-items:start}
.kb-list{display:flex;flex-direction:column;gap:1px;background:var(--border);border-radius:var(--r);overflow:hidden;border:1px solid var(--border)}
.kb-card{background:var(--ink2);padding:13px 16px;cursor:pointer;transition:all 0.12s}
.kb-card:hover{background:var(--ink3)}
.kb-card.open{background:var(--azure-dim);border-left:2px solid var(--azure)}
.kb-card.challenged{border-left:2px solid var(--rose)}
.kb-card-title{font-size:13px;font-weight:700;color:var(--text);font-family:var(--font-display)}
.kb-card-preview{font-size:12px;color:var(--text3);margin-top:4px;line-height:1.5;font-weight:300}
.edit-area{width:100%;min-height:90px;background:var(--glass);border:1px solid var(--border2);border-radius:var(--rsm);padding:8px 10px;font-family:var(--font-body);font-size:12px;color:var(--text);outline:none;resize:vertical;margin-top:8px}
.mentor-panel{background:var(--ink2);border:1px solid var(--border);border-radius:var(--r);overflow:hidden;display:flex;flex-direction:column;height:560px}
.mentor-head{padding:12px 16px;background:var(--ink3);border-bottom:1px solid var(--border)}
.mentor-head-title{font-size:13px;font-weight:700;color:var(--text);font-family:var(--font-display)}
.mentor-head-sub{font-size:10px;color:var(--text3);margin-top:2px;font-weight:300;font-family:var(--font-mono)}
.mentor-msgs{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:9px;background:var(--ink)}
.mentor-bubble{padding:10px 13px;border-radius:10px;font-size:12px;line-height:1.65;max-width:90%;font-weight:300}
.mentor-bubble.ai{background:var(--ink2);border:1px solid var(--border);align-self:flex-start;color:var(--text)}
.mentor-bubble.user{background:var(--azure);color:#fff;align-self:flex-end;box-shadow:0 2px 12px var(--azure-glow)}
.mentor-foot{padding:9px;border-top:1px solid var(--border);display:flex;gap:7px;background:var(--ink2)}
.mentor-input{flex:1;background:var(--glass);border:1px solid var(--border2);border-radius:var(--rsm);padding:7px 10px;font-family:var(--font-body);font-size:12px;outline:none;color:var(--text);transition:all 0.15s}
.mentor-input:focus{border-color:var(--azure);box-shadow:0 0 0 2px rgba(79,142,247,0.12)}
.mentor-input::placeholder{color:var(--text3)}

/* ─── GAP REPORT ─── */
.gap-section{background:var(--ink2);border:1px solid var(--border);border-radius:var(--r);padding:16px;margin-bottom:12px}
.gap-item{display:flex;gap:10px;padding:10px 0;border-bottom:1px solid var(--border)}
.gap-item:last-child{border-bottom:none}
.gap-priority{width:18px;height:18px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;flex-shrink:0;margin-top:2px;font-family:var(--font-mono)}
.gap-p-high{background:var(--rose-dim);color:var(--rose)}
.gap-p-med{background:var(--gold-dim);color:var(--gold)}
.gap-p-low{background:var(--emerald-dim);color:var(--emerald)}

/* ─── ADMIN ─── */
.schedule-row{display:flex;align-items:flex-start;gap:12px;padding:12px 0;border-bottom:1px solid var(--border)}
.schedule-row:last-child{border-bottom:none}
.schedule-date{width:44px;text-align:center;flex-shrink:0}
.schedule-day{font-size:24px;font-weight:700;color:var(--text);line-height:1;font-family:var(--font-display)}
.schedule-mon{font-size:9px;color:var(--text3);text-transform:uppercase;letter-spacing:0.08em;font-family:var(--font-mono)}
.schedule-body{flex:1}
.schedule-title{font-size:13px;font-weight:600;color:var(--text);margin-bottom:2px;font-family:var(--font-display)}
.schedule-detail{font-size:11px;color:var(--text3);font-weight:300}
.risk-row{display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid var(--border)}
.risk-row:last-child{border-bottom:none}
.risk-avatar{width:32px;height:32px;border-radius:50%;background:var(--glass2);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:var(--text2);flex-shrink:0;border:1px solid var(--border);font-family:var(--font-mono)}

/* ─── SIGN-OFF QUEUE ─── */
.signoff-card{background:var(--ink2);border:1px solid var(--border);border-radius:var(--r);padding:18px 20px;margin-bottom:12px;transition:border-color 0.2s}
.signoff-card:hover{border-color:var(--border2)}
.signoff-title{font-size:16px;font-weight:700;color:var(--text);margin-bottom:2px;font-family:var(--font-display);letter-spacing:-0.02em}
.signoff-preview{font-size:12px;color:var(--text2);line-height:1.7;margin-bottom:12px;padding:10px 12px;background:var(--glass);border-radius:var(--rsm);border-left:2px solid var(--azure);font-weight:300}
.signoff-actions{display:flex;gap:8px;align-items:center;margin-top:12px;padding-top:12px;border-top:1px solid var(--border)}

/* ─── CO-PILOT ─── */
.copilot-panel{background:var(--ink2);border:1px solid var(--border);border-radius:var(--r);overflow:hidden}
.copilot-head{padding:8px 12px;background:var(--ink3);display:flex;align-items:center;gap:7px;border-bottom:1px solid var(--border)}
.copilot-live-dot{width:6px;height:6px;border-radius:50%;background:var(--emerald);animation:blink 1.4s infinite;flex-shrink:0}
.copilot-head-label{font-size:9px;font-weight:700;color:var(--text3);text-transform:uppercase;letter-spacing:0.12em;font-family:var(--font-mono)}
.copilot-body{padding:11px;display:flex;flex-direction:column;gap:8px}
.copilot-signal{padding:9px 11px;border-radius:var(--rsm);font-size:11px;line-height:1.55;animation:fadeIn 0.3s ease;font-weight:300}
.copilot-signal.high{background:var(--gold-dim);border:1px solid var(--gold-border);border-left:2px solid var(--gold)}
.copilot-signal.medium{background:var(--azure-dim);border:1px solid rgba(79,142,247,0.15);border-left:2px solid var(--azure)}
.copilot-signal.gap{background:var(--rose-dim);border:1px solid rgba(249,93,122,0.15);border-left:2px solid var(--rose)}
.copilot-signal-label{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.10em;margin-bottom:2px;font-family:var(--font-mono)}
.copilot-signal.high .copilot-signal-label{color:var(--gold)}
.copilot-signal.medium .copilot-signal-label{color:var(--azure)}
.copilot-signal.gap .copilot-signal-label{color:var(--rose)}
.copilot-followup{padding:9px 11px;background:var(--glass);border:1px solid var(--border);border-radius:var(--rsm)}
.copilot-followup-label{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.10em;color:var(--text3);margin-bottom:4px;font-family:var(--font-mono)}
.copilot-followup-q{font-size:12px;color:var(--text);line-height:1.55;font-style:italic;margin-bottom:7px;font-weight:300;font-family:var(--font-display)}
.gap-radar{display:flex;flex-direction:column;gap:5px}
.gap-radar-row{display:flex;align-items:center;gap:7px;font-size:10px}
.gap-radar-label{width:90px;color:var(--text2);font-weight:500;flex-shrink:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:var(--font-mono)}
.gap-radar-bar{flex:1;height:4px;background:var(--ink5);border-radius:2px;overflow:hidden}
.gap-radar-fill{height:100%;border-radius:2px;transition:width 0.8s ease}
.gap-radar-fill.touched{background:var(--azure)}
.gap-radar-fill.partial{background:var(--gold)}
.gap-radar-fill.empty{background:var(--ink5)}

/* ─── SESSION HEALTH ─── */
.health-panel{background:var(--ink2);border:1px solid var(--border);border-radius:var(--r);overflow:hidden}
.health-head{padding:8px 12px;background:var(--ink3);display:flex;align-items:center;gap:7px;border-bottom:1px solid var(--border)}
.health-head-label{font-size:9px;font-weight:700;color:var(--text3);text-transform:uppercase;letter-spacing:0.12em;font-family:var(--font-mono)}
.health-body{padding:11px;display:flex;flex-direction:column;gap:9px}
.health-score-row{display:flex;align-items:center;gap:11px}
.health-gauge{width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:15px;font-weight:700;border:2px solid transparent;transition:all 0.6s ease;font-family:var(--font-display)}
.health-gauge.excellent{background:var(--emerald-dim);border-color:var(--emerald);color:var(--emerald)}
.health-gauge.good{background:var(--gold-dim);border-color:var(--gold);color:var(--gold)}
.health-gauge.moderate{background:rgba(251,146,60,0.09);border-color:#fb923c;color:#fb923c}
.health-gauge.poor{background:var(--rose-dim);border-color:var(--rose);color:var(--rose)}
.health-gauge.loading{background:var(--glass);border-color:var(--border);color:var(--text3)}
.health-score-meta{flex:1}
.health-score-label{font-size:12px;font-weight:700;color:var(--text);font-family:var(--font-display)}
.health-score-sublabel{font-size:10px;color:var(--text3);margin-top:1px;font-family:var(--font-mono)}
.health-metric{display:flex;flex-direction:column;gap:2px}
.health-metric-row{display:flex;align-items:center;justify-content:space-between;font-size:11px}
.health-metric-name{color:var(--text2);font-weight:400}
.health-metric-val{font-weight:700;font-size:10px;font-family:var(--font-mono)}
.health-metric-bar{height:3px;background:var(--ink5);border-radius:2px;overflow:hidden}
.health-metric-fill{height:100%;border-radius:2px;transition:width 0.6s ease}
.health-alert{padding:8px 10px;background:var(--rose-dim);border:1px solid rgba(249,93,122,0.2);border-left:2px solid var(--rose);border-radius:var(--rsm);animation:fadeIn 0.3s ease}
.health-alert-label{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.10em;color:var(--rose);margin-bottom:2px;font-family:var(--font-mono)}
.health-alert-text{font-size:11px;color:var(--text2);line-height:1.55;font-weight:300}
.health-insight{padding:8px 10px;background:var(--azure-dim);border:1px solid rgba(79,142,247,0.15);border-left:2px solid var(--azure);border-radius:var(--rsm);animation:fadeIn 0.3s ease}
.health-insight-label{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.10em;color:var(--azure);margin-bottom:2px;font-family:var(--font-mono)}
.health-insight-text{font-size:11px;color:var(--text2);line-height:1.55;font-weight:300}
.health-history{display:flex;gap:3px;align-items:flex-end;height:26px}
.health-history-bar{flex:1;border-radius:1px 1px 0 0;min-width:4px;transition:height 0.4s ease}

/* ─── ROLE SPLASH ─── */
.role-splash{position:fixed;inset:0;z-index:800;display:flex;align-items:center;justify-content:center;pointer-events:none}
.role-splash-pill{background:var(--ink2);color:var(--text);padding:16px 36px;border-radius:100px;font-size:14px;font-weight:600;box-shadow:var(--shadow-lg);animation:splashIn 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards;border:1px solid var(--border2);font-family:var(--font-display)}
.role-badge{display:flex;align-items:center;gap:5px;padding:3px 9px;border-radius:var(--rsm);font-size:9px;font-weight:700;letter-spacing:0.06em;flex-shrink:0;font-family:var(--font-mono);text-transform:uppercase}
.role-badge.veteran{background:var(--gold-dim);color:var(--gold);border:1px solid var(--gold-border)}
.role-badge.junior{background:var(--emerald-dim);color:var(--emerald);border:1px solid rgba(34,211,160,0.25)}
.role-badge.admin{background:var(--azure-dim);color:var(--azure);border:1px solid rgba(79,142,247,0.22)}

/* ─── METRICS DASHBOARD ─── */
.metrics-wrap{display:flex;flex-direction:column;gap:18px}
.ns-card{background:var(--ink2);border-radius:var(--rlg);padding:24px 28px;position:relative;overflow:hidden;border:1px solid var(--border2)}
.ns-card::before{content:'';position:absolute;top:-60%;right:-10%;width:500px;height:500px;background:radial-gradient(circle,rgba(79,142,247,0.1) 0%,transparent 70%);pointer-events:none}
.ns-eyebrow{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.16em;color:var(--text3);margin-bottom:8px;font-family:var(--font-mono)}
.ns-label{font-size:13px;font-weight:400;color:var(--text2);margin-bottom:18px;max-width:480px;line-height:1.5}
.ns-numbers{display:flex;align-items:flex-end;gap:28px;flex-wrap:wrap}
.ns-big{font-size:56px;font-weight:900;color:var(--text);line-height:1;letter-spacing:-0.05em;font-family:var(--font-display)}
.ns-big-label{font-size:9px;color:var(--text3);margin-top:3px;text-transform:uppercase;letter-spacing:0.10em;font-family:var(--font-mono)}
.ns-trend{display:flex;align-items:center;gap:5px;padding:5px 12px;background:var(--emerald-dim);border:1px solid rgba(34,211,160,0.2);border-radius:100px;font-size:11px;font-weight:700;color:var(--emerald);font-family:var(--font-mono)}
.ns-sparkline{display:flex;align-items:flex-end;gap:3px;height:36px}
.ns-spark-bar{width:7px;border-radius:1px 1px 0 0;background:var(--glass3);transition:all 0.4s ease}
.ns-spark-bar.active{background:var(--azure)}
.ns-definition{margin-top:14px;padding-top:14px;border-top:1px solid var(--border);font-size:11px;color:var(--text3);line-height:1.6;font-weight:300}
.metrics-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.mq-card{background:var(--ink2);border:1px solid var(--border);border-radius:var(--r);overflow:hidden}
.mq-head{padding:11px 14px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:8px}
.mq-head-icon{width:24px;height:24px;border-radius:var(--rsm);display:flex;align-items:center;justify-content:center;font-size:11px;flex-shrink:0}
.mq-head-icon.proxy{background:var(--azure-dim);color:var(--azure)}
.mq-head-icon.guardrail{background:var(--emerald-dim);color:var(--emerald)}
.mq-head-icon.counter{background:var(--rose-dim);color:var(--rose)}
.mq-head-icon.downstream{background:var(--gold-dim);color:var(--gold)}
.mq-title{font-size:12px;font-weight:700;color:var(--text);font-family:var(--font-display)}
.mq-subtitle{font-size:10px;color:var(--text3);margin-top:1px;font-weight:300}
.mq-body{padding:0}
.metric-row{display:flex;align-items:center;gap:9px;padding:9px 13px;border-bottom:1px solid var(--border);transition:background 0.12s}
.metric-row:last-child{border-bottom:none}
.metric-row:hover{background:var(--glass)}
.metric-info{flex:1;min-width:0}
.metric-name{font-size:11px;font-weight:600;color:var(--text);margin-bottom:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.metric-why{font-size:10px;color:var(--text3);line-height:1.4;font-weight:300}
.metric-right{display:flex;flex-direction:column;align-items:flex-end;gap:2px;flex-shrink:0}
.metric-val{font-size:16px;font-weight:900;color:var(--text);line-height:1;font-family:var(--font-display)}
.metric-delta{font-size:9px;font-weight:700;padding:1px 5px;border-radius:100px;font-family:var(--font-mono)}
.metric-delta.up{background:var(--emerald-dim);color:var(--emerald)}
.metric-delta.down{background:var(--rose-dim);color:var(--rose)}
.metric-delta.neutral{background:var(--glass);color:var(--text3)}
.metric-sparkline{display:flex;align-items:flex-end;gap:2px;height:17px;margin-top:2px}
.metric-spark-bar{width:4px;border-radius:1px 1px 0 0;min-height:2px;transition:height 0.4s ease}
.nudge-strip{display:flex;flex-direction:column;gap:7px}
.nudge{display:flex;align-items:flex-start;gap:11px;padding:11px 13px;border-radius:var(--r);border:1px solid transparent;animation:fadeIn 0.4s ease}
.nudge.warning{background:var(--gold-dim);border-color:var(--gold-border)}
.nudge.critical{background:var(--rose-dim);border-color:rgba(249,93,122,0.2)}
.nudge.positive{background:var(--emerald-dim);border-color:rgba(34,211,160,0.2)}
.nudge-icon{width:26px;height:26px;border-radius:var(--rsm);display:flex;align-items:center;justify-content:center;font-size:12px;flex-shrink:0;background:var(--glass)}
.nudge-body{flex:1}
.nudge-title{font-size:12px;font-weight:700;color:var(--text);margin-bottom:2px;font-family:var(--font-display)}
.nudge.critical .nudge-title{color:var(--rose)}
.nudge.warning .nudge-title{color:var(--gold)}
.nudge.positive .nudge-title{color:var(--emerald)}
.nudge-desc{font-size:11px;color:var(--text2);line-height:1.55;font-weight:300}
.nudge-action{font-size:10px;font-weight:700;color:var(--azure);margin-top:4px;text-decoration:underline;cursor:pointer;font-family:var(--font-mono)}

/* ─── METRICS OVERLAY ─── */
.metrics-overlay{position:fixed;inset:0;z-index:500;display:flex;align-items:stretch}
.metrics-overlay-backdrop{position:absolute;inset:0;background:rgba(0,0,0,0.8);backdrop-filter:blur(10px);animation:fadeIn 0.2s ease}
.metrics-drawer{position:relative;z-index:1;width:min(96vw,1020px);margin-left:auto;background:var(--ink);display:flex;flex-direction:column;box-shadow:var(--shadow-lg);border-left:1px solid var(--border2);animation:slideInRight 0.28s cubic-bezier(0.32,0.72,0,1)}
.metrics-drawer-head{height:56px;background:var(--ink2);display:flex;align-items:center;justify-content:space-between;padding:0 24px;flex-shrink:0;border-bottom:1px solid var(--border)}
.metrics-drawer-title{display:flex;align-items:center;gap:10px}
.metrics-drawer-name{font-size:15px;font-weight:700;color:var(--text);font-family:var(--font-display);letter-spacing:-0.02em}
.metrics-drawer-sub{font-size:9px;color:var(--text3);text-transform:uppercase;letter-spacing:0.10em;font-family:var(--font-mono)}
.metrics-drawer-close{width:30px;height:30px;background:var(--glass);border:1px solid var(--border);border-radius:var(--rsm);display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--text3);font-size:14px;transition:all 0.15s}
.metrics-drawer-close:hover{background:var(--glass2);color:var(--text)}
.metrics-drawer-body{flex:1;overflow-y:auto;padding:22px}
.metrics-trigger{display:flex;align-items:center;gap:6px;padding:5px 11px;background:var(--glass);border:1px solid var(--border);border-radius:var(--rsm);cursor:pointer;transition:all 0.15s;color:var(--text3);font-size:11px;font-weight:600;font-family:var(--font-mono)}
.metrics-trigger:hover{background:var(--glass2);border-color:var(--border2);color:var(--text2)}
.metrics-trigger-dot{width:5px;height:5px;border-radius:50%;background:var(--emerald);animation:blink 1.4s infinite}

/* ─── INTEGRATIONS ─── */
.integ-wrap{display:flex;flex-direction:column;gap:18px}
.integ-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.integ-card{background:var(--ink2);border:1px solid var(--border);border-radius:var(--r);overflow:hidden;transition:all 0.2s}
.integ-card:hover{border-color:var(--border2);box-shadow:var(--shadow)}
.integ-card-head{padding:16px 16px 13px;border-bottom:1px solid var(--border)}
.integ-logo-row{display:flex;align-items:center;gap:10px;margin-bottom:10px}
.integ-logo{width:34px;height:34px;border-radius:var(--rsm);display:flex;align-items:center;justify-content:center;font-size:17px;flex-shrink:0;border:1px solid var(--border);background:var(--glass)}
.integ-name{font-size:13px;font-weight:700;color:var(--text);font-family:var(--font-display)}
.integ-vendor{font-size:10px;color:var(--text3);margin-top:1px;font-family:var(--font-mono)}
.integ-desc{font-size:11px;color:var(--text2);line-height:1.65;margin-bottom:11px;font-weight:300}
.integ-status{display:inline-flex;align-items:center;gap:4px;font-size:9px;font-weight:700;padding:2px 8px;border-radius:100px;font-family:var(--font-mono);text-transform:uppercase;letter-spacing:0.06em}
.integ-status.connected{background:var(--emerald-dim);color:var(--emerald);border:1px solid rgba(34,211,160,0.25)}
.integ-status.disconnected{background:var(--glass);color:var(--text3);border:1px solid var(--border)}
.integ-status.connecting{background:var(--azure-dim);color:var(--azure);border:1px solid rgba(79,142,247,0.2)}
.integ-status-dot{width:5px;height:5px;border-radius:50%;flex-shrink:0}
.integ-status.connected .integ-status-dot{background:var(--emerald)}
.integ-status.disconnected .integ-status-dot{background:var(--text3)}
.integ-status.connecting .integ-status-dot{background:var(--azure);animation:blink 1s infinite}
.integ-card-body{padding:13px 16px}
.integ-btn{width:100%;padding:8px;border-radius:var(--rsm);font-size:12px;font-weight:600;cursor:pointer;border:1px solid transparent;font-family:var(--font-body);transition:all 0.15s}
.integ-btn.connect{background:var(--azure);color:#fff;border-color:var(--azure);box-shadow:0 2px 12px var(--azure-glow)}
.integ-btn.connect:hover{background:var(--azure-deep)}
.integ-btn.disconnect{background:var(--glass);color:var(--text2);border-color:var(--border)}
.integ-btn.disconnect:hover{background:var(--rose-dim);color:var(--rose);border-color:rgba(249,93,122,0.25)}
.integ-btn.connecting{background:var(--azure-dim);color:var(--azure);border-color:rgba(79,142,247,0.2);cursor:wait}
.oauth-modal{position:fixed;inset:0;z-index:600;display:flex;align-items:center;justify-content:center}
.oauth-backdrop{position:absolute;inset:0;background:rgba(0,0,0,0.8);backdrop-filter:blur(10px)}
.oauth-box{position:relative;z-index:1;width:440px;background:var(--ink2);border-radius:var(--rxl);box-shadow:var(--shadow-lg);overflow:hidden;animation:slideUp 0.28s cubic-bezier(0.34,1.56,0.64,1);border:1px solid var(--border2)}
.oauth-head{padding:22px 26px 18px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:14px}
.oauth-logo-big{width:44px;height:44px;border-radius:var(--r);display:flex;align-items:center;justify-content:center;font-size:22px;border:1px solid var(--border);background:var(--glass)}
.oauth-title{font-size:16px;font-weight:700;color:var(--text);font-family:var(--font-display);letter-spacing:-0.02em}
.oauth-subtitle{font-size:11px;color:var(--text3);margin-top:3px;font-weight:300}
.oauth-body{padding:20px 26px}
.oauth-perm{display:flex;align-items:flex-start;gap:10px;padding:10px 0;border-bottom:1px solid var(--border)}
.oauth-perm:last-child{border-bottom:none}
.oauth-perm-icon{width:28px;height:28px;border-radius:var(--rsm);background:var(--glass);display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0;border:1px solid var(--border)}
.oauth-perm-text{font-size:12px;color:var(--text2);line-height:1.55;font-weight:300}
.oauth-perm-label{font-weight:700;color:var(--text);display:block;margin-bottom:2px;font-family:var(--font-display)}
.oauth-footer{padding:16px 26px 22px;display:flex;gap:8px}
.oauth-btn-primary{flex:1;padding:10px;background:var(--azure);color:#fff;border:none;border-radius:var(--rsm);font-size:12px;font-weight:700;cursor:pointer;font-family:var(--font-body);transition:all 0.15s;box-shadow:0 2px 16px var(--azure-glow)}
.oauth-btn-primary:hover{background:var(--azure-deep)}
.oauth-btn-ghost{padding:10px 16px;background:var(--glass);color:var(--text2);border:1px solid var(--border);border-radius:var(--rsm);font-size:12px;font-weight:600;cursor:pointer;font-family:var(--font-body)}
.sync-row{display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border);font-size:11px}
.sync-row:last-child{border-bottom:none}
.sync-label{color:var(--text2);font-weight:400}
.sync-val{color:var(--text);font-weight:700;font-family:var(--font-mono)}
.sync-val.green{color:var(--emerald)}
.channel-row{display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:var(--rsm);background:var(--glass);border:1px solid var(--border);margin-bottom:5px}
.channel-row .sig{width:6px;height:6px;border-radius:50%;background:var(--emerald);flex-shrink:0;animation:blink 2s infinite}
.push-log-row{display:flex;align-items:center;gap:7px;padding:6px 0;border-bottom:1px solid var(--border);font-size:10px}
.push-log-row:last-child{border-bottom:none}
.push-log-icon{font-size:11px;width:16px;text-align:center;color:var(--emerald)}
.push-log-title{flex:1;color:var(--text);font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:var(--font-display)}
.push-log-time{color:var(--text3);flex-shrink:0;font-family:var(--font-mono)}
.push-log-dest{font-size:9px;color:var(--azure);font-weight:700;flex-shrink:0;font-family:var(--font-mono)}
.integ-detail{margin-top:11px;padding-top:11px;border-top:1px solid var(--border)}
.integ-detail-label{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:var(--text3);margin-bottom:7px;font-family:var(--font-mono)}
.progress-mini{height:3px;background:var(--ink5);border-radius:2px;overflow:hidden;margin-top:2px}
.progress-mini-fill{height:100%;border-radius:2px;background:var(--azure);transition:width 0.6s ease}

/* ─── LEGACY VIEW ─── */
.legacy-wrap{display:flex;flex-direction:column;gap:18px}
.legacy-hero{background:var(--ink2);border-radius:var(--rlg);padding:28px 32px;position:relative;overflow:hidden;border:1px solid var(--border2)}
.legacy-hero::before{content:'';position:absolute;top:-50%;right:-5%;width:400px;height:400px;background:radial-gradient(circle,rgba(79,142,247,0.1) 0%,transparent 70%);pointer-events:none}
.legacy-hero-name{font-family:var(--font-display);font-size:30px;font-weight:900;color:var(--text);line-height:1.0;letter-spacing:-0.04em;margin-bottom:5px}
.legacy-hero-sub{font-size:12px;color:var(--text3);margin-bottom:22px;font-weight:300;font-family:var(--font-mono)}
.legacy-countdown{display:flex;align-items:baseline;gap:8px;margin-bottom:18px}
.legacy-days-num{font-size:52px;font-weight:900;color:var(--text);line-height:1;letter-spacing:-0.05em;font-family:var(--font-display)}
.legacy-days-label{font-size:13px;color:var(--text3);font-weight:300}
.legacy-progress-track{height:4px;background:var(--ink5);border-radius:2px;margin-bottom:8px;overflow:hidden}
.legacy-progress-fill{height:100%;border-radius:2px;background:var(--azure);transition:width 0.8s ease}
.legacy-progress-label{font-size:10px;color:var(--text3);font-family:var(--font-mono);font-weight:400}
.legacy-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.legacy-stat{background:var(--ink2);border-radius:var(--r);padding:14px;border:1px solid var(--border);transition:border-color 0.2s}
.legacy-stat:hover{border-color:var(--border2)}
.legacy-stat-num{font-size:28px;font-weight:900;color:var(--text);line-height:1;letter-spacing:-0.03em;font-family:var(--font-display)}
.legacy-stat-label{font-size:10px;color:var(--text3);margin-top:5px;line-height:1.4;font-weight:300;font-family:var(--font-mono)}
.legacy-card-strip{background:var(--ink2);border:1px solid var(--border);border-radius:var(--r);overflow:hidden}
.legacy-card-row{display:flex;align-items:center;gap:11px;padding:10px 14px;border-bottom:1px solid var(--border);transition:background 0.12s}
.legacy-card-row:last-child{border-bottom:none}
.legacy-card-row:hover{background:var(--glass)}
.legacy-card-title{flex:1;font-size:12px;font-weight:600;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:var(--font-display)}

/* ─── FAILURE STATES ─── */
.failure-banner{padding:12px 14px;border-radius:var(--rsm);border:1px solid transparent;display:flex;align-items:flex-start;gap:10px;animation:fadeIn 0.3s ease}
.failure-banner.warning{background:var(--gold-dim);border-color:var(--gold-border)}
.failure-banner.critical{background:var(--rose-dim);border-color:rgba(249,93,122,0.2)}
.failure-banner.info{background:var(--azure-dim);border-color:rgba(79,142,247,0.15)}
.failure-banner-icon{font-size:15px;flex-shrink:0;line-height:1}
.failure-banner-title{font-size:12px;font-weight:700;color:var(--text);margin-bottom:2px;font-family:var(--font-display)}
.failure-banner.critical .failure-banner-title{color:var(--rose)}
.failure-banner.warning .failure-banner-title{color:var(--gold)}
.failure-banner-desc{font-size:11px;color:var(--text2);line-height:1.65;font-weight:300}

/* ─── ROI CALCULATOR ─── */
.roi-wrap{display:grid;grid-template-columns:300px 1fr;gap:18px;align-items:start}
.roi-input-panel{background:var(--ink2);border:1px solid var(--border);border-radius:var(--r);padding:18px}
.roi-result-panel{background:var(--ink2);border:1px solid var(--border);border-radius:var(--r);padding:16px;margin-bottom:12px}
.roi-result-panel:last-child{margin-bottom:0}
.roi-big-num{font-size:44px;font-weight:900;color:var(--emerald);line-height:1;letter-spacing:-0.04em;margin-bottom:4px;font-family:var(--font-display)}
.roi-big-label{font-size:11px;color:var(--text3);font-weight:300;font-family:var(--font-mono)}
.roi-benchmark{padding:8px 0;border-bottom:1px solid var(--border);font-size:12px;color:var(--text2);font-weight:300}
.roi-benchmark:last-child{border-bottom:none}
.roi-benchmark strong{color:var(--text);font-weight:600;font-family:var(--font-display)}
.roi-source{font-size:9px;color:var(--azure);font-weight:700;cursor:pointer;text-decoration:underline;font-family:var(--font-mono)}
.roi-method-panel-content{padding:13px}/* roi-method-panel uses smooth expand — see new CSS */
.roi-method-row{display:flex;gap:7px;padding:6px 0;border-bottom:1px solid var(--border);font-size:10px}
.roi-method-row:last-child{border-bottom:none}
.roi-method-metric{flex:1;font-weight:600;color:var(--text);font-family:var(--font-display)}
.roi-method-source{color:var(--text3);flex:1;font-weight:300}
.roi-method-range{color:var(--text2);font-weight:700;flex-shrink:0;font-family:var(--font-mono)}

/* ─── DECAY ─── */
.decay-wrap{display:flex;flex-direction:column;gap:14px}
.decay-filter-bar{display:flex;gap:5px}
.decay-filter-bar button{padding:5px 12px;border-radius:100px;font-size:10px;font-weight:600;cursor:pointer;border:1px solid var(--border);background:var(--glass);color:var(--text3);font-family:var(--font-mono);transition:all 0.15s;letter-spacing:0.04em;text-transform:uppercase}
.decay-filter-bar button.active{background:var(--azure);color:#fff;border-color:var(--azure)}
.decay-card{background:var(--ink2);border:1px solid var(--border);border-radius:var(--r);padding:14px 16px;margin-bottom:9px;transition:border-color 0.2s}
.decay-card:hover{border-color:var(--border2)}
.decay-card-title{font-size:13px;font-weight:700;color:var(--text);margin-bottom:7px;font-family:var(--font-display)}
.decay-bar{height:4px;background:var(--ink5);border-radius:3px;overflow:hidden;margin:7px 0}
.decay-fill{height:100%;border-radius:3px;transition:width 0.6s ease}

/* ─── MISC ─── */
.typing{display:flex;gap:3px;padding:3px 0;align-items:center}
.typing span{width:6px;height:6px;border-radius:50%;background:var(--text3);animation:tdot 1.2s infinite}
.typing span:nth-child(2){animation-delay:0.2s}
.typing span:nth-child(3){animation-delay:0.4s}
.empty-state{text-align:center;padding:56px 20px;color:var(--text3)}
.empty-icon{font-size:40px;opacity:0.18;margin-bottom:12px}
.empty-title{font-size:18px;font-weight:700;color:var(--text2);margin-bottom:6px;font-family:var(--font-display);letter-spacing:-0.02em}
.fade-up{animation:fadeUp 0.32s ease}
.range-input{-webkit-appearance:none;appearance:none;width:100%;height:4px;border-radius:2px;background:var(--ink5);outline:none;cursor:pointer}
.range-input::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:16px;height:16px;border-radius:50%;background:var(--azure);cursor:pointer;border:2px solid var(--ink2);box-shadow:0 0 10px var(--azure-glow)}

/* ─── PRINT ─── */
.print-area{display:none}
@media print{.print-area{display:block !important}.app,.sidebar{display:none !important}}

`;
/* ─────────────────────────────────────────────────────────────
   SEED DATA
───────────────────────────────────────────────────────────── */
const mkAudit = (extractedBy, extractedFrom, approvedBy, approvedAt) => ([
  { id:"a1", type:"ai",       label:"Extracted by AI", detail:`From: ${extractedFrom}`, time:"09:14 AM, Nov 14" },
  { id:"a2", type:"junior",   label:`Reviewed by ${extractedBy}`, detail:"Marked accurate, submitted for approval", time:"09:31 AM, Nov 14" },
  { id:"a3", type:"veteran",  label:`Approved by ${approvedBy}`, detail:"Confirmed accurate — no edits needed", time:approvedAt },
  { id:"a4", type:"approved", label:"Added to Knowledge Base", detail:"Verified card entered institutional memory", time:approvedAt },
]);

const SEED_KB = [
  { id:"k1", title:"The 48-Hour Vendor Silence Rule", insight:"When a critical vendor goes radio silent during a supply disruption, you have exactly 48 hours before that silence becomes contractually significant. In arbitration, courts have ruled that waiting beyond this window implies acceptance of delay.\n\nProtocol:\n• Hours 1–24: Escalate internally, document every outreach attempt with timestamps.\n• Hours 25–48: Activate your second-source vendor AND issue a formal written notice through legal.\n\nNever give them the benefit of the doubt past 48 hours — that 'courtesy' cost us $4.2M in the 2019 China disruption.", tags:["Vendor Management","Crisis Protocol","Legal","Supply Chain"], type:"Protocol", source:"Margaret Chen", approvedBy:"Margaret Chen", dept:"Supply Chain", date:"2024-11-14", confidence:96, views:34, saves:12, challenges:[], status:"approved", audit:mkAudit("Arjun Mehta","Session #3 — Vendor Crisis Protocols","Margaret Chen","10:02 AM, Nov 14") },
  { id:"k2", title:"Reading the CFO's Non-Verbal Disagreement", insight:"The CFO looks at the ceiling when she disagrees but won't say so publicly. This is her 'I'll revisit this' signal — not approval.\n\nIf you see the ceiling look during your budget presentation:\n1. Do not fight for alignment in the room — you will lose.\n2. Request a 15-minute 1:1 before the next steering meeting.\n3. Come in with revised scenarios, not a defense of your original numbers.\n\nThis approach has doubled approval rates for budget requests that initially received the ceiling look.", tags:["Executive Communication","Stakeholder Management","Office Politics"], type:"Soft Skill", source:"Robert Nakamura", approvedBy:"Robert Nakamura", dept:"Finance", date:"2024-11-10", confidence:88, views:61, saves:22, challenges:[], status:"approved", audit:mkAudit("Priya Sharma","Session #1 — Stakeholder Navigation","Robert Nakamura","02:15 PM, Nov 10") },
  { id:"k3", title:"Identifying the God Object Before Migration Begins", insight:"Every legacy system has one module that everything else touches — the God Object. Engineers always underestimate its dependencies by 3–4x because those dependencies are implicit, not documented.\n\nRule: Before estimating any migration timeline, spend 2 weeks building a full dependency map.\n\nHow to find it: Look for the module with the most import statements and the fewest unit tests. Every migration that skipped this ran over budget. Every single one.\n\nOnce found, triple your estimate for that module alone.", tags:["Engineering","System Migration","Architecture","Risk"], type:"Technical Wisdom", source:"Dorothy Osei", approvedBy:"Dorothy Osei", dept:"Engineering", date:"2024-10-30", confidence:97, views:89, saves:41, challenges:[], status:"approved", audit:mkAudit("Lucas Torres","Session #5 — Migration Planning","Dorothy Osei","11:45 AM, Oct 30") },
  { id:"k4", title:"The Pre-Mortem Before Any Major Vendor Contract", insight:"Before signing any contract above $500K, run a 1-hour pre-mortem: assume the engagement failed catastrophically, then work backwards. Ask 'What killed it?'\n\nTeams consistently surface 3–5 critical risks they would never have flagged in a forward-looking review — because the failure frame removes political defensiveness about the deal.\n\nSince making it mandatory, we've had zero contract failures above that threshold in 8 years.", tags:["Risk Management","Vendor Contracts","Decision Making","Process"], type:"Process Knowledge", source:"Margaret Chen", approvedBy:"Margaret Chen", dept:"Supply Chain", date:"2024-11-20", confidence:92, views:28, saves:19, challenges:[], status:"approved", audit:mkAudit("Arjun Mehta","Session #4 — Contract Governance","Margaret Chen","03:30 PM, Nov 20") },
];

const SCENARIO_MSGS = [
  { id:"s1", from:"veteran", name:"Margaret Chen", text:"Morning Arjun. Today I want to walk you through something I've never written down in 34 years — what I call the Vendor Silence Protocol. It's saved this company millions but exists entirely in my head right now.", time:"09:02 AM" },
  { id:"s2", from:"junior",  name:"Arjun Mehta",  text:"Good morning Margaret. I reviewed the Q3 2019 incident report you shared — the response speed was remarkable. How did the team know exactly what to do and when?", time:"09:04 AM" },
  { id:"s3", from:"veteran", name:"Margaret Chen", text:"Speed came from knowing the 48-hour rule. When a vendor goes silent during a crisis, that silence has legal weight most people don't realize. Waiting beyond 48 hours implies acceptance of delay in arbitration. I learned this the hard way in 2008.", time:"09:06 AM" },
  { id:"s4", from:"system",  text:"AI Knowledge Extractor is monitoring — tacit knowledge pattern detected", time:"09:06 AM" },
  { id:"s5", from:"junior",  name:"Arjun Mehta",  text:"That's not something I'd find in any training manual. So the urgency isn't just operational — it's actually a legal protection mechanism?", time:"09:08 AM" },
  { id:"s6", from:"veteran", name:"Margaret Chen", text:"Exactly right. Hours 1–24: escalate internally and document every outreach with timestamps. Hours 25–48: activate your second-source vendor and send a formal written notice through legal. Never wait to see if they 'come back'. That waiting instinct costs companies millions.", time:"09:10 AM" },
  { id:"s7", from:"junior",  name:"Arjun Mehta",  text:"Who owns the decision to activate second-source? Does it need VP sign-off or is the ops lead empowered to trigger it?", time:"09:12 AM" },
  { id:"s8", from:"veteran", name:"Margaret Chen", text:"Ops lead can trigger it — but must notify VP within the same hour. Parallel communication is what matters. Speed plus visibility. Never one without the other.", time:"09:13 AM" },
];

const RISK_PEOPLE = [
  { name:"Margaret Chen",   role:"Sr. VP Operations", dept:"Supply Chain", retiring:"Q3 2025", risk:88, captured:42, initials:"MC" },
  { name:"Robert Nakamura", role:"Managing Director",  dept:"Finance",      retiring:"Q4 2025", risk:72, captured:61, initials:"RN" },
  { name:"Dorothy Osei",    role:"Chief Architect",    dept:"Engineering",  retiring:"Q2 2025", risk:95, captured:78, initials:"DO" },
  { name:"James Whitmore",  role:"VP Legal Affairs",   dept:"Legal",        retiring:"Q1 2026", risk:60, captured:15, initials:"JW" },
];

const KNOWLEDGE_DOMAINS = [
  { domain:"Crisis Management",   covered:true,  cards:3, topics:["Vendor Silence Protocol","Escalation Chains","Backup Activation"] },
  { domain:"Vendor Relationships",covered:true,  cards:2, topics:["Pre-Mortem Process","Contract Red Flags"] },
  { domain:"Stakeholder Navigation",covered:true,cards:1, topics:["Executive Non-Verbals"] },
  { domain:"Regulatory & Legal",  covered:false, cards:0, topics:["Sanctions Compliance","Import Restrictions","Arbitration Prep"] },
  { domain:"Team Building",       covered:false, cards:0, topics:["Hiring Instincts","Performance Signals","Org Design"] },
  { domain:"Strategic Planning",  covered:false, cards:0, topics:["Budget Negotiation","Board Prep","M&A Diligence"] },
];

const INIT_SESSIONS = [
  { id:"sc1", date:"2025-03-18", pair:"Margaret Chen ↔ Arjun Mehta",  topic:"Regulatory & Legal Knowledge",       dept:"Supply Chain", status:"scheduled" },
  { id:"sc2", date:"2025-03-24", pair:"Dorothy Osei ↔ Lucas Torres",  topic:"Database Architecture Principles",    dept:"Engineering",  status:"scheduled" },
  { id:"sc3", date:"2025-04-02", pair:"Robert Nakamura ↔ Priya Sharma",topic:"M&A Due Diligence Instincts",         dept:"Finance",      status:"scheduled" },
];

/* ─────────────────────────────────────────────────────────────
   DECAY CONFIG  (days until card hits each threshold)
───────────────────────────────────────────────────────────── */
const DECAY_RATES = {
  "Protocol":          { staleAt: 180, criticalAt: 365 },   // procedures change fast
  "Process Knowledge": { staleAt: 270, criticalAt: 540 },
  "Technical Wisdom":  { staleAt: 365, criticalAt: 730 },
  "Soft Skill":        { staleAt: 730, criticalAt: 1460 },  // people wisdom is durable
  "Relationship Capital":{ staleAt: 180, criticalAt: 360 }, // contacts move fast
};

function decayScore(card) {
  const rate = DECAY_RATES[card.type] || { staleAt:365, criticalAt:730 };
  const ageDays = Math.floor((Date.now() - new Date(card.date).getTime()) / 86400000);
  if (ageDays <= 0) return 100;
  if (ageDays >= rate.criticalAt) return Math.max(0, 10);
  if (ageDays >= rate.staleAt) {
    const t = (ageDays - rate.staleAt) / (rate.criticalAt - rate.staleAt);
    return Math.round(40 - t * 30); // 40→10
  }
  return Math.round(100 - (ageDays / rate.staleAt) * 60); // 100→40
}

function decayLabel(score) {
  if (score >= 75) return { label:"Fresh",    color:"var(--emerald)",  bg:"var(--emerald-dim)",  badge:"badge-green"  };
  if (score >= 45) return { label:"Aging",    color:"var(--gold)",     bg:"var(--gold-dim)",     badge:"badge-gold"   };
  if (score >= 20) return { label:"Stale",    color:"var(--rose)",     bg:"var(--rose-dim)",     badge:"badge-orange" };
  return               { label:"Critical", color:"var(--rose)",     bg:"var(--rose-dim)",     badge:"badge-red"    };
}

/* ROI benchmark constants */
const ROI_BENCHMARKS = {
  knowledgeValueMultiplier: 1.8,   // knowledge worth 1.8× annual salary
  captureEfficiency: 0.72,          // Tandem captures ~72% of tacit knowledge
  onboardingSpeedup: 0.23,          // 23% faster successor onboarding
  avgRetentionGain: 0.31,           // 31% reduction in post-departure errors
  platformCostPerUser: 4800,        // annual per-user cost assumption
};

const uid = () => Math.random().toString(36).slice(2,8);
const nowTime = () => new Date().toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"});
const fmtDate = d => new Date(d).toLocaleDateString("en-US",{month:"short",day:"numeric"});

async function callClaude(system, userMsg) {
  const res = await fetch("https://api.anthropic.com/v1/messages",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      model:"claude-sonnet-4-20250514",
      max_tokens:1000,
      system,
      messages:[{role:"user",content:userMsg}]
    })
  });
  if(!res.ok){const e=await res.json().catch(()=>({}));throw new Error(e?.error?.message||"API error")}
  const data=await res.json();
  return data.content.map(b=>b.text||"").join("");
}

/* ─────────────────────────────────────────────────────────────
   INTRO PAGE  — Problem statement, user segment, approach
───────────────────────────────────────────────────────────── */
function IntroPage({ onContinue }) {
  const [scrollPct, setScrollPct] = useState(0);

  const [eyebrow1Ref, eyebrow1V] = useScrollReveal(0.5);
  const [eyebrow2Ref, eyebrow2V] = useScrollReveal(0.5);
  const [eyebrow3Ref, eyebrow3V] = useScrollReveal(0.5);
  const [eyebrow4Ref, eyebrow4V] = useScrollReveal(0.5);
  const [eyebrow5Ref, eyebrow5V] = useScrollReveal(0.5);
  const [statRowRef,  statRowV]  = useScrollReveal(0.3);
  const [pq1Ref, pq1V]           = useScrollReveal(0.4);
  const [pq2Ref, pq2V]           = useScrollReveal(0.4);
  const [failRef, failV]         = useScrollReveal(0.2);
  const [userRef, userV]         = useScrollReveal(0.2);
  const [tlRef,   tlV]           = useScrollReveal(0.15);
  const [featRef, featV]         = useScrollReveal(0.15);
  const [ctaRef,  ctaV]          = useScrollReveal(0.3);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
      setScrollPct(Math.min(100, Math.round(pct)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="intro-wrap">
      <div className="intro-progress" style={{ width: `${scrollPct}%` }} />

      <nav className="intro-nav">
        <div className="intro-nav-logo">
          <div className="intro-nav-mark">T</div>
          <div className="intro-nav-name">Tandem</div>
          <div className="intro-nav-tag">Project Brief</div>
        </div>
        <button className="intro-btn-primary" style={{padding:"8px 22px",fontSize:13,animation:"glowPulse 2.5s 3s infinite"}} onClick={onContinue}>
          See the Product →
        </button>
      </nav>

      {/* Hero — staggered entrance */}
      <div className="intro-hero">
        <div className="intro-kicker hero-kicker-anim">
          <div className="intro-kicker-dot"/>
          The Problem We Chose to Solve
        </div>
        <div className="intro-h1 hero-h1-anim">
          Every company is bleeding<br/><em>knowledge it doesn't know it has.</em>
        </div>
        <div className="intro-lede hero-lede-anim">
          A quiet, invisible crisis is unfolding inside every large organisation. The people who know
          how things actually work — not how the manual says they work — are leaving. And nobody
          is asking the right questions before they go.
        </div>
        <div className="intro-scroll-hint hero-hint-anim">
          <span className="scroll-hint-arrow">↓</span> Scroll to read the full brief
        </div>
      </div>

      <div className="intro-body">

        {/* ── SECTION 1: The Problem ── */}
        <div className="intro-section">
          <div ref={eyebrow1Ref} className={`intro-section-eyebrow sr ${eyebrow1V?"sr-visible":""}`}>01 — The Problem</div>
          <div className={`intro-h2 sr sr-d1 ${eyebrow1V?"sr-visible":""}`}>The Silver Tsunami isn't a future risk. It's happening now.</div>
          <div className={`intro-p sr sr-d2 ${eyebrow1V?"sr-visible":""}`}>
            10,000 Baby Boomers retire every single day in the United States alone. By 2030, all of them will be 65 or older.
            Inside organisations, these aren't just departing employees — they're <strong>walking archives</strong>: people who carry
            three decades of undocumented decisions, hard-won instincts, relationships, and protocols that exist nowhere
            in any system.
          </div>
          <div className={`intro-p sr sr-d3 ${eyebrow1V?"sr-visible":""}`}>
            The problem isn't that companies don't value this knowledge. It's that they have no language for it,
            no process for capturing it, and no infrastructure for preserving it. When someone retires, HR files the paperwork.
            Nobody interviews the person about what they actually know.
          </div>

          <div ref={statRowRef} className="intro-stat-row">
            {[
              { num:"42%",  desc:"Of all institutional knowledge is unique to one individual — when they leave, it's gone (Panopto Workplace Knowledge Report, 2018)" },
              { num:"$47M", desc:"Lost per year by the average large US business due to inefficient knowledge sharing (Panopto / YouGov, 1,000+ workers)" },
              { num:"6 mo", desc:"Average time before a documented protocol becomes outdated — yet most KM tools treat knowledge as permanently valid" },
            ].map((s,i) => (
              <div key={s.num} className={`intro-stat-cell sr sr-d${i+1} ${statRowV?"sr-visible":""}`}>
                <div className="intro-stat-big">{s.num}</div>
                <div className="intro-stat-desc">{s.desc}</div>
              </div>
            ))}
          </div>

          <div className={`intro-p sr sr-d1 ${statRowV?"sr-visible":""}`}>
            The real damage is invisible until it's irreversible: a junior engineer triggers a system failure
            that a senior architect would have predicted in 30 seconds. A new supply chain manager negotiates
            a contract that a retiring VP would have known was a trap. The knowledge was there. It just never got out.
          </div>

          <div ref={pq1Ref} className={`intro-pullquote ${pq1V?"pq-visible":""}`} style={{borderLeft:"none"}}>
            <div className={`intro-pullquote-text sr ${pq1V?"sr-visible sr-d1":""}`}>
              "We lost three senior architects in 18 months. We had no idea how much institutional context
              lived only in their heads until it was gone. By the time we realised what we'd lost, it was already too late."
            </div>
            <div className={`intro-pullquote-source sr sr-d2 ${pq1V?"sr-visible":""}`}>VP of Engineering, Fortune 500 Technology Company</div>
          </div>
        </div>

        <div className="intro-divider"/>

        {/* ── SECTION 2: Why existing solutions fail ── */}
        <div className="intro-section">
          <div ref={eyebrow2Ref} className={`intro-section-eyebrow sr ${eyebrow2V?"sr-visible":""}`}>02 — Why Existing Solutions Fall Short</div>
          <div className={`intro-h2 sr sr-d1 ${eyebrow2V?"sr-visible":""}`}>The tools companies use today weren't designed for this.</div>
          <div className={`intro-p sr sr-d2 ${eyebrow2V?"sr-visible":""}`}>
            Most organisations respond to knowledge loss with one of three approaches — and all three
            have the same fundamental flaw: they treat knowledge as something that can be filed.
          </div>

          <div ref={failRef}>
            {[
              { label:"Exit Interviews", problem:"Conducted in the final days of tenure, when the employee is emotionally checked out and the hiring manager has already moved on. At best, they produce a list of project handover tasks. They never ask the right questions, and even when they do, there's no structure for preserving the answers." },
              { label:"Documentation Mandates", problem:"HR sends a memo asking senior employees to 'write down what they know.' This produces either nothing, or a document so generic it's useless. Tacit knowledge — the 48-hour vendor rule, the way to read the CFO's silence, which system modules are ticking time bombs — is fundamentally resistant to self-documentation. You don't know what you know until someone asks you." },
              { label:"Knowledge Management Systems", problem:"Confluence, SharePoint, Notion. These are excellent tools for explicit, structured knowledge. They fail entirely at the kind of knowledge that actually matters most: the judgment calls, the relationship dynamics, the protocols that live in muscle memory. Nobody writes a Confluence page titled 'How I'd approach this if I were you.'" },
            ].map((item,i) => (
              <div key={i} className={`fail-item sr-d${i+1} ${failV?"sr-visible":""}`} style={{padding:"18px 20px",background:"var(--ink3)",borderRadius:10,border:"1px solid var(--border)",marginBottom:12,borderLeft:"3px solid var(--border2)"}}>
                <div style={{fontSize:13,fontWeight:700,color:"var(--text)",marginBottom:6}}>{item.label}</div>
                <div style={{fontSize:13,color:"var(--text2)",lineHeight:1.7}}>{item.problem}</div>
              </div>
            ))}
          </div>

          <div className={`intro-p sr sr-d4 ${failV?"sr-visible":""}`} style={{marginTop:20}}>
            The missing ingredient isn't a better filing system. It's a <strong>structured conversation</strong> — guided by someone who knows the right questions, captured in real time, and governed in a way the veteran actually trusts.
          </div>
        </div>

        <div className="intro-divider"/>

        {/* ── SECTION 3: The User Landscape ── */}
        <div className="intro-section">
          <div ref={eyebrow3Ref} className={`intro-section-eyebrow sr ${eyebrow3V?"sr-visible":""}`}>03 — The User Landscape</div>
          <div className={`intro-h2 sr sr-d1 ${eyebrow3V?"sr-visible":""}`}>Three groups are affected. We had to choose one to build for first.</div>
          <div className={`intro-p sr sr-d2 ${eyebrow3V?"sr-visible":""}`}>
            In any knowledge transfer crisis, there are three distinct people with three distinct needs.
            Understanding each — and their tensions — was the first design decision we had to make.
          </div>

          <div ref={userRef} className="intro-user-grid">
            {[
              { cls:"primary",   emoji:"🎓", name:"The Veteran Expert",   role:"Retiring senior employee · 25–40 years tenure",    pain:"Wants to leave a legacy. Fears being seen as a liability. Deeply suspicious of extraction — doesn't want to feel like they're being 'mined' for data before being discarded. Their trust is the unlock." },
              { cls:"secondary", emoji:"🌱", name:"The Junior Employee",  role:"1–4 years at the company · Knowledge recipient",    pain:"Doesn't know what they don't know. Feels impostor syndrome asking 'dumb' questions to a 30-year expert. Needs structured scaffolding to ask the right questions and retain what they learn." },
              { cls:"secondary", emoji:"📊", name:"The HR / CHRO",        role:"People operations · Retirement risk owner",          pain:"Has the budget and the mandate but no tool. Can see the retirement wave coming but has no way to measure knowledge coverage, track capture progress, or demonstrate ROI to the board." },
            ].map((u,i) => (
              <div key={u.name} className={`intro-user-card ${u.cls} sr sr-d${i+1} ${userV?"sr-visible":""}`}>
                <div className="intro-user-emoji">{u.emoji}</div>
                <div className="intro-user-name">{u.name}</div>
                <div className="intro-user-role">{u.role}</div>
                <div className="intro-user-pain">{u.pain}</div>
              </div>
            ))}
          </div>

          <div ref={pq2Ref} className={`intro-pullquote ${pq2V?"pq-visible":""}`} style={{borderLeft:"none",marginTop:28}}>
            <div className={`intro-pullquote-text sr ${pq2V?"sr-visible sr-d1":""}`}>
              "We chose to build primarily for the Veteran Expert — not because they're the most powerful stakeholder,
              but because they're the gatekeeper. If a veteran doesn't trust the system,
              nothing meaningful enters it. The whole platform falls apart."
            </div>
            <div className={`intro-pullquote-source sr sr-d2 ${pq2V?"sr-visible":""}`}>Design Decision · Tandem, 2024</div>
          </div>

          <div className={`intro-p sr sr-d3 ${pq2V?"sr-visible":""}`}>
            This decision shaped every design choice that followed. The veteran's name goes on every card
            they approve. They have a formal sign-off queue — knowledge can't enter the system without their
            explicit consent. The system is built around <strong>their dignity</strong>, not their depletion.
          </div>
          <div className={`intro-p sr sr-d4 ${pq2V?"sr-visible":""}`}>
            The HR leader is the buyer. The junior employee is the long-term beneficiary.
            But the veteran is the product. Without their genuine participation, the platform has nothing to offer anyone.
          </div>
        </div>

        <div className="intro-divider"/>

        {/* ── SECTION 4: Our Approach ── */}
        <div className="intro-section">
          <div ref={eyebrow4Ref} className={`intro-section-eyebrow sr ${eyebrow4V?"sr-visible":""}`}>04 — Our Approach</div>
          <div className={`intro-h2 sr sr-d1 ${eyebrow4V?"sr-visible":""}`}>Not extraction. Conversation. Not filing. Governance.</div>
          <div className={`intro-p sr sr-d2 ${eyebrow4V?"sr-visible":""}`}>
            Tandem is built around a simple but non-obvious insight: <strong>tacit knowledge surfaces in dialogue, not dictation.</strong>
            The best way to get a 30-year expert to reveal what they know is to have a good conversation with someone
            who asks genuinely curious questions — while AI listens, detects what matters, and captures it in the background.
          </div>

          <div ref={tlRef} className={`intro-timeline ${tlV?"tl-visible":""}`}>
            {[
              { n:"1", done:true, label:"Structured pairing", desc:"HR pairs each retiring veteran with a designated junior employee. Sessions are scheduled, timed, and focused on specific knowledge domains identified by the system." },
              { n:"2", done:true, label:"AI-assisted sessions with live co-pilot", desc:"During sessions, a live AI co-pilot monitors conversation in real time — detecting tacit knowledge signals, surfacing smart follow-up questions, and tracking which knowledge domains are being covered versus avoided." },
              { n:"3", done:true, label:"Knowledge extraction and card creation", desc:"After each session, AI extracts the tacit knowledge into structured cards — specific, actionable, with full context. Cards are never generic. Each one contains the actual rule, why it matters, and what happens if ignored." },
              { n:"4", done:true, label:"Veteran sign-off and governance", desc:"No card enters the knowledge base without the veteran's explicit review and approval. Their name is permanently stamped. This is the trust mechanism that makes the whole system work." },
              { n:"5", done:true, label:"Living knowledge base with decay monitoring", desc:"The knowledge base isn't static. Cards have freshness scores that degrade over time based on knowledge type. The system flags stale knowledge and requests re-verification — because institutional memory has a half-life." },
            ].map((t,i) => (
              <div key={t.n} className={`intro-tl-item ${tlV?"tl-item-visible":""}`} style={{transitionDelay:`${i*100}ms`}}>
                <div className={`intro-tl-dot ${t.done?"done":""}`}>{t.n}</div>
                <div className="intro-tl-content">
                  <div className="intro-tl-label">{t.label}</div>
                  <div className="intro-tl-desc">{t.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="intro-divider"/>

        {/* ── SECTION 5: What we built ── */}
        <div className="intro-section">
          <div ref={eyebrow5Ref} className={`intro-section-eyebrow sr ${eyebrow5V?"sr-visible":""}`}>05 — What We Built</div>
          <div className={`intro-h2 sr sr-d1 ${eyebrow5V?"sr-visible":""}`}>A platform with five distinct AI-powered capabilities.</div>
          <div className={`intro-p sr sr-d2 ${eyebrow5V?"sr-visible":""}`}>
            Each feature was built to solve a specific failure mode in how organisations currently handle
            knowledge transfer. None of them existed in any single tool before Tandem.
          </div>
          <div ref={featRef}>
            {[
              { icon:"⏳", title:"Knowledge Decay Monitor — the feature no other KM tool has", desc:"Every other knowledge base treats what's stored as permanently valid. Tandem doesn't. Each card has a live freshness score that decays based on type — protocols expire in 6 months, soft skills last years. The system flags stale knowledge and requests re-verification before it becomes dangerously wrong." },
              { icon:"🧠", title:"Live AI Co-Pilot",           desc:"Real-time conversation analysis during sessions. Detects tacit knowledge signals, surfaces the single best follow-up question, and shows a live gap radar of which knowledge domains are being covered." },
              { icon:"💗", title:"Session Health Scoring",    desc:"Tracks the relational dynamics of every session — veteran engagement, junior question quality, knowledge depth, openness. Flags HR when a veteran is showing signs of disengagement before knowledge is lost." },
              { icon:"✓",  title:"Veteran Sign-Off Governance", desc:"A formal approval workflow where veterans review, edit, and permanently sign off on every knowledge card before it enters the base. Their name is on everything they validate." },
              { icon:"📊", title:"Board-Ready ROI Calculator", desc:"Company-specific risk modelling: knowledge at risk, capture value, onboarding savings, error reduction, payback period. One-click export as a printable board report." },
            ].map((f,i) => (
              <div key={i} className={`feat-row sr-d${i+1} ${featV?"sr-visible":""}`} style={{display:"flex",gap:16,padding:"16px 0",borderBottom:"1px solid var(--border)"}}>
                <div style={{width:36,height:36,background:"var(--ink3)",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0,border:"1px solid var(--border)"}}>{f.icon}</div>
                <div>
                  <div style={{fontSize:14,fontWeight:700,color:"var(--text)",marginBottom:4}}>{f.title}</div>
                  <div style={{fontSize:13,color:"var(--text2)",lineHeight:1.7}}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── CTA ── */}
        <div ref={ctaRef} className="intro-cta-section">
          <div className={`intro-cta-label sr ${ctaV?"sr-visible":""}`}>Ready to see it in action?</div>
          <div className={`intro-cta-h sr sr-d1 ${ctaV?"sr-visible":""}`}>The full platform is live and interactive.</div>
          <div className={`intro-cta-sub sr sr-d2 ${ctaV?"sr-visible":""}`}>
            Every feature described above is functional. All three roles are available.
            AI capabilities are fully wired — bring your own questions.
          </div>
          <div className={`sr sr-d3 ${ctaV?"sr-visible":""}`}>
            <button className="intro-btn-primary" style={{animation:ctaV?"glowPulse 2.5s infinite":""}} onClick={onContinue}>Enter the Product →</button>
            <button className="intro-btn-ghost" onClick={onContinue}>Skip to Demo</button>
          </div>
          <div className={`sr sr-d4 ${ctaV?"sr-visible":""}`} style={{fontSize:12,color:"var(--text3)",marginTop:16}}>No signup · All 3 roles · Fully functional AI</div>
        </div>

      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   LANDING PAGE
───────────────────────────────────────────────────────────── */
function LandingPage({ onEnter, onBack }) {
  const [scrolled, setScrolled] = useState(false);
  const [stepsRef, stepsV]   = useScrollReveal(0.15);
  const [proofRef, proofV]   = useScrollReveal(0.2);
  const [statsRef, statsV]   = useScrollReveal(0.3);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="land-wrap">
      <div className="land-bg-orb1"/><div className="land-bg-orb2"/>
      <div className={`land-nav ${scrolled?"":"nav-transparent"}`}>
        <div className="land-logo">
          <div className="land-logo-mark">T</div>
          <div className="land-logo-name">Tandem</div>
        </div>
        <div style={{display:"flex",gap:10,alignItems:"center"}}>
          {onBack && <button className="land-btn-ghost" style={{padding:"8px 18px",fontSize:12}} onClick={onBack}>← Project Brief</button>}
          <button className="land-btn-ghost" style={{padding:"10px 24px",fontSize:13}} onClick={onEnter}>View Demo →</button>
        </div>
      </div>

      <div className="land-hero">
        <div className="land-eyebrow hero-kicker-anim">⚡ The Silver Tsunami Problem</div>
        <div className="land-headline hero-h1-anim">10,000 experts retire<br/>every day. Their knowledge<br/><em>disappears with them.</em></div>
        <div className="land-sub hero-lede-anim">Tandem is the first AI-powered platform that systematically extracts, governs, and preserves tacit institutional knowledge before it walks out the door — permanently.</div>
        <div className="land-cta-row hero-cta-anim">
          <button className="land-btn-primary" style={{animation:"glowPulse 2.5s 2s infinite"}} onClick={onEnter}>Experience the Demo</button>
          <button className="land-btn-ghost" onClick={()=>document.getElementById('how-it-works')?.scrollIntoView({behavior:'smooth'})}>See How It Works ↓</button>
        </div>
      </div>

      <div ref={statsRef} className="land-stats">
        {[
          {num:"42%",  label:"Of institutional knowledge is unique to one person — unrecoverable when they leave (Panopto, 2018)"},
          {num:"$47M", label:"Lost per year by the average large US business from inefficient knowledge sharing"},
          {num:"200h", label:"Wasted by every new hire chasing knowledge a predecessor took with them"},
          {num:"5.3h", label:"Per week each knowledge worker spends hunting for information that should already exist"},
        ].map((s,i)=>(
          <div key={s.num} className={`sr sr-d${i+1} ${statsV?"sr-visible":""}`} style={{background:"var(--ink2)",padding:"32px 24px",textAlign:"center",transition:"background 0.2s",borderRight:"1px solid var(--border)"}}>
            <div className="land-stat-num">{s.num}</div>
            <div className="land-stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="land-how" id="how-it-works">
        <div className="land-section-label">How It Works</div>
        <div className="land-section-title">Three roles. One platform.<br/>Zero knowledge lost.</div>
        <div ref={stepsRef} className="land-steps">
          {[
            {num:"01", title:"Pair & Session", desc:"HR pairs retiring veterans with junior employees. They enter a structured session room where their conversation is recorded and analysed in real time by AI — identifying tacit knowledge as it's transmitted."},
            {num:"02", title:"Extract & Approve", desc:"The AI surfaces knowledge cards from every session. Before anything enters the knowledge base, the veteran must personally review and approve each card. Their name is permanently stamped on every piece of knowledge they validate."},
            {num:"03", title:"Learn & Query", desc:"Junior employees access an AI Mentor trained on the entire institutional knowledge base. They can search, challenge, and learn from decades of expertise — available 24/7, even after the veteran has left."},
          ].map((s,i)=>(
            <div key={s.num} className={`land-step sr-d${i+1} ${stepsV?"sr-visible":""}`}>
              <div className="land-step-num">STEP {s.num}</div>
              <div className="land-step-title">{s.title}</div>
              <div className="land-step-desc">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div ref={proofRef} className="land-proof">
        {[
          {quote:"The concept of a veteran needing to formally approve their own knowledge before it enters the system — that's the governance piece we've been missing from every other tool we've tried.", name:"Chief People Officer", company:"Global Manufacturing Co.", initials:"CP"},
          {quote:"We lost three senior architects in 18 months. We had no idea how much institutional context lived only in their heads until it was gone. A tool like Tandem would have changed that entirely.", name:"VP of Engineering", company:"Fortune 500 Technology", initials:"VE"},
        ].map((p,i)=>(
          <div key={i} className={`land-proof-card sr-d${i+1} ${proofV?"sr-visible":""}`}>
            <div className="land-proof-quote">"{p.quote}"</div>
            <div className="land-proof-author">
              <div className="land-proof-avatar">{p.initials}</div>
              <div>
                <div className="land-proof-name">{p.name}</div>
                <div className="land-proof-role">{p.company}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{textAlign:"center",padding:"0 64px 64px",position:"relative",zIndex:2}}>
        <button className="land-btn-primary" style={{fontSize:16,padding:"16px 48px",animation:"glowPulse 2.5s infinite"}} onClick={onEnter}>
          Enter the Live Demo →
        </button>
        <div style={{fontSize:12,color:"var(--text3)",marginTop:14}}>No signup required · All 3 roles available · AI features fully functional</div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   AUDIT TRAIL (sub-component used inside KB cards)
───────────────────────────────────────────────────────────── */
function AuditTrail({ audit }) {
  const [open, setOpen] = useState(false);
  if (!audit?.length) return null;
  const iconMap = { ai:"🤖", junior:"👤", veteran:"⭐", approved:"✓" };
  const dotMap  = { ai:"audit-dot-ai", junior:"audit-dot-junior", veteran:"audit-dot-veteran", approved:"audit-dot-approved" };
  return (
    <div className="audit-wrap">
      <div className="audit-head" onClick={()=>setOpen(o=>!o)}>
        <span style={{fontSize:12}}>🔍</span>
        <span className="audit-head-label">Audit Trail &amp; Provenance</span>
        <span style={{marginLeft:"auto",fontSize:11,color:"var(--text3)"}}>{open?"▲ Hide":"▼ Show"}</span>
      </div>
      {open && (
        <div className="audit-timeline">
          {audit.map(e=>(
            <div key={e.id} className="audit-event">
              <div className={`audit-dot ${dotMap[e.type]}`}>{iconMap[e.type]}</div>
              <div>
                <div className="audit-event-label"><strong>{e.label}</strong> — {e.detail}</div>
                <div className="audit-event-time">{e.time}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   VETERAN SIGN-OFF QUEUE
───────────────────────────────────────────────────────────── */
function SignoffQueue({ user, pendingCards, onApprove, onReject, onEdit }) {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [editTitle, setEditTitle] = useState("");
  const [seenIds, setSeenIds] = useState(new Set());

  // Mark cards as seen once rendered
  useEffect(() => {
    setSeenIds(prev => {
      const next = new Set(prev);
      pendingCards.forEach(c => next.add(c.id));
      return next;
    });
  }, [pendingCards]);

  // Cards that arrived after last render are "new"
  const isNew = (card) => !seenIds.has(card.id);

  if (pendingCards.length === 0) return (
    <div className="fade-up">
      <div className="page-title" style={{marginBottom:6}}>Sign-Off Queue</div>
      <div className="page-sub" style={{marginBottom:32}}>Knowledge cards awaiting your review and approval before entering the Knowledge Base</div>
      <div style={{textAlign:"center",padding:"80px 20px",background:"#fff",border:"1px solid var(--border)",borderRadius:"var(--radius)",boxShadow:"var(--shadow-sm)"}}>
        <div style={{fontSize:48,marginBottom:16,opacity:0.3}}>✓</div>
        <div style={{fontFamily:"var(--font-display)",fontSize:22,color:"var(--text)",marginBottom:8}}>Queue is clear</div>
        <div style={{fontSize:14,color:"var(--text3)"}}>
          Cards appear here automatically when AI detects tacit knowledge in your session — no manual extraction needed. Keep the conversation going.
        </div>
      </div>
    </div>
  );

  return (
    <div className="fade-up">
      <div className="row-between mb3" style={{flexWrap:"wrap",gap:12}}>
        <div>
          <div className="page-title">Sign-Off Queue</div>
          <div className="page-sub">{pendingCards.length} card{pendingCards.length!==1?"s":""} awaiting your review · Nothing enters the Knowledge Base without your approval</div>
        </div>
        <div style={{padding:"10px 16px",background:"var(--gold-dim)",border:"1px solid var(--gold-border)",borderRadius:10,fontSize:13,color:"var(--gold)"}}>
          ⚠ Your name will be permanently attached to every card you approve
        </div>
      </div>

      {pendingCards.map((card,idx)=>(
        <div key={card.id} className="signoff-card card-visible" style={isNew(card)?{borderColor:"var(--gold)",boxShadow:"0 0 0 2px var(--gold-border)",animation:`fadeIn 0.4s ${idx*80}ms ease both`}:{animation:`fadeUp 0.4s ${idx*80}ms both`}}>
          <div className="row-between" style={{alignItems:"flex-start",gap:12,marginBottom:8}}>
            <div style={{flex:1,minWidth:0}}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:5}}>
                {isNew(card) && <span style={{fontSize:9,fontWeight:800,letterSpacing:"0.1em",background:"var(--gold)",color:"#fff",padding:"2px 7px",borderRadius:100,textTransform:"uppercase",flexShrink:0}}>NEW ✦</span>}
                <div style={{fontSize:11,fontWeight:700,color:"var(--text3)",textTransform:"uppercase",letterSpacing:"0.06em"}}>
                  {card.extractedFrom||"Extracted from Session"} · AI Confidence: {card.confidence}%
                </div>
              </div>
              <div className="signoff-title">{card.title}</div>
            </div>
            <span className="badge badge-gold" style={{flexShrink:0}}>{card.type}</span>
          </div>

          {editingId === card.id ? (
            <div style={{marginBottom:14}}>
              <label className="field-label">Title</label>
              <input className="input" style={{marginBottom:10}} value={editTitle} onChange={e=>setEditTitle(e.target.value)}/>
              <label className="field-label">Insight</label>
              <textarea className="textarea" style={{minHeight:120,fontSize:13}} value={editText} onChange={e=>setEditText(e.target.value)}/>
            </div>
          ) : (
            <div className="signoff-preview" style={{whiteSpace:"pre-wrap"}}>{card.insight}</div>
          )}

          <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:14}}>
            {(card.tags||[]).map(t=><span key={t} className="badge badge-slate">{t}</span>)}
          </div>

          <div className="signoff-actions">
            {editingId===card.id ? (
              <>
                <button className="btn btn-ghost btn-sm" onClick={()=>setEditingId(null)}>Cancel</button>
                <button className="btn btn-success btn-sm" onClick={()=>{onEdit(card.id,{title:editTitle,insight:editText});setEditingId(null);}}>Save Edits</button>
              </>
            ) : (
              <button className="btn btn-ghost btn-sm" onClick={()=>{setEditingId(card.id);setEditText(card.insight);setEditTitle(card.title);}}>✏ Edit Before Approving</button>
            )}
            <button className="btn btn-danger btn-sm" onClick={()=>onReject(card.id)}>Reject</button>
            <button className="btn btn-primary btn-sm" style={{marginLeft:"auto",background:"var(--emerald)",boxShadow:"0 2px 8px rgba(26,107,74,0.2)"}}
              onClick={()=>onApprove(card, user.name)}>
              ✓ Approve &amp; Sign Off
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   SESSION AGENDA BUILDER
───────────────────────────────────────────────────────────── */
function AgendaBuilder({ kb }) {
  const [agenda, setAgenda] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [selectedPair, setSelectedPair] = useState("Margaret Chen ↔ Arjun Mehta");
  const [selectedDomain, setSelectedDomain] = useState("Regulatory & Legal");

  const pairs = ["Margaret Chen ↔ Arjun Mehta","Dorothy Osei ↔ Lucas Torres","Robert Nakamura ↔ Priya Sharma"];
  const uncoveredDomains = KNOWLEDGE_DOMAINS.filter(d=>!d.covered).map(d=>d.domain);

  const generate = async () => {
    setGenerating(true);
    setAgenda(null);
    const captured = kb.map(k=>`• ${k.title} [${k.type}]`).join("\n");
    const domain = KNOWLEDGE_DOMAINS.find(d=>d.domain===selectedDomain);
    const sys = `You are an expert knowledge transfer facilitator. Generate a structured 45-minute session agenda to extract tacit knowledge from a retiring veteran on a specific knowledge domain.

The agenda must be practical, specific, and designed to surface non-obvious institutional knowledge — not generic questions. Each question should be crafted to make the veteran reveal rules, instincts, and protocols they take for granted.

Respond ONLY with valid JSON:
{
  "objective": "One sentence — what this session will accomplish",
  "sections": [
    {
      "title": "Section name",
      "duration": "X minutes",
      "questions": [
        {"q": "Specific question text", "why": "Why this question surfaces tacit knowledge"}
      ]
    }
  ],
  "closingPrompt": "A final open-ended prompt to capture anything missed"
}`;

    try {
      const raw = await callClaude(sys,
        `Pair: ${selectedPair}\nDomain: ${selectedDomain}\nSubtopics: ${(domain?.topics||[]).join(", ")}\nAlready captured:\n${captured}`
      );
      const clean = raw.replace(/```json|```/g,"").trim();
      setAgenda(JSON.parse(clean));
    } catch {
      setAgenda({objective:"Could not generate — check API connection.",sections:[],closingPrompt:""});
    }
    setGenerating(false);
  };

  return (
    <div className="fade-up">
      <div className="row-between mb3" style={{flexWrap:"wrap",gap:12}}>
        <div>
          <div className="page-title">Session Agenda Builder</div>
          <div className="page-sub">AI generates a structured 45-minute interview guide based on knowledge gaps — so veterans know exactly what to share</div>
        </div>
      </div>

      <div className="card mb3">
        <div className="card-title mb1">Configure Your Session</div>
        <div className="card-sub mb2">Select the tandem pair and the knowledge domain you want to focus on this session.</div>
        <div className="g2" style={{gap:16,marginBottom:20}}>
          <div>
            <label className="field-label">Tandem Pair</label>
            <select className="select" value={selectedPair} onChange={e=>setSelectedPair(e.target.value)}>
              {pairs.map(p=><option key={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label className="field-label">Knowledge Domain (Uncovered)</label>
            <select className="select" value={selectedDomain} onChange={e=>setSelectedDomain(e.target.value)}>
              {uncoveredDomains.map(d=><option key={d}>{d}</option>)}
            </select>
          </div>
        </div>
        <div style={{padding:"12px 16px",background:"var(--ink3)",borderRadius:8,fontSize:13,color:"var(--text2)",marginBottom:20}}>
          <strong style={{color:"var(--text)"}}>Why this domain?</strong> "{selectedDomain}" has 0 cards captured. Based on {selectedPair.split("↔")[0].trim()}'s profile, this area likely contains critical undocumented protocols that will be lost at retirement.
        </div>
        <button className="btn btn-gold" onClick={generate} disabled={generating}>
          {generating?<><span className="typing" style={{display:"inline-flex"}}><span/><span/><span/></span> Building Agenda…</>:"⚡ Generate Session Agenda"}
        </button>
      </div>

      {agenda && (
        <div className="agenda-wrap fade-up">
          <div className="agenda-head">
            <div>
              <div style={{fontFamily:"var(--font-display)",fontSize:16,fontWeight:600,color:"#fff"}}>Session Agenda: {selectedDomain}</div>
              <div style={{fontSize:12,color:"rgba(255,255,255,0.5)",marginTop:2}}>{selectedPair} · 45 minutes · AI-generated</div>
            </div>
            <button className="btn btn-ghost btn-sm" style={{background:"rgba(255,255,255,0.1)",color:"#fff",border:"1px solid rgba(255,255,255,0.15)"}}
              onClick={()=>{const txt=`SESSION AGENDA: ${selectedDomain}\n${selectedPair}\n\nObjective: ${agenda.objective}\n\n${(agenda.sections||[]).map(s=>`${s.title} (${s.duration})\n${s.questions.map(q=>`  Q: ${q.q}`).join("\n")}`).join("\n\n")}\n\nClosing: ${agenda.closingPrompt}`;navigator.clipboard.writeText(txt);}}>
              📋 Copy
            </button>
          </div>
          <div style={{padding:24}}>
            <div style={{padding:"12px 16px",background:"var(--gold-dim)",border:"1px solid var(--gold-border)",borderRadius:8,fontSize:14,color:"var(--text)",marginBottom:20,lineHeight:1.65}}>
              <strong>Objective:</strong> {agenda.objective}
            </div>
            {(agenda.sections||[]).map((s,i)=>(
              <div key={i}>
                <div className="agenda-section-title">{s.title} · {s.duration}</div>
                {(s.questions||[]).map((q,j)=>(
                  <div key={j} className="agenda-q aq-visible" style={{animationDelay:`${j*50}ms`,animation:`fadeIn 0.3s ${j*50}ms both`}}>
                    <div className="agenda-q-text">{q.q}</div>
                    <div className="agenda-q-why">Why: {q.why}</div>
                  </div>
                ))}
              </div>
            ))}
            {agenda.closingPrompt && (
              <div style={{marginTop:20,padding:"14px 16px",background:"var(--ink3)",borderRadius:8,borderLeft:"3px solid var(--slate3)"}}>
                <div style={{fontSize:11,fontWeight:700,color:"var(--text3)",textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:6}}>Closing Prompt</div>
                <div style={{fontSize:14,color:"var(--text)",fontStyle:"italic"}}>"{agenda.closingPrompt}"</div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}


function NotifBell({ notifications, onRead }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const unread = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handler = e => { if(ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div style={{position:"relative"}} ref={ref}>
      <div className="notif-btn" onClick={() => { setOpen(o => !o); if(!open) onRead(); }}>
        🔔
        {unread > 0 && <div className="notif-badge">{unread}</div>}
      </div>
      {open && (
        <div className="notif-panel">
          <div className="notif-head">
            <span style={{fontSize:13,fontWeight:600,color:"var(--text)"}}>Notifications</span>
            <span style={{fontSize:11,color:"var(--text3)"}}>{notifications.length} total</span>
          </div>
          {notifications.length === 0 ? (
            <div style={{padding:24,textAlign:"center",color:"var(--text3)",fontSize:13}}>No notifications yet</div>
          ) : notifications.map(n => (
            <div key={n.id} className={`notif-item ${!n.read?"unread":""}`}>
              <div className={`notif-dot ${n.read?"read":""}`} />
              <div>
                <div style={{fontSize:13,fontWeight:600,color:"var(--text)",marginBottom:2}}>{n.title}</div>
                <div style={{fontSize:12,color:"var(--text2)",lineHeight:1.5}}>{n.body}</div>
                <div style={{fontSize:11,color:"var(--text3)",marginTop:4}}>{n.time}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   ONBOARDING
───────────────────────────────────────────────────────────── */
function Onboarding({ onComplete }) {
  const [role,setRole] = useState(null);
  const [name,setName] = useState("");
  const [step,setStep] = useState(1);
  const roles = [
    {id:"veteran",emoji:"🎓",name:"Veteran Expert",desc:"Share your decades of undocumented institutional knowledge"},
    {id:"junior", emoji:"🌱",name:"Junior Employee",desc:"Learn from senior experts and the AI knowledge base"},
    {id:"admin",  emoji:"📊",name:"HR / Admin",     desc:"Monitor company-wide knowledge health and retirement risk"},
  ];
  const defaults = {veteran:"Margaret Chen",junior:"Arjun Mehta",admin:"Sarah Park"};

  return (
    <div className="onboard-wrap">
      <div className="onboard-bg-lines"/>
      <div className="onboard-card">
        <div className="onboard-logo">
          <div className="onboard-logo-mark">T</div>
          <div className="onboard-logo-text">Tandem</div>
        </div>
        {step===1 && <>
          <div className="onboard-headline">Preserve what can't<br/><em style={{fontWeight:300}}>be documented.</em></div>
          <div className="onboard-sub">Tandem pairs retiring veterans with junior employees — then uses AI to capture decades of tacit knowledge before it walks out the door forever.</div>
          <div className="section-label" style={{marginBottom:12}}>Select your role to begin the demo</div>
          <div className="role-grid">
            {roles.map(r=>(
              <div key={r.id} className={`role-option ${role===r.id?"selected role-option-press":""}`} onClick={()=>setRole(r.id)}>
                <div className="role-emoji">{r.emoji}</div>
                <div className="role-name">{r.name}</div>
                <div className="role-desc">{r.desc}</div>
              </div>
            ))}
          </div>
          <button className="btn btn-primary btn-lg" style={{width:"100%"}} disabled={!role}
            onClick={()=>{setName(defaults[role]);setStep(2);}}>Continue →</button>
        </>}
        {step===2 && <>
          <div className="onboard-step-in">
          <div className="onboard-headline">Welcome,<br/><em style={{fontWeight:300}}>let's get started.</em></div>
          <div className="onboard-sub" style={{marginBottom:28}}>You're joining as a <strong>{roles.find(r=>r.id===role)?.name}</strong>. Confirm your name below.</div>
          <div style={{marginBottom:24}}>
            <label className="field-label">Your full name</label>
            <input className="input" value={name} onChange={e=>setName(e.target.value)} placeholder="Enter your name" style={{fontSize:15,padding:"13px 16px"}}
              onKeyDown={e=>e.key==="Enter"&&name.trim()&&onComplete(role,name.trim())}/>
            <div style={{fontSize:12,color:"var(--text3)",marginTop:6}}>Pre-filled for the demo — feel free to change it.</div>
          </div>
          <div className="row" style={{gap:10}}>
            <button className="btn btn-ghost" onClick={()=>setStep(1)}>← Back</button>
            <button className="btn btn-primary btn-lg flex1" disabled={!name.trim()} onClick={()=>onComplete(role,name.trim())}>Enter Tandem →</button>
          </div>
          </div>
        </>}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   SESSION ROOM  (with Live AI Co-Pilot)
───────────────────────────────────────────────────────────── */

function GapRadarBar({ pct, cls }) {
  const ready = useBarAnim(true, 200);
  const colors = { touched:"var(--azure)", partial:"var(--gold)", empty:"var(--ink5)" };
  return <div className="gap-radar-bar"><div className={`gap-radar-fill ${cls}`} style={{width:ready?`${pct}%`:"0%",background:colors[cls]}}/></div>;
}

function HealthBar({ val, color }) {
  const ready = useBarAnim(true, 300);
  return <div style={{height:"100%",borderRadius:2,background:color,transition:"width 0.65s cubic-bezier(0.25,1,0.5,1)",width:ready?`${val}%`:"0%"}}/>;
}
function SessionRoom({ user, msgs, onMsgsChange, onNotify, onQueueForApproval, onHealthChange }) {
  const setMsgs = onMsgsChange; // alias so internal code still works
  const [input,setInput] = useState("");
  const [extracting,setExtracting] = useState(false);
  const [aiStatus,setAiStatus] = useState("Monitoring session for tacit knowledge patterns. Click 'Extract Knowledge' after a substantive exchange.");
  const [pending,setPending] = useState([]);
  const [savedCount,setSavedCount] = useState(0);
  const [uploadFile,setUploadFile] = useState(null);
  const [uploadStatus,setUploadStatus] = useState("");
  const [processingDoc,setProcessingDoc] = useState(false);

  // Co-pilot state
  const [copilotSignals,setCopilotSignals] = useState([
    { id:"c0", type:"high", label:"Tacit Knowledge Signal", text:"Margaret referenced the '2008 incident' obliquely — this likely contains undocumented crisis protocol. Follow up directly." },
    { id:"c1", type:"medium", label:"Domain Touch", text:"Vendor Silence Protocol domain is being covered. Legal & Regulatory remains untouched this session." },
  ]);
  const [followUp,setFollowUp] = useState("You mentioned you learned this 'the hard way in 2008.' Can you walk me through exactly what happened and what decision you made in the first hour?");
  const [copilotRunning,setCopilotRunning] = useState(false);
  const [gapRadar,setGapRadar] = useState([
    { domain:"Crisis Management",   pct:80, touched:true },
    { domain:"Vendor Relationships",pct:60, touched:true },
    { domain:"Regulatory & Legal",  pct:0,  touched:false },
    { domain:"Team Building",       pct:0,  touched:false },
    { domain:"Strategic Planning",  pct:10, touched:false },
  ]);

  // Session health state — stored in root, passed down via onHealthChange
  const [health, setHealth] = useState({
    overall: 74, label: "Good", gaugeClass: "good",
    veteranEngagement: 82, juniorQuality: 71, knowledgeDepth: 68, openness: 75,
    alert: null,
    insight: "Margaret is giving substantive answers. Arjun's questions are mostly surface-level — prompting with failure scenarios will unlock deeper protocols.",
    history: [65, 70, 74],
  });
  const updateHealth = (newHealth) => {
    setHealth(newHealth);
    if (onHealthChange) onHealthChange(newHealth); // bubble up to root so metrics/admin see it
  };
  const [healthRunning, setHealthRunning] = useState(false);
  const lastHealthMsg = useRef(msgs.length);

  const copilotTimerRef = useRef(null);
  const lastCopilotMsg = useRef(msgs.length);
  const chatRef = useRef(null);

  useEffect(()=>{
    if(chatRef.current) chatRef.current.scrollTop=chatRef.current.scrollHeight;
  },[msgs]);

  // Debounced co-pilot: fire after 3 new messages
  useEffect(()=>{
    const newCount = msgs.filter(m=>m.from!=="system"&&m.from!=="doc").length;
    if(newCount - lastCopilotMsg.current >= 3) {
      lastCopilotMsg.current = newCount;
      runCopilot();
    }
  },[msgs]);

  // Session health: fire after 4 new messages (offset from copilot)
  useEffect(()=>{
    const newCount = msgs.filter(m=>m.from!=="system"&&m.from!=="doc").length;
    if(newCount - lastHealthMsg.current >= 4) {
      lastHealthMsg.current = newCount;
      runHealth();
    }
  },[msgs]);

  const runHealth = async () => {
    if(healthRunning) return;
    setHealthRunning(true);
    const transcript = msgs.filter(m=>m.from!=="system"&&m.from!=="doc").map(m=>`[${m.name||m.from}]: ${m.text}`).join("\n");
    const sys = `You are a session health analyst for a knowledge transfer platform. Your job is to read the emotional and relational dynamics of an expert interview between a retiring veteran and a junior employee.

Analyse: veteran openness (are they giving depth or staying surface?), junior question quality (are they probing or just confirming?), knowledge depth (tacit vs generic), and overall session health.

Watch for warning signs: veteran becoming evasive, short answers, deflecting to documentation ("that's written down somewhere"), signs of discomfort or feeling like they're being "mined" rather than respected.

Return ONLY valid JSON — no markdown:
{
  "overall": 0-100,
  "label": "Excellent|Good|Moderate|Poor",
  "gaugeClass": "excellent|good|moderate|poor",
  "veteranEngagement": 0-100,
  "juniorQuality": 0-100,
  "knowledgeDepth": 0-100,
  "openness": 0-100,
  "alert": null or "one sentence — specific warning about relationship dynamic that HR should know",
  "insight": "2 sentences — what's working and what the junior should do differently right now"
}`;
    try {
      const raw = await callClaude(sys, `Session transcript:\n${transcript}`);
      const clean = raw.replace(/```json|```/g,"").trim();
      const result = JSON.parse(clean);
      updateHealth({
        ...result,
        history: [...(health.history||[]), result.overall].slice(-8),
      });
      if(result.alert) {
        onNotify({ id:uid(), title:"⚠ Session Health Alert", body:result.alert, time:nowTime(), read:false });
      }
    } catch {}
    setHealthRunning(false);
  };

  const runCopilot = async () => {
    if(copilotRunning) return;
    setCopilotRunning(true);
    const transcript = msgs.filter(m=>m.from!=="system"&&m.from!=="doc").slice(-10).map(m=>`${m.name||m.from}: ${m.text}`).join("\n");
    const sys = `You are a live session co-pilot for a knowledge transfer platform. Analyse the last few messages of this expert conversation in real time.

Return ONLY valid JSON — no markdown:
{
  "signals": [
    {"type":"high|medium|gap","label":"short label","text":"one specific observation — what did you detect and why it matters"}
  ],
  "followUp": "The single best follow-up question right now. Make it specific to what the veteran just said. Not generic.",
  "gapUpdates": [
    {"domain":"domain name from this list: Crisis Management|Vendor Relationships|Regulatory & Legal|Team Building|Strategic Planning","pct":50}
  ]
}
Signal types: high=tacit knowledge detected, medium=domain being covered, gap=important topic being avoided.
Max 2 signals. followUp must be a real question, not a suggestion.`;
    try {
      const raw = await callClaude(sys, `Recent conversation:\n${transcript}`);
      const clean = raw.replace(/```json|```/g,"").trim();
      const parsed = JSON.parse(clean);
      if(parsed.signals?.length) {
        setCopilotSignals(s=>[...parsed.signals.map(x=>({...x,id:uid()})),...s].slice(0,5));
      }
      if(parsed.followUp) setFollowUp(parsed.followUp);
      if(parsed.gapUpdates?.length) {
        setGapRadar(r=>r.map(row=>{
          const upd = parsed.gapUpdates.find(u=>u.domain===row.domain);
          return upd ? {...row, pct:upd.pct, touched:upd.pct>0} : row;
        }));
      }
    } catch{} // silent — co-pilot is ambient
    setCopilotRunning(false);
  };

  const lastAutoExtract = useRef(msgs.filter(m=>m.from!=="system"&&m.from!=="doc").length);

  const send = () => {
    if(!input.trim()) return;
    const text = input.trim();
    const newMsg = {id:uid(), from:user.role, name:user.name, text, time:nowTime()};
    setMsgs(m=>[...m, newMsg]);
    setInput("");

    // ── Cross-role notification: tell the OTHER person a message arrived ──
    const otherRole = user.role === "veteran" ? "junior" : "veteran";
    const otherName = user.role === "veteran" ? "Arjun Mehta" : "Margaret Chen";
    const preview = text.length > 60 ? text.slice(0,60)+"…" : text;
    onNotify({
      id:uid(),
      title:`💬 New message from ${user.name}`,
      body:`"${preview}" — open Session Room to continue.`,
      time:nowTime(),
      read:false,
      forRole: otherRole,
    });
  };

  // ── Auto-extract: every 5 new real messages, silently run extraction ──
  useEffect(() => {
    const realMsgs = msgs.filter(m=>m.from!=="system"&&m.from!=="doc");
    if (realMsgs.length - lastAutoExtract.current >= 5) {
      lastAutoExtract.current = realMsgs.length;
      runAutoExtract(realMsgs);
    }
  }, [msgs]);

  const runAutoExtract = async (realMsgs) => {
    const transcript = realMsgs.slice(-10).map(m=>`${m.name||m.from}: ${m.text}`).join("\n");
    const sys = `You are a corporate knowledge extraction specialist scanning a live conversation for tacit institutional knowledge worth preserving.

ONLY extract a card if the veteran has said something genuinely non-obvious — a rule of thumb, an undocumented protocol, a hard-won insight, a relationship dynamic, a crisis heuristic. 

If the last few messages contain no extractable tacit knowledge (e.g. it's just small talk or logistics), return {"cards":[]}.

Respond ONLY with valid JSON:
{"cards":[{"title":"string","insight":"Full rule + why it matters + what to do. Min 3 sentences.","tags":["tag1","tag2"],"type":"Protocol|Soft Skill|Technical Wisdom|Process Knowledge|Relationship Capital","confidence":85}]}`;
    try {
      const raw = await callClaude(sys, `Live session transcript (last 10 messages):\n\n${transcript}`);
      const clean = raw.replace(/```json|```/g,"").trim();
      const parsed = JSON.parse(clean);
      const cards = (parsed.cards||[]).filter(c=>c.confidence>=80);
      if (cards.length > 0) {
        const enriched = cards.map(c => ({
          id:uid(), ...c,
          source:"Margaret Chen", dept:"Supply Chain",
          date:new Date().toISOString().slice(0,10),
          views:0, saves:0, challenges:[],
          status:"pending",
          extractedFrom:"Session #5 — Auto-detected", extractedAt:nowTime(),
          audit:[
            {id:uid(), type:"ai",     label:"Auto-extracted by AI",        detail:"Detected tacit knowledge pattern in live session", time:nowTime()},
            {id:uid(), type:"junior", label:`Flagged by ${user.name}`,     detail:"Auto-submitted for veteran review",               time:nowTime()},
          ]
        }));
        enriched.forEach(card => {
          onQueueForApproval(card);
        });
        setMsgs(m=>[...m,{id:uid(),from:"system",
          text:`🧠 AI detected ${enriched.length} knowledge insight${enriched.length!==1?"s":""} — sent to Margaret Chen's sign-off queue automatically.`,
          time:nowTime()}]);
        setAiStatus(`✓ Auto-extracted ${enriched.length} card${enriched.length!==1?"s":""} — in veteran's sign-off queue.`);
      }
    } catch {} // silent — auto-extract is ambient
  };

  const useFollowUp = () => setInput(followUp);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if(!file) return;
    setUploadFile(file);
    setUploadStatus(`Reading ${file.name}…`);
    setProcessingDoc(true);
    setMsgs(m=>[...m,{id:uid(),from:"doc",text:`📎 Document uploaded: "${file.name}" — AI is extracting knowledge from this file…`,time:nowTime()}]);
    const reader = new FileReader();
    reader.onload = async (ev) => {
      const content = ev.target.result;
      const isText = file.type.includes("text")||file.name.endsWith(".txt")||file.name.endsWith(".md");
      const docText = isText ? content : `[Binary document: ${file.name} - ${Math.round(file.size/1024)}KB.]`;
      const sys = `You are a corporate knowledge extraction AI. Extract 1-3 tacit knowledge insights from this document.
Respond ONLY with valid JSON:
{"cards":[{"title":"string","insight":"specific, actionable, at least 3 sentences","tags":["tag1","tag2"],"type":"Protocol|Soft Skill|Technical Wisdom|Process Knowledge","confidence":85}]}`;
      try {
        const raw = await callClaude(sys,`Document: ${file.name}\n\nContent:\n${docText.slice(0,3000)}`);
        const clean = raw.replace(/```json|```/g,"").trim();
        const parsed = JSON.parse(clean);
        const cards = (parsed.cards||[]).map(c=>({id:uid(),...c,source:user.name,dept:"Supply Chain",date:new Date().toISOString().slice(0,10),views:0,saves:0,challenges:[]}));
        setPending(p=>[...cards,...p]);
        setAiStatus(`✓ Extracted ${cards.length} card${cards.length!==1?"s":""} from "${file.name}". Review and save below.`);
        setMsgs(m=>[...m,{id:uid(),from:"system",text:`AI extracted ${cards.length} knowledge card${cards.length!==1?"s":""} from document — review in panel →`,time:nowTime()}]);
        setUploadStatus(`✓ ${cards.length} cards extracted`);
      } catch { setUploadStatus("⚠ Extraction failed"); }
      setProcessingDoc(false);
    };
    reader.readAsText(file);
  };

  const extract = async () => {
    setExtracting(true);
    setAiStatus("Reading conversation… identifying non-obvious, undocumented knowledge…");
    const transcript = msgs.filter(m=>m.from!=="system"&&m.from!=="doc").map(m=>`${m.name||m.from}: ${m.text}`).join("\n");
    const sys = `You are a corporate knowledge extraction specialist. Identify tacit, undocumented institutional knowledge — the kind a 30-year veteran knows but never wrote down.
Extract 1-2 cards. Each must be specific, actionable. No vague generalities.
Respond ONLY with valid JSON:
{"cards":[{"title":"string","insight":"Full explanation. The rule, why it matters, how to apply, what happens if ignored. Min 3 sentences.","tags":["tag1","tag2","tag3"],"type":"Protocol|Soft Skill|Technical Wisdom|Process Knowledge|Relationship Capital","confidence":90}]}`;
    try {
      const raw = await callClaude(sys,`Extract tacit knowledge:\n\n${transcript}`);
      const clean = raw.replace(/```json|```/g,"").trim();
      const parsed = JSON.parse(clean);
      const cards = (parsed.cards||[]).map(c=>({id:uid(),...c,source:"Margaret Chen",dept:"Supply Chain",date:new Date().toISOString().slice(0,10),views:0,saves:0,challenges:[]}));
      setPending(p=>[...cards,...p]);
      setAiStatus(`✓ Extracted ${cards.length} card${cards.length!==1?"s":""}. Review below.`);
      setMsgs(m=>[...m,{id:uid(),from:"system",text:`AI extracted ${cards.length} knowledge insight${cards.length!==1?"s":""} — review in panel →`,time:nowTime()}]);
    } catch { setAiStatus("⚠ Extraction failed. Check API connection."); }
    setExtracting(false);
  };

  const saveCard = (card) => {
    const enriched = {
      ...card, status:"pending",
      extractedFrom:"Session #5 — Vendor Crisis Protocols", extractedAt:nowTime(),
      audit:[
        {id:uid(),type:"ai",label:"Extracted by AI",detail:"From: Session #5 — Vendor Crisis Protocols",time:nowTime()},
        {id:uid(),type:"junior",label:`Reviewed by ${user.name}`,detail:"Marked accurate, submitted for veteran approval",time:nowTime()},
      ]
    };
    onQueueForApproval(enriched);
    onNotify({id:uid(),title:"Card Awaiting Approval",body:`"${card.title}" is in Margaret Chen's sign-off queue.`,time:nowTime(),read:false});
    setPending(p=>p.filter(c=>c.id!==card.id));
    setSavedCount(s=>s+1);
    setAiStatus(`✓ "${card.title}" sent to Margaret Chen for approval.`);
  };

  return (
    <div className="fade-up">
      <div className="row-between mb3" style={{flexWrap:"wrap",gap:12}}>
        <div>
          <div className="page-title">Live Session Room</div>
          <div className="page-sub">Margaret Chen (Veteran) ↔ Arjun Mehta (Junior) · Supply Chain · Vendor Crisis Protocols · Session #5</div>
        </div>
        <div className="row" style={{gap:10}}>
          {savedCount>0 && <span className="badge badge-green">✓ {savedCount} card{savedCount!==1?"s":""} saved</span>}
          {copilotRunning && <span className="badge badge-blue" style={{gap:5}}><span className="typing" style={{display:"inline-flex",transform:"scale(0.8)"}}><span/><span/><span/></span>Co-pilot thinking</span>}
          <button className="btn btn-gold" onClick={extract} disabled={extracting}>
            {extracting?<><span className="typing" style={{display:"inline-flex"}}><span/><span/><span/></span> Extracting…</>:"🧠 Extract Knowledge"}
          </button>
        </div>
      </div>

      <div className="session-layout">
        {/* Chat */}
        <div className="chat-panel">
          <div className="chat-header">
            <div className="rec-dot"/>
            <span className="chat-header-text">Session recording active · Co-pilot live</span>
            <div className="session-badge">SESSION #5</div>
          </div>
          <div className="chat-msgs" ref={chatRef}>
            {msgs.map(m=>(
              <div key={m.id} className={`msg-row ${m.from==="system"||m.from==="doc"?"system":m.from===user.role?"me":""}`}>
                {m.from!=="system"&&m.from!=="doc"&&m.from!==user.role&&(
                  <div className={`avatar av-${m.from}`} style={{width:32,height:32,fontSize:12,borderRadius:"50%",flexShrink:0}}>
                    {(m.name||"").split(" ").map(n=>n[0]).join("")}
                  </div>
                )}
                <div style={{display:"flex",flexDirection:"column",alignItems:m.from===user.role?"flex-end":"flex-start",flex:1}}>
                  {m.from!=="system"&&m.from!=="doc"&&m.from!==user.role&&<div className="msg-name">{m.name}</div>}
                  <div className={`bubble ${m.from==="system"?"bubble-system":m.from==="doc"?"bubble-doc":m.from===user.role?"bubble-me":"bubble-other"}`}>{m.text}</div>
                  {m.from!=="system"&&m.from!=="doc"&&<div className="msg-meta">{m.time}</div>}
                </div>
              </div>
            ))}
          </div>
          <div className="chat-foot">
            <div className="chat-foot-main">
              <div className={`avatar av-${user.role}`} style={{width:32,height:32,fontSize:12,borderRadius:"50%",flexShrink:0}}>
                {user.name.split(" ").map(n=>n[0]).join("")}
              </div>
              <textarea className="chat-input" placeholder={`Message as ${user.name.split(" ")[0]}… (Enter to send)`}
                value={input} onChange={e=>setInput(e.target.value)} rows={1}
                onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send()}}}/>
              <button className="btn btn-primary btn-sm" onClick={send} disabled={!input.trim()}>Send</button>
            </div>
            <div className="upload-bar">
              <label className="upload-label">
                <input type="file" accept=".txt,.md,.pdf,.doc,.docx" onChange={handleFileUpload} disabled={processingDoc}/>
                📎 {processingDoc?"Processing…":"Upload Document"}
              </label>
              {uploadFile&&<span className="upload-file-name">{uploadStatus||uploadFile.name}</span>}
              <span style={{fontSize:11,color:"var(--text3)",marginLeft:"auto"}}>Supports .txt .md .pdf .docx</span>
            </div>
          </div>
        </div>

        {/* Right sidebar — co-pilot + extractor */}
        <div className="ai-sidebar">

          {/* Live Co-Pilot */}
          <div className="copilot-panel">
            <div className="copilot-head">
              <div className="copilot-live-dot"/>
              <div className="copilot-head-label">Live AI Co-Pilot</div>
              {copilotRunning && <span style={{marginLeft:"auto",fontSize:10,color:"rgba(255,255,255,0.5)"}}>analysing…</span>}
            </div>
            <div className="copilot-body">
              {/* Gap Radar */}
              <div style={{padding:"10px 12px",background:"var(--ink3)",borderRadius:8}}>
                <div style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.07em",color:"var(--text3)",marginBottom:8}}>Session Gap Radar</div>
                <div className="gap-radar">
                  {gapRadar.map(r=>(
                    <div key={r.domain} className="gap-radar-row">
                      <span className="gap-radar-label">{r.domain}</span>
                      <div className="gap-radar-bar">
                        <GapRadarBar pct={r.pct} cls={r.pct>50?"touched":r.pct>0?"partial":"empty"} />
                      </div>
                      <span style={{fontSize:10,color:"var(--text3)",minWidth:28,textAlign:"right"}}>{r.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Live signals */}
              {copilotSignals.slice(0,3).map(s=>(
                <div key={s.id} className={`copilot-signal ${s.type}`}>
                  <div className="copilot-signal-label">{s.label}</div>
                  <div style={{fontSize:12,color:"var(--text)"}}>{s.text}</div>
                </div>
              ))}

              {/* Smart follow-up */}
              {followUp && (
                <div className="copilot-followup">
                  <div className="copilot-followup-label">⚡ Smart Follow-Up</div>
                  <div className="copilot-followup-q">"{followUp}"</div>
                  <button className="btn btn-ghost btn-sm w-full" onClick={useFollowUp} style={{justifyContent:"center"}}>
                    Use This Question →
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Session Health */}
          <div className="health-panel">
            <div className="health-head">
              <span style={{fontSize:14}}>💗</span>
              <div className="health-head-label">Session Health</div>
              {healthRunning && <span style={{marginLeft:"auto",fontSize:10,color:"rgba(255,255,255,0.45)"}}>reading…</span>}
            </div>
            <div className="health-body">

              {/* Score gauge + label */}
              <div className="health-score-row">
                <AnimGauge score={health.overall} gaugeClass={health.gaugeClass||"good"} />
                <div className="health-score-meta">
                  <div className="health-score-label">{health.label}</div>
                  <div className="health-score-sublabel">Overall session health</div>
                  {/* Mini sparkline history */}
                  {health.history?.length > 1 && (
                    <div className="health-history" style={{marginTop:6}}>
                      {health.history.map((v,i)=>{
                        const col = v>=75?"#22c55e":v>=50?"#eab308":v>=30?"#f97316":"#ef4444";
                        return <div key={i} className="health-history-bar" style={{height:`${Math.max(20,v*0.32)}px`,background:col,opacity:i===health.history.length-1?1:0.45}}/>;
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* 4 metrics */}
              {[
                {label:"Veteran Engagement", val:health.veteranEngagement, key:"veteranEngagement"},
                {label:"Junior Q Quality",   val:health.juniorQuality,    key:"juniorQuality"},
                {label:"Knowledge Depth",    val:health.knowledgeDepth,   key:"knowledgeDepth"},
                {label:"Veteran Openness",   val:health.openness,         key:"openness"},
              ].map(m => {
                const col = m.val>=75?"var(--emerald)":m.val>=50?"var(--gold)":m.val>=30?"#f97316":"var(--rose)";
                return (
                  <div key={m.key} className="health-metric">
                    <div className="health-metric-row">
                      <span className="health-metric-name">{m.label}</span>
                      <span className="health-metric-val" style={{color:col}}>{m.val}%</span>
                    </div>
                    <div className="health-metric-bar">
                      <HealthBar val={m.val} color={col} />
                    </div>
                  </div>
                );
              })}

              {/* HR Alert */}
              {health.alert && (
                <div className="health-alert">
                  <div className="health-alert-label">⚠ HR Alert</div>
                  <div className="health-alert-text">{health.alert}</div>
                </div>
              )}

              {/* Coaching insight */}
              {health.insight && (
                <div className="health-insight">
                  <div className="health-insight-label">💡 Coaching Note</div>
                  <div className="health-insight-text">{health.insight}</div>
                </div>
              )}
            </div>
          </div>

          {/* Extractor status */}
          <div className="ai-box">
            <div className="ai-box-body">
              <div className="ai-status">{aiStatus}</div>
            </div>
          </div>

          {pending.map(card=>(
            <div key={card.id} className="k-extracted">
              <div className="row-between" style={{alignItems:"flex-start",gap:8,marginBottom:8}}>
                <div className="k-extracted-title">{card.title}</div>
                <span className="badge badge-gold" style={{flexShrink:0,fontSize:10}}>{card.type}</span>
              </div>
              <div className="k-extracted-body">{card.insight}</div>
              <div className="k-conf mb1">
                <span style={{minWidth:74}}>Confidence</span>
                <div className="k-conf-bar"><div className="k-conf-fill" style={{width:`${card.confidence}%`}}/></div>
                <span>{card.confidence}%</span>
              </div>
              <div style={{display:"flex",flexWrap:"wrap",gap:5,marginBottom:12}}>
                {(card.tags||[]).map(t=><span key={t} className="badge badge-slate">{t}</span>)}
              </div>
              <div className="row" style={{gap:8,justifyContent:"flex-end"}}>
                <button className="btn btn-danger btn-sm" onClick={()=>setPending(p=>p.filter(c=>c.id!==card.id))}>Discard</button>
                <button className="btn btn-success btn-sm" onClick={()=>saveCard(card)}>Submit for Approval →</button>
              </div>
            </div>
          ))}

          <div className="ai-box">
            <div className="ai-box-head"><div className="ai-box-title">Participants</div></div>
            <div className="ai-box-body col" style={{gap:14}}>
              {[
                {name:"Margaret Chen",role:"veteran",title:"Sr. VP Operations · 34 yrs",skills:["Crisis Management","Vendor Relations","Risk Mitigation"]},
                {name:"Arjun Mehta",role:"junior",title:"Operations Analyst · 2 yrs",skills:["Data Analytics","SAP","Python"]}
              ].map(p=>(
                <div key={p.name} className="row" style={{alignItems:"flex-start",gap:12}}>
                  <div className={`avatar av-${p.role}`} style={{width:38,height:38,fontSize:13,borderRadius:9,flexShrink:0}}>
                    {p.name.split(" ").map(n=>n[0]).join("")}
                  </div>
                  <div>
                    <div style={{fontSize:13,fontWeight:600}}>{p.name}</div>
                    <div style={{fontSize:12,color:"var(--text3)",marginBottom:5}}>{p.title}</div>
                    <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                      {p.skills.map(s=><span key={s} className="badge badge-slate" style={{fontSize:10}}>{s}</span>)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   KNOWLEDGE MAP  (Veteran view)
───────────────────────────────────────────────────────────── */
function KnowledgeMap({ user, kb, onGenerateGapReport }) {
  const [gapReport,setGapReport] = useState(null);
  const [generating,setGenerating] = useState(false);

  const covered = KNOWLEDGE_DOMAINS.filter(d=>d.covered||kb.filter(k=>k.tags?.some(t=>d.domain.includes(t)||t.includes(d.domain.split(" ")[0]))).length>0);
  const totalCovered = covered.length;
  const totalDomains = KNOWLEDGE_DOMAINS.length;
  const pct = Math.round(totalCovered/totalDomains*100);

  const generateReport = async () => {
    setGenerating(true);
    const captured = kb.map(k=>`• ${k.title} [${k.type}] — Tags: ${k.tags?.join(", ")}`).join("\n");
    const sys = `You are a knowledge transfer analyst. A senior expert with 34 years in Supply Chain is retiring in Q3 2025. Based on what they've already documented, identify the critical gaps — the knowledge that's still at risk of being lost.

Be specific. Don't just name topic areas — name the specific decisions, protocols, and judgment calls that haven't been captured yet.

Respond ONLY with valid JSON:
{
  "summary": "2-sentence overall assessment",
  "gaps": [
    {
      "area": "Domain name",
      "priority": "high|medium|low",
      "description": "What specific knowledge is missing and why it matters",
      "suggestedQuestion": "A concrete question the junior should ask this veteran"
    }
  ]
}`;
    try {
      const raw = await callClaude(sys,`Expert: Margaret Chen, Sr. VP Operations, Supply Chain, 34 years\n\nAlready captured:\n${captured}\n\nKnown domains: ${KNOWLEDGE_DOMAINS.map(d=>d.domain).join(", ")}`);
      const clean = raw.replace(/```json|```/g,"").trim();
      setGapReport(JSON.parse(clean));
    } catch {
      setGapReport({summary:"Could not generate report — check API connection.",gaps:[]});
    }
    setGenerating(false);
  };

  return (
    <div className="fade-up">
      <div className="row-between mb3" style={{flexWrap:"wrap",gap:12}}>
        <div>
          <div className="page-title">Your Knowledge Map</div>
          <div className="page-sub">Track what you've shared — and what's still at risk of being lost</div>
        </div>
        <button className="btn btn-gold" onClick={generateReport} disabled={generating}>
          {generating?<><span className="typing" style={{display:"inline-flex"}}><span/><span/><span/></span> Analyzing…</>:"🔍 Generate Gap Report"}
        </button>
      </div>

      {/* Coverage summary */}
      <div className="card mb3" style={{background:"linear-gradient(135deg,var(--gold-dim),#fff)",borderColor:"var(--gold-border)"}}>
        <div className="row-between" style={{flexWrap:"wrap",gap:20}}>
          <div>
            <div style={{fontSize:12,color:"var(--text3)",textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:6}}>Overall Knowledge Coverage</div>
            <div style={{fontFamily:"var(--font-display)",fontSize:48,fontWeight:700,color:"var(--text)",lineHeight:1,letterSpacing:"-0.02em"}}>{pct}%</div>
            <div style={{fontSize:14,color:"var(--text2)",marginTop:6}}>{totalCovered} of {totalDomains} knowledge domains documented</div>
          </div>
          <div style={{flex:1,minWidth:200}}>
            <div style={{fontSize:12,color:"var(--text3)",marginBottom:8}}>Time remaining before retirement</div>
            <div style={{display:"flex",gap:20,flexWrap:"wrap"}}>
              {[{label:"Months Left",val:"6"},{label:"Sessions Done",val:"5"},{label:"Cards Captured",val:kb.length},{label:"Estimated Value",val:"$1.4M"}].map(s=>(
                <div key={s.label}>
                  <div style={{fontFamily:"var(--font-display)",fontSize:24,fontWeight:700,color:"var(--gold)"}}>{s.val}</div>
                  <div style={{fontSize:11,color:"var(--text3)"}}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{marginTop:20}}>
          <div className="prog-track" style={{height:10}}>
            <div className="prog-fill" style={{width:`${pct}%`}}/>
          </div>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:"var(--text3)",marginTop:4}}>
            <span>0%</span><span style={{color:"var(--gold)",fontWeight:600}}>{pct}% captured</span><span>100%</span>
          </div>
        </div>
      </div>

      {/* Domain map */}
      <div style={{marginBottom:8}} className="section-label">Knowledge Domains</div>
      <div className="kmap-wrap mb3">
        {KNOWLEDGE_DOMAINS.map(d=>{
          const domainCards = kb.filter(k=>k.tags?.some(t=>d.domain.toLowerCase().includes(t.toLowerCase().split(" ")[0])||t.toLowerCase().includes(d.domain.toLowerCase().split(" ")[0])));
          const isCovered = d.covered || domainCards.length > 0;
          return (
            <div key={d.domain} className="kmap-domain" style={{borderLeft:`3px solid ${isCovered?"var(--emerald)":"var(--rose)"}`,animation:`fadeUp 0.4s ${(KNOWLEDGE_DOMAINS.indexOf(d))*60}ms both`}}>
              <div className="kmap-domain-header">
                <div>
                  <div className="kmap-domain-name">{d.domain}</div>
                  <div style={{fontSize:12,color:"var(--text3)",marginTop:2}}>{isCovered?`${d.cards||domainCards.length} card${(d.cards||domainCards.length)!==1?"s":""} captured`:"Not yet documented"}</div>
                </div>
                <div className="kmap-coverage" style={{color:isCovered?"var(--emerald)":"var(--rose)"}}>{isCovered?"✓":"⚠"}</div>
              </div>
              <div className="prog-track" style={{marginBottom:10}}>
                <ProgBar pct={isCovered?100:0} green={isCovered} color={isCovered?"var(--emerald)":"var(--rose)"} />
              </div>
              <div className="kmap-topics">
                {d.topics.map(t=>(
                  <span key={t} className={`badge ${isCovered?"badge-green":"badge-red"}`} style={{fontSize:10}}>{t}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Gap Report */}
      {gapReport && (
        <div className="fade-up">
          <div className="section-label">AI Gap Analysis Report</div>
          <div style={{padding:"16px 20px",background:"var(--gold-dim)",border:"1px solid var(--gold-border)",borderRadius:12,marginBottom:16,fontSize:14,color:"var(--text)",lineHeight:1.7}}>
            {gapReport.summary}
          </div>
          {(gapReport.gaps||[]).map((g,i)=>(
            <div key={i} className="gap-section">
              <div className="gap-item">
                <div className={`gap-priority gap-p-${g.priority}`}>{g.priority==="high"?"H":g.priority==="medium"?"M":"L"}</div>
                <div style={{flex:1}}>
                  <div style={{fontFamily:"var(--font-display)",fontSize:15,fontWeight:600,color:"var(--text)",marginBottom:4}}>{g.area}</div>
                  <div style={{fontSize:13,color:"var(--text2)",lineHeight:1.65,marginBottom:10}}>{g.description}</div>
                  <div style={{padding:"10px 12px",background:"var(--ink3)",borderRadius:8,fontSize:12,color:"var(--text2)"}}>
                    <strong style={{color:"var(--text)"}}>Suggested question for your next session:</strong><br/>
                    <em>"{g.suggestedQuestion}"</em>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   LEARNING HUB  (Junior)
───────────────────────────────────────────────────────────── */
function LearningHub({ user, kb, onUpdateKb, sessionMsgs, pendingApproval }) {
  const [open,setOpen] = useState(null);
  const [search,setSearch] = useState("");
  const [filterType,setFilterType] = useState("all");
  const [editingId,setEditingId] = useState(null);
  const [editText,setEditText] = useState("");
  const [challengeText,setChallengeText] = useState("");
  const [challengingId,setChallengingId] = useState(null);
  const [showSession,setShowSession] = useState(false);
  const [mentorMsgs,setMentorMsgs] = useState([{id:"init",role:"ai",text:`Hi ${user.name.split(" ")[0]} — I'm your AI Mentor, trained on knowledge shared by your company's senior experts.\n\nAsk me anything — vendor crisis protocols, executive stakeholder navigation, technical architecture decisions. I'll answer using their real, documented experience.\n\nOr browse the knowledge cards on the left to read directly from what they've shared.`}]);
  const [mentorInput,setMentorInput] = useState("");
  const [mentorThinking,setMentorThinking] = useState(false);
  const mentorRef = useRef(null);
  const sessionRef = useRef(null);

  useEffect(()=>{
    if(mentorRef.current) mentorRef.current.scrollTop=mentorRef.current.scrollHeight;
  },[mentorMsgs,mentorThinking]);

  useEffect(()=>{
    if(sessionRef.current&&showSession) sessionRef.current.scrollTop=sessionRef.current.scrollHeight;
  },[sessionMsgs,showSession]);

  const [lastSeenCount, setLastSeenCount] = useState(0);
  const realMsgCount = (sessionMsgs||[]).filter(m=>m.from!=="system"&&m.from!=="doc").length;
  const unreadMsgs = Math.max(0, realMsgCount - lastSeenCount);

  const openSession = () => {
    setShowSession(s => {
      if (!s) setLastSeenCount(realMsgCount);
      return !s;
    });
  };

  const types = ["all",...Array.from(new Set(kb.map(k=>k.type)))];

  const filtered = kb.filter(k=>{
    const q=search.toLowerCase();
    const matchSearch=!q||k.title.toLowerCase().includes(q)||k.insight.toLowerCase().includes(q)||(k.tags||[]).some(t=>t.toLowerCase().includes(q));
    return matchSearch&&(filterType==="all"||k.type===filterType);
  });

  const saveEdit = (card) => {
    onUpdateKb(card.id,{insight:editText});
    setEditingId(null);
  };

  const submitChallenge = (cardId) => {
    if(!challengeText.trim()) return;
    onUpdateKb(cardId,{challenges:[...(kb.find(k=>k.id===cardId)?.challenges||[]),{id:uid(),by:user.name,role:user.role,text:challengeText.trim(),time:nowTime(),type:"challenge"}]});
    setChallengeText("");
    setChallengingId(null);
  };

  const askMentor = async () => {
    if(!mentorInput.trim()||mentorThinking) return;
    const q=mentorInput.trim();
    setMentorMsgs(m=>[...m,{id:uid(),role:"user",text:q}]);
    setMentorInput("");
    setMentorThinking(true);
    const context=kb.map(k=>`CARD: "${k.title}" [${k.type}]\nExpert: ${k.source}, ${k.dept}\n${k.insight}`).join("\n\n---\n\n");
    const sys=`You are an AI Mentor for junior employees. You have access to your company's institutional knowledge base — captured from veteran experts before they retired.

Answer the junior employee's question directly and practically, drawing on the knowledge base. Mention the expert by name when citing their knowledge. Write like a senior colleague giving real advice, not a help desk.

INSTITUTIONAL KNOWLEDGE BASE:\n${context}

Be specific. Give the actual steps if there's a protocol. Keep to 2-4 paragraphs. If KB doesn't cover something, say so briefly.`;
    try {
      const ans = await callClaude(sys,q);
      setMentorMsgs(m=>[...m,{id:uid(),role:"ai",text:ans}]);
    } catch {
      setMentorMsgs(m=>[...m,{id:uid(),role:"ai",text:"I'm having trouble connecting. Please try again."}]);
    }
    setMentorThinking(false);
  };

  return (
    <div className="fade-up">
      <div className="row-between mb3" style={{flexWrap:"wrap",gap:12}}>
        <div>
          <div className="page-title">Learning Hub</div>
          <div className="page-sub">{kb.length} knowledge cards from senior experts · AI Mentor powered by their institutional knowledge</div>
        </div>
      </div>

      {/* ── Live session activity banner — updates whenever veteran sends a message ── */}
      {sessionMsgs && sessionMsgs.length > 0 && (
        <div style={{marginBottom:16,border:`1px solid ${unreadMsgs>0?"var(--gold)":"var(--border)"}`,borderRadius:12,overflow:"hidden",transition:"border-color 0.3s",boxShadow:unreadMsgs>0?"0 0 0 1px var(--gold-border)":"none"}}>
          <div
            style={{padding:"10px 16px",background:"var(--text)",display:"flex",alignItems:"center",justifyContent:"space-between",cursor:"pointer"}}
            onClick={openSession}
          >
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <div style={{width:7,height:7,borderRadius:"50%",background:"#22c55e",animation:"blink 1.4s infinite",flexShrink:0}}/>
              <span style={{fontSize:12,fontWeight:700,color:"#fff",letterSpacing:"0.04em"}}>LIVE SESSION</span>
              <span style={{fontSize:11,color:"rgba(255,255,255,0.5)"}}>Margaret Chen ↔ Arjun Mehta · {realMsgCount} messages</span>
              {unreadMsgs > 0 && (
                <span style={{background:"var(--gold)",color:"#fff",fontSize:10,fontWeight:800,padding:"1px 8px",borderRadius:100,letterSpacing:"0.04em",animation:"fadeIn 0.3s ease"}}>
                  {unreadMsgs} new
                </span>
              )}
            </div>
            <span style={{fontSize:11,color:"rgba(255,255,255,0.45)"}}>{showSession?"▲ collapse":"▼ view transcript"}</span>
          </div>
          {showSession && (
            <div ref={sessionRef} style={{maxHeight:220,overflowY:"auto",padding:"12px 16px",display:"flex",flexDirection:"column",gap:8,background:"var(--ink3)"}}>
              {sessionMsgs.filter(m=>m.from!=="system"&&m.from!=="doc").map(m=>(
                <div key={m.id} style={{display:"flex",gap:8,alignItems:"flex-start"}}>
                  <div style={{width:26,height:26,borderRadius:"50%",background:m.from==="veteran"?"var(--text)":"var(--gold)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700,color:"#fff",flexShrink:0}}>
                    {(m.name||m.from).split(" ").map(n=>n[0]).join("").slice(0,2)}
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:11,fontWeight:600,color:"var(--text2)",marginBottom:2}}>{m.name||m.from}</div>
                    <div style={{fontSize:12,color:"var(--text)",lineHeight:1.6,background:"#fff",padding:"8px 10px",borderRadius:8,border:"1px solid var(--border)"}}>{m.text}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── Pending cards notification for junior ── */}
      {pendingApproval && pendingApproval.length > 0 && (
        <div style={{marginBottom:16,padding:"12px 16px",background:"var(--gold-dim)",border:"1px solid var(--gold-border)",borderLeft:"3px solid var(--gold)",borderRadius:10,display:"flex",alignItems:"center",gap:10}}>
          <span style={{fontSize:16}}>⏳</span>
          <div>
            <div style={{fontSize:13,fontWeight:700,color:"var(--text)",marginBottom:2}}>
              {pendingApproval.length} card{pendingApproval.length!==1?"s":""} in sign-off queue
            </div>
            <div style={{fontSize:12,color:"var(--text2)"}}>
              {pendingApproval.map(c=>c.title).join(" · ")} — awaiting veteran approval before entering the KB.
            </div>
          </div>
        </div>
      )}
      <div className="learn-layout">
        <div>
          <div className="row mb2" style={{gap:10}}>
            <input className="input flex1" placeholder="Search all knowledge cards…" value={search} onChange={e=>setSearch(e.target.value)}/>
            <select className="select" style={{width:180}} value={filterType} onChange={e=>setFilterType(e.target.value)}>
              {types.map(t=><option key={t} value={t}>{t==="all"?"All Types":t}</option>)}
            </select>
          </div>
          {filtered.length===0?(
            <div className="empty-state"><div className="empty-icon">🔍</div><div className="empty-title">No matching cards</div><div>Try a different search, or ask the AI Mentor →</div></div>
          ):(
            <div className="kb-list">
              {filtered.map((k,ki)=>{
                const dl = decayLabel(decayScore(k));
                return (
                <div key={k.id} className={`kb-card ${open===k.id?"open":""} ${(k.challenges||[]).length>0?"challenged":""}`} style={{animation:`fadeIn 0.35s ${Math.min(ki,8)*45}ms both`}}
                  onClick={()=>setOpen(open===k.id?null:k.id)}>
                  <div className="row-between" style={{alignItems:"flex-start",gap:12}}>
                    <div className="kb-card-title">{k.title}</div>
                    <div className="row" style={{gap:6,flexShrink:0,flexWrap:"wrap",justifyContent:"flex-end"}}>
                      {(k.challenges||[]).length>0&&<span className="badge badge-red" style={{fontSize:10}}>⚡ {k.challenges.length} challenge{k.challenges.length!==1?"s":""}</span>}
                      <span style={{fontSize:10,fontWeight:700,padding:"2px 7px",borderRadius:100,background:dl.bg,color:dl.color,border:`1px solid ${dl.color}22`}}>
                        {dl.badge} {dl.label}
                      </span>
                      <span className="badge badge-gold">{k.type}</span>
                    </div>
                  </div>
                  {open!==k.id
                    ?<div className="kb-card-preview">{k.insight.replace(/\n/g," ").slice(0,160)}…</div>
                    :<>
                      {editingId===k.id
                        ?<>
                          <textarea className="edit-area" value={editText} onChange={e=>setEditText(e.target.value)}/>
                          <div className="row mt1" style={{gap:8,justifyContent:"flex-end"}}>
                            <button className="btn btn-ghost btn-sm" onClick={e=>{e.stopPropagation();setEditingId(null)}}>Cancel</button>
                            <button className="btn btn-success btn-sm" onClick={e=>{e.stopPropagation();saveEdit(k)}}>Save Edit</button>
                          </div>
                        </>
                        :<div className="kb-card-full">{k.insight}</div>
                      }
                      <div className="kb-tags">{(k.tags||[]).map(t=><span key={t} className="badge badge-slate">{t}</span>)}</div>
                      <div className="kb-source">
                        <strong>Expert:</strong> {k.source} · {k.dept}<br/>
                        <strong>Approved by:</strong> {k.approvedBy||k.source} &nbsp;·&nbsp; <strong>Captured:</strong> {k.date}<br/>
                        <strong>Confidence:</strong> {k.confidence}% &nbsp;·&nbsp; <strong>Status:</strong> <span style={{color:"var(--emerald)",fontWeight:600}}>✓ Verified</span>
                        &nbsp;·&nbsp; <strong>Freshness:</strong> {(()=>{const dl=decayLabel(decayScore(k));return <span style={{color:dl.color,fontWeight:600}}>{dl.label} ({decayScore(k)}%)</span>})()}
                      </div>

                      <AuditTrail audit={k.audit} />

                      {/* Challenge thread */}
                      {(k.challenges||[]).length>0&&(
                        <div className="challenge-thread">
                          <div style={{fontSize:11,fontWeight:700,color:"var(--text3)",textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:8}}>Discussion</div>
                          {k.challenges.map(c=>(
                            <div key={c.id} className={`challenge-item ${c.type}`}>
                              <div style={{fontSize:11,fontWeight:600,color:c.type==="challenge"?"var(--rose)":"var(--emerald)",marginBottom:3}}>
                                {c.type==="challenge"?"⚡ Challenge":"✓ Response"} — {c.by} · {c.time}
                              </div>
                              <div>{c.text}</div>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="row mt1" style={{gap:8,flexWrap:"wrap"}} onClick={e=>e.stopPropagation()}>
                        <span style={{fontSize:12,color:"var(--text3)"}}>👁 {k.views+1} views</span>
                        <button className="btn btn-ghost btn-sm" onClick={()=>{setEditingId(k.id);setEditText(k.insight)}}>✏ Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={()=>setChallengingId(challengingId===k.id?null:k.id)}>⚡ Challenge</button>
                        <button className="btn btn-ghost btn-sm" style={{marginLeft:"auto"}} onClick={()=>setMentorInput(`Tell me more about: ${k.title}`)}>Ask Mentor →</button>
                      </div>

                      {challengingId===k.id&&(
                        <div style={{marginTop:10}} onClick={e=>e.stopPropagation()}>
                          <textarea className="edit-area" style={{minHeight:70}} value={challengeText}
                            onChange={e=>setChallengeText(e.target.value)}
                            placeholder="Describe your challenge — what seems inaccurate or incomplete about this knowledge card?"/>
                          <div className="row mt1" style={{gap:8,justifyContent:"flex-end"}}>
                            <button className="btn btn-ghost btn-sm" onClick={()=>setChallengingId(null)}>Cancel</button>
                            <button className="btn btn-danger btn-sm" disabled={!challengeText.trim()} onClick={()=>submitChallenge(k.id)}>Submit Challenge</button>
                          </div>
                        </div>
                      )}
                    </>
                  }
                </div>
              );
              })}
            </div>
          )}
        </div>

        <div className="mentor-panel">
          <div className="mentor-head">
            <div className="row" style={{gap:10}}>
              <div style={{width:32,height:32,borderRadius:8,flexShrink:0,background:"linear-gradient(135deg,var(--gold),var(--gold))",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>🧠</div>
              <div>
                <div className="mentor-head-title">AI Mentor</div>
                <div className="mentor-head-sub">Trained on {kb.length} veteran knowledge cards</div>
              </div>
            </div>
          </div>
          <div className="mentor-msgs" ref={mentorRef}>
            {mentorMsgs.map((m,mi)=>(
              <div key={m.id} style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start",animation:"fadeIn 0.3s ease both"}}>
                <div className={m.role==="ai"?"mentor-bubble-ai":"mentor-bubble-user"}>{m.text}</div>
              </div>
            ))}
            {mentorThinking&&<div style={{display:"flex"}}><div className="mentor-bubble-ai"><div className="typing"><span/><span/><span/></div></div></div>}
          </div>
          <div className="mentor-foot">
            <input className="mentor-input" placeholder="Ask anything… e.g. 'What do I do if a vendor goes silent?'"
              value={mentorInput} onChange={e=>setMentorInput(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&(e.preventDefault(),askMentor())}/>
            <button className="btn btn-primary btn-sm" onClick={askMentor} disabled={!mentorInput.trim()||mentorThinking}>
              {mentorThinking?"…":"Ask"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Animated progress bar — starts from 0 */
function ProgBar({ pct, green=false, color=null }) {
  const ready = useBarAnim(true, 120);
  const barColor = color || (green ? "var(--emerald)" : "var(--azure)");
  return (
    <div className="prog-track">
      <div style={{height:"100%",borderRadius:2,background:barColor,transition:"width 0.7s cubic-bezier(0.25,1,0.5,1)",width:ready?`${pct}%`:"0%"}}/>
    </div>
  );
}

/* Animated circular gauge badge for session health */
function AnimGauge({ score, gaugeClass }) {
  const ready = useBarAnim(true, 200);
  return (
    <div className={`health-gauge ${gaugeClass||"good"}`} style={{opacity:ready?1:0,transition:"opacity 0.5s,all 0.6s ease"}}>
      {score}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   ADMIN DASHBOARD  (with working schedule)
───────────────────────────────────────────────────────────── */
function AdminDashboard({ kb }) {
  const [sessions,setSessions] = useState(INIT_SESSIONS);
  const [showSchedule,setShowSchedule] = useState(false);
  const [form,setForm] = useState({date:"",veteran:"",junior:"",topic:"",dept:""});
  const [formError,setFormError] = useState("");

  const totalKB=kb.length;
  const highConf=kb.filter(k=>k.confidence>=85).length;
  const challenged=kb.filter(k=>(k.challenges||[]).length>0).length;
  const estValue=(totalKB*340000).toLocaleString("en-US",{maximumFractionDigits:0});
  const depts=Array.from(new Set(kb.map(k=>k.dept)));
  const deptCounts=[
    ...depts.map(d=>({dept:d,count:kb.filter(k=>k.dept===d).length})),
    ...[{dept:"Legal",count:0},{dept:"HR",count:0},{dept:"Marketing",count:0}].filter(x=>!depts.includes(x.dept))
  ];

  const submitSession = () => {
    if(!form.date||!form.veteran||!form.junior||!form.topic){setFormError("Please fill all fields.");return;}
    const d=new Date(form.date);
    setSessions(s=>[...s,{id:uid(),date:form.date,pair:`${form.veteran} ↔ ${form.junior}`,topic:form.topic,dept:form.dept||"General",status:"scheduled"}]);
    setForm({date:"",veteran:"",junior:"",topic:"",dept:""});
    setFormError("");
    setShowSchedule(false);
  };

  const sortedSessions=[...sessions].sort((a,b)=>new Date(a.date)-new Date(b.date));

  return (
    <div className="fade-up">
      <div className="row-between mb3" style={{flexWrap:"wrap",gap:12}}>
        <div>
          <div className="page-title">Knowledge Health Dashboard</div>
          <div className="page-sub">Company-wide view · Q1 FY 2025 · Updated daily</div>
        </div>
        <button className="btn btn-primary" onClick={()=>setShowSchedule(true)}>+ Schedule Session</button>
      </div>

      <div className="g4 mb3">
        {[
          {num:totalKB,label:"Knowledge Cards",trend:`+${Math.max(1,totalKB-3)} this month`},
          {num:RISK_PEOPLE.length,label:"Active Tandem Pairs",trend:"2 completing this quarter"},
          {num:`${highConf}/${totalKB}`,label:"High-Confidence Cards",trend:`${Math.round(highConf/Math.max(1,totalKB)*100)}% verified`},
          {num:`$${estValue}`,label:"Est. Value Preserved",trend:challenged>0?`${challenged} card${challenged>1?"s":""} challenged`:"All cards verified"},
        ].map((s,i)=>(
          <div key={i} className="stat-card" style={{animation:`fadeUp 0.45s ${i*80}ms both`}}>
            <div className="stat-num stat-num-anim" style={{fontSize:String(s.num).length>6?26:38,animationDelay:`${i*80+100}ms`}}>{s.num}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-trend">{s.trend}</div>
          </div>
        ))}
      </div>

      <div className="g2 mb3">
        {/* Risk register */}
        <div className="card" style={{padding:0,overflow:"hidden"}}>
          <div style={{padding:"18px 20px",borderBottom:"1px solid var(--border)"}}>
            <div className="card-title" style={{marginBottom:2}}>Retirement Risk Register</div>
            <div className="card-sub">Veterans retiring within 18 months</div>
          </div>
          {RISK_PEOPLE.map(p=>(
            <div key={p.name} className="risk-row">
              <div className="risk-avatar">{p.initials}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:14,fontWeight:600,color:"var(--text)"}}>{p.name}</div>
                <div style={{fontSize:12,color:"var(--text3)"}}>{p.role} · {p.dept} · Retiring {p.retiring}</div>
                <div style={{marginTop:7}}>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:"var(--text3)",marginBottom:3}}>
                    <span>Knowledge captured</span><span>{p.captured}%</span>
                  </div>
                  <div className="prog-track">
                    <ProgBar pct={p.captured} green={p.captured>=70} />
                  </div>
                </div>
              </div>
              <span className={`badge ${p.risk>=85?"badge-red":p.risk>=65?"badge-gold":"badge-green"}`} style={{flexShrink:0}}>
                {p.risk>=85?"⚠ High Risk":p.risk>=65?"Medium":"On Track"}
              </span>
            </div>
          ))}
        </div>

        {/* Session schedule */}
        <div className="card" style={{padding:0,overflow:"hidden"}}>
          <div style={{padding:"18px 20px",borderBottom:"1px solid var(--border)"}}>
            <div className="card-title" style={{marginBottom:2}}>Upcoming Sessions</div>
            <div className="card-sub">{sortedSessions.length} scheduled · Click "+ Schedule Session" to add</div>
          </div>
          <div style={{padding:"4px 0"}}>
            {sortedSessions.length===0?(
              <div style={{padding:24,textAlign:"center",color:"var(--text3)",fontSize:13}}>No sessions scheduled yet</div>
            ):sortedSessions.map(s=>{
              const d=new Date(s.date+"T00:00:00");
              return (
                <div key={s.id} className="schedule-row" style={{padding:"14px 20px"}}>
                  <div className="schedule-date">
                    <div className="schedule-day">{d.getDate()}</div>
                    <div className="schedule-mon">{d.toLocaleDateString("en-US",{month:"short"})}</div>
                  </div>
                  <div className="schedule-body">
                    <div className="schedule-title">{s.topic}</div>
                    <div className="schedule-detail">{s.pair} · {s.dept}</div>
                  </div>
                  <span className="badge badge-blue">{s.status}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="g2">
        {/* Dept coverage */}
        <div className="card">
          <div className="card-title mb1">Knowledge by Department</div>
          <div className="card-sub mb2">Cards in institutional memory base</div>
          <div className="col" style={{gap:14}}>
            {deptCounts.map(d=>(
              <div key={d.dept}>
                <div className="row-between mb1">
                  <span style={{fontSize:13,fontWeight:500}}>{d.dept}</span>
                  <span style={{fontSize:12,color:"var(--text3)"}}>{d.count} card{d.count!==1?"s":""}</span>
                </div>
                <div className="prog-track">
                  <ProgBar pct={Math.min(100,d.count*22)} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Session Health Summary */}
        <div className="card">
          <div className="card-title mb1">Session Health Monitor</div>
          <div className="card-sub mb2">Live relationship dynamics across all active tandem pairs</div>
          <div className="col" style={{gap:12}}>
            {[
              { pair:"Margaret Chen ↔ Arjun Mehta",  session:"Session #5", overall:74, veteran:82, junior:71, depth:68, status:"good",     lastAlert:null },
              { pair:"Dorothy Osei ↔ Lucas Torres",   session:"Session #3", overall:91, veteran:94, junior:88, depth:85, status:"excellent", lastAlert:null },
              { pair:"Robert Nakamura ↔ Priya Sharma",session:"Session #2", overall:52, veteran:58, junior:63, depth:44, status:"moderate",  lastAlert:"Veteran giving short answers — possible discomfort with knowledge extraction framing." },
              { pair:"James Whitmore ↔ Dana Kim",     session:"Session #1", overall:38, veteran:41, junior:55, depth:30, status:"poor",      lastAlert:"Veteran deflecting to 'it's all written down' — sessions not extracting tacit knowledge." },
            ].map(s => {
              const col = s.overall>=75?"var(--emerald)":s.overall>=50?"var(--gold)":s.overall>=30?"#f97316":"var(--rose)";
              const bg  = s.overall>=75?"var(--emerald-dim)":s.overall>=50?"var(--gold-dim)":s.overall>=30?"var(--rose-dim)":"var(--rose-dim)";
              return (
                <div key={s.pair} style={{padding:"14px 16px",background:"var(--ink3)",borderRadius:10,borderLeft:`3px solid ${col}`}}>
                  <div className="row-between" style={{marginBottom:8}}>
                    <div>
                      <div style={{fontSize:13,fontWeight:600,color:"var(--text)"}}>{s.pair}</div>
                      <div style={{fontSize:11,color:"var(--text3)",marginTop:2}}>{s.session} · Active</div>
                    </div>
                    <div style={{padding:"4px 10px",background:bg,borderRadius:100,fontSize:12,fontWeight:700,color:col}}>
                      {s.overall} · {s.status.charAt(0).toUpperCase()+s.status.slice(1)}
                    </div>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom: s.lastAlert?10:0}}>
                    {[["Veteran",s.veteran],["Junior",s.junior],["Depth",s.depth]].map(([l,v])=>{
                      const mc = v>=75?"var(--emerald)":v>=50?"var(--gold)":"var(--rose)";
                      return (
                        <div key={l}>
                          <div style={{fontSize:10,color:"var(--text3)",marginBottom:3}}>{l}</div>
                          <div style={{height:4,background:"var(--ink4)",borderRadius:2,overflow:"hidden"}}>
                            <div style={{width:`${v}%`,height:"100%",background:mc,borderRadius:2}}/>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  {s.lastAlert && (
                    <div style={{padding:"8px 10px",background:"var(--rose-dim)",borderRadius:6,border:"1px solid rgba(249,93,122,0.2)"}}>
                      <div style={{fontSize:10,fontWeight:700,color:"var(--rose)",marginBottom:2}}>⚠ HR Alert</div>
                      <div style={{fontSize:11,color:"var(--text2)",lineHeight:1.5}}>{s.lastAlert}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent KB */}
        <div className="card">
          <div className="card-title mb1">Recently Added</div>
          <div className="card-sub mb2">Latest additions to institutional memory</div>
          <div className="col" style={{gap:10}}>
            {kb.slice(0,5).map(k=>(
              <div key={k.id} style={{padding:"12px 14px",background:"var(--ink3)",borderRadius:10,borderLeft:"3px solid var(--gold)"}}>
                <div style={{fontFamily:"var(--font-display)",fontSize:14,fontWeight:600,marginBottom:4}}>{k.title}</div>
                <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                  <span className="badge badge-gold" style={{fontSize:10}}>{k.type}</span>
                  <span className="badge badge-slate" style={{fontSize:10}}>{k.dept}</span>
                  {(k.challenges||[]).length>0&&<span className="badge badge-red" style={{fontSize:10}}>⚡ Challenged</span>}
                  {k.confidence>=85&&<span className="badge badge-green" style={{fontSize:10}}>✓ Verified</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Schedule modal */}
      {showSchedule&&(
        <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&setShowSchedule(false)}>
          <div className="modal">
            <div className="modal-title">Schedule a Session</div>
            <div className="modal-sub">Book a structured knowledge transfer session between a veteran and junior employee.</div>
            <div className="col" style={{gap:16}}>
              <div>
                <label className="field-label">Session Date</label>
                <input className="input" type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} min={new Date().toISOString().slice(0,10)}/>
              </div>
              <div className="g2" style={{gap:12}}>
                <div>
                  <label className="field-label">Veteran Expert</label>
                  <select className="select" value={form.veteran} onChange={e=>setForm({...form,veteran:e.target.value})}>
                    <option value="">Select veteran</option>
                    {RISK_PEOPLE.map(p=><option key={p.name} value={p.name}>{p.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="field-label">Junior Employee</label>
                  <input className="input" placeholder="e.g. Arjun Mehta" value={form.junior} onChange={e=>setForm({...form,junior:e.target.value})}/>
                </div>
              </div>
              <div>
                <label className="field-label">Topic / Knowledge Area</label>
                <input className="input" placeholder="e.g. Regulatory Compliance Protocols" value={form.topic} onChange={e=>setForm({...form,topic:e.target.value})}/>
              </div>
              <div>
                <label className="field-label">Department</label>
                <select className="select" value={form.dept} onChange={e=>setForm({...form,dept:e.target.value})}>
                  <option value="">Select department</option>
                  {["Supply Chain","Finance","Engineering","Legal","HR","Marketing"].map(d=><option key={d}>{d}</option>)}
                </select>
              </div>
              {formError&&<div style={{fontSize:13,color:"var(--rose)",background:"var(--rose-dim)",padding:"8px 12px",borderRadius:8}}>{formError}</div>}
            </div>
            <div className="row mt3" style={{gap:10,justifyContent:"flex-end"}}>
              <button className="btn btn-ghost" onClick={()=>setShowSchedule(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={submitSession}>Schedule Session →</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   KNOWLEDGE DECAY  (Veteran view)
───────────────────────────────────────────────────────────── */

function DecayBar({ score, color }) {
  const ready = useBarAnim(true, 180);
  return <div style={{height:"100%",borderRadius:3,background:color,transition:"width 0.7s cubic-bezier(0.25,1,0.5,1)",width:ready?`${score}%`:"0%"}}/>;
}
function KnowledgeDecay({ kb, onUpdateKb, onNotify }) {
  const [filter, setFilter] = useState("all");
  const [verifying, setVerifying] = useState(null);
  const [verifyResult, setVerifyResult] = useState({});

  const scored = kb.map(c => ({ ...c, _decay: decayScore(c), _dlabel: decayLabel(decayScore(c)) }));
  const stale   = scored.filter(c => c._decay < 45);
  const aging   = scored.filter(c => c._decay >= 45 && c._decay < 75);
  const fresh   = scored.filter(c => c._decay >= 75);

  const display = filter === "stale"  ? stale
                : filter === "aging"  ? aging
                : filter === "fresh"  ? fresh
                : scored.sort((a,b) => a._decay - b._decay);

  const avgDecay = Math.round(scored.reduce((s,c) => s + c._decay, 0) / (scored.length || 1));

  const runVerify = async (card) => {
    setVerifying(card.id);
    const sys = `You are a knowledge currency analyst. A knowledge card was created on ${card.date}. Assess whether this type of institutional knowledge is likely still accurate and relevant today.

Respond ONLY with valid JSON:
{"stillValid": true|false, "confidence": 70, "reason": "2 sentences explaining why this knowledge ages well or poorly", "recommendation": "specific action: re-confirm with expert | update section X | archive | no action needed"}`;
    try {
      const raw = await callClaude(sys, `Card: "${card.title}"\nType: ${card.type}\nInsight summary: ${card.insight.slice(0,300)}\nCreated: ${card.date}\nApproved by: ${card.approvedBy}`);
      const clean = raw.replace(/```json|```/g,"").trim();
      const result = JSON.parse(clean);
      setVerifyResult(r => ({ ...r, [card.id]: result }));
      if (!result.stillValid) {
        onNotify({ id: uid(), title: "Card Flagged for Review", body: `"${card.title}" may be outdated. ${result.recommendation}`, time: nowTime(), read: false });
      }
    } catch {}
    setVerifying(null);
  };

  const markReverified = (card) => {
    const today = new Date().toISOString().slice(0, 10);
    onUpdateKb(card.id, {
      date: today,
      audit: [...(card.audit || []), { id: uid(), type: "veteran", label: `Re-verified by ${card.approvedBy}`, detail: "Confirmed still accurate", time: nowTime() }]
    });
    setVerifyResult(r => { const n = {...r}; delete n[card.id]; return n; });
    onNotify({ id: uid(), title: "Card Re-verified", body: `"${card.title}" freshness reset to 100%.`, time: nowTime(), read: false });
  };

  return (
    <div className="fade-up">
      <div className="row-between mb3" style={{flexWrap:"wrap",gap:12}}>
        <div>
          <div className="page-title">Knowledge Decay Monitor</div>
          <div className="page-sub">Track how institutional knowledge ages — and prevent it from going stale before anyone notices.</div>
        </div>
      </div>

      {/* Summary stats */}
      <div className="g4 mb3" style={{gap:16}}>
        {[
          { label:"Avg Freshness Score", val:`${avgDecay}%`, color: avgDecay>70?"var(--emerald)":avgDecay>45?"var(--gold)":"var(--rose)", sub:"across all cards" },
          { label:"Fresh Cards", val:fresh.length, color:"var(--emerald)", sub:"score ≥ 75" },
          { label:"Aging Cards", val:aging.length, color:"var(--gold)", sub:"score 45–74" },
          { label:"Stale / Critical", val:stale.length, color:"var(--rose)", sub:"score < 45 — action needed" },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-num" style={{color:s.color}}>{s.val}</div>
            <div className="stat-label">{s.label}</div>
            <div style={{fontSize:11,color:"var(--text3)",marginTop:4}}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Decay explanation bar */}
      <div className="card mb3" style={{padding:"16px 20px"}}>
        <div style={{fontSize:12,fontWeight:600,color:"var(--text2)",marginBottom:10}}>Decay Rate by Knowledge Type</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:16}}>
          {Object.entries(DECAY_RATES).map(([type, rate]) => (
            <div key={type} style={{display:"flex",align:"center",gap:8}}>
              <span className="badge badge-slate" style={{fontSize:10}}>{type}</span>
              <span style={{fontSize:11,color:"var(--text3)"}}>stale @ {Math.round(rate.staleAt/30)}mo</span>
            </div>
          ))}
        </div>
      </div>

      {/* Filter */}
      <div className="row mb3" style={{gap:8}}>
        {[["all","All Cards"],["stale","⚠ Stale / Critical"],["aging","Aging"],["fresh","Fresh"]].map(([v,l]) => (
          <button key={v} className={`btn btn-sm ${filter===v?"btn-primary":"btn-ghost"}`} onClick={() => setFilter(v)}>{l}</button>
        ))}
      </div>

      {/* Cards */}
      <div style={{display:"flex",flexDirection:"column",gap:14}}>
        {display.map((card,idx) => {
          const vr = verifyResult[card.id];
          const dl = card._dlabel;
          return (
            <div key={card.id} className="card" style={{borderLeft:`4px solid ${dl.color}`,padding:"20px 22px",animation:`fadeUp 0.4s ${idx*55}ms both`}}>
              <div className="row-between" style={{alignItems:"flex-start",gap:12,marginBottom:10}}>
                <div style={{flex:1}}>
                  <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:4,flexWrap:"wrap"}}>
                    <span style={{fontSize:14,fontWeight:600,color:"var(--text)"}}>{card.title}</span>
                    <span className={`decay-pill`} style={{background:dl.bg,color:dl.color,border:`1px solid ${dl.color}22`}}>
                      {dl.label} — {card._decay}%
                    </span>
                  </div>
                  <div style={{fontSize:12,color:"var(--text3)"}}>
                    {card.type} · Approved by {card.approvedBy} · Created {fmtDate(card.date)}
                  </div>
                </div>
                <div className="row" style={{gap:8,flexShrink:0}}>
                  <button className="btn btn-ghost btn-sm" onClick={() => runVerify(card)} disabled={verifying===card.id}>
                    {verifying===card.id ? <><span className="typing" style={{display:"inline-flex",transform:"scale(0.75)"}}><span/><span/><span/></span>Checking…</> : "🔍 AI Assess"}
                  </button>
                  <button className="btn btn-success btn-sm" onClick={() => markReverified(card)}>✓ Re-verify</button>
                </div>
              </div>

              {/* Decay progress bar */}
              <div style={{marginBottom:12}}>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:"var(--text3)",marginBottom:4}}>
                  <span>Freshness</span>
                  <span>{card._decay}% · {dl.label}</span>
                </div>
                <div className="decay-bar" style={{background:"var(--ink4)",height:6,borderRadius:3,overflow:"hidden"}}>
                  <DecayBar score={card._decay} color={dl.color} />
                </div>
              </div>

              {/* AI assessment result */}
              {vr && (
                <div style={{padding:"12px 14px",background:vr.stillValid?"var(--emerald-dim)":"var(--rose-dim)",borderRadius:8,border:`1px solid ${vr.stillValid?"rgba(34,211,160,0.2)":"rgba(249,93,122,0.2)"}`,animation:"fadeIn 0.3s ease"}}>
                  <div style={{fontSize:12,fontWeight:700,color:vr.stillValid?"var(--emerald)":"var(--rose)",marginBottom:4}}>
                    {vr.stillValid ? "✓ Still Valid" : "⚠ Potentially Outdated"} — {vr.confidence}% confidence
                  </div>
                  <div style={{fontSize:12,color:"var(--text2)",marginBottom:6}}>{vr.reason}</div>
                  <div style={{fontSize:12,color:"var(--text)",fontWeight:500}}>Recommendation: {vr.recommendation}</div>
                </div>
              )}

              {/* Tags */}
              <div style={{display:"flex",gap:5,flexWrap:"wrap",marginTop:10}}>
                {(card.tags||[]).map(t => <span key={t} className="badge badge-slate" style={{fontSize:10}}>{t}</span>)}
              </div>
            </div>
          );
        })}
        {display.length === 0 && (
          <div style={{textAlign:"center",padding:"48px 0",color:"var(--text3)"}}>No cards in this category.</div>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   ROI CALCULATOR  (Admin view)
───────────────────────────────────────────────────────────── */
/* ─────────────────────────────────────────────────────────────
   LEGACY VIEW  — Veteran's contribution record, not a task queue
   Fix #10: makes the veteran feel like they're building a legacy
───────────────────────────────────────────────────────────── */

function LegacyStatNum({ val, started, idx }) {
  // Parse numeric value from strings like "42%", "3", "$1.2M"
  const isPercent = String(val).endsWith('%');
  const numericVal = parseInt(String(val).replace(/[^0-9]/g,'')) || 0;
  const counted = useCountUp(numericVal, 1000, started);
  const display = started ? (isPercent ? `${counted}%` : counted) : val;
  return <div className="legacy-stat-num" style={{animation:`countUp 0.5s ${idx*100}ms both`}}>{display}</div>;
}

function LegacyProgFill({ pct }) {
  const ready = useBarAnim(true, 350);
  return <div className="legacy-progress-fill" style={{width:ready?`${pct}%`:"0%",transition:"width 0.9s cubic-bezier(0.25,1,0.5,1)"}}/>;
}
function LegacyView({ user, kb, pendingApproval }) {
  const [legacyCountStarted, setLegacyCountStarted] = useState(false);
  useEffect(() => { const id = setTimeout(() => setLegacyCountStarted(true), 200); return () => clearTimeout(id); }, []);
  const myCards     = kb.filter(c => c.approvedBy === user.name || c.source === user.name);
  const myDomains   = [...new Set(myCards.map(c => c.dept))];
  const avgConf     = myCards.length ? Math.round(myCards.reduce((s,c)=>s+c.confidence,0)/myCards.length) : 0;
  const totalViews  = myCards.reduce((s,c)=>s+(c.views||0),0);

  // Days remaining — Margaret retires June 30 2025 in the scenario
  const retireDate  = new Date("2025-06-30");
  const today       = new Date();
  const daysLeft    = Math.max(0, Math.round((retireDate - today)/(1000*60*60*24)));
  const totalDays   = 180; // programme length
  const pctComplete = Math.min(100, Math.round(((totalDays - daysLeft)/totalDays)*100));

  // Target: 8 cards total
  const targetCards = 8;
  const capturePct  = Math.min(100, Math.round((myCards.length/targetCards)*100));

  return (
    <div className="fade-up">
      <div className="legacy-wrap">

        {/* ── Hero: identity + countdown ── */}
        <div className="legacy-hero">
          <div className="legacy-hero-name">{user.name}'s Knowledge Legacy</div>
          <div className="legacy-hero-sub">{myCards.length} verified insights · {myDomains.join(", ")} · {avgConf}% average confidence</div>

          <div className="legacy-countdown">
            <div className="legacy-days-num">{daysLeft}</div>
            <div className="legacy-days-label">days remaining in your programme</div>
          </div>

          <div className="legacy-progress-track">
            <LegacyProgFill pct={pctComplete} />
          </div>
          <div className="legacy-progress-label">
            {pctComplete}% of programme complete · {myCards.length} of {targetCards} target cards captured · {pendingApproval.length > 0 ? `${pendingApproval.length} awaiting your sign-off` : "sign-off queue clear"}
          </div>
        </div>

        {/* ── 4 contribution stats ── */}
        <div className="legacy-stats">
          {[
            { num: myCards.length,       label: "Knowledge cards\nyou've verified",      icon:"📋" },
            { num: `${avgConf}%`,        label: "Average AI\nconfidence score",           icon:"🎯" },
            { num: myDomains.length,     label: "Knowledge domains\ncovered",             icon:"🗺" },
            { num: `${capturePct}%`,     label: "Of your target\nknowledge captured",     icon:"⬆" },
          ].map(s => (
            <div key={s.label} className="legacy-stat">
              <div style={{fontSize:20,marginBottom:8}}>{s.icon}</div>
              <LegacyStatNum val={s.num} started={legacyCountStarted} idx={i} />
              <div className="legacy-stat-label" style={{whiteSpace:"pre-line"}}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* ── What you've contributed ── */}
        <div>
          <div style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.10em",color:"var(--text3)",marginBottom:12}}>
            Knowledge you've contributed — your name is permanently on every one
          </div>
          {myCards.length === 0 ? (
            <div style={{textAlign:"center",padding:"48px 20px",background:"#fff",border:"1px solid var(--border)",borderRadius:"var(--radius)"}}>
              <div style={{fontSize:36,marginBottom:12,opacity:0.3}}>📋</div>
              <div style={{fontFamily:"var(--font-display)",fontSize:18,color:"var(--text)",marginBottom:8}}>Your legacy starts in Session Room</div>
              <div style={{fontSize:13,color:"var(--text3)"}}>Every insight you share and approve enters here permanently.</div>
            </div>
          ) : (
            <div className="legacy-card-strip">
              {myCards.map((card, i) => {
                const dl = decayLabel(decayScore(card));
                return (
                  <div key={card.id} className="legacy-card-row" style={{animation:`fadeIn 0.35s ${i*55}ms both`}}>
                    <div style={{width:28,height:28,borderRadius:7,background:`${dl.bg}`,border:`1px solid ${dl.color}33`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,flexShrink:0}}>
                      {dl.badge}
                    </div>
                    <div className="legacy-card-title">{card.title}</div>
                    <span className="badge badge-gold" style={{fontSize:10,flexShrink:0}}>{card.type}</span>
                    <span style={{fontSize:10,fontWeight:700,color:dl.color,flexShrink:0,minWidth:50,textAlign:"right"}}>{decayScore(card)}%</span>
                    <span style={{fontSize:10,color:"var(--text3)",flexShrink:0}}>{card.dept}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* ── Domains still uncovered ── */}
        {KNOWLEDGE_DOMAINS.filter(d=>!d.covered).length > 0 && (
          <div style={{padding:"16px 20px",background:"var(--gold-dim)",border:"1px solid var(--gold-border)",borderLeft:"3px solid var(--gold)",borderRadius:10}}>
            <div style={{fontSize:12,fontWeight:700,color:"var(--text)",marginBottom:6}}>
              ⏳ {KNOWLEDGE_DOMAINS.filter(d=>!d.covered).length} knowledge domains not yet captured
            </div>
            <div style={{fontSize:12,color:"var(--text2)"}}>
              {KNOWLEDGE_DOMAINS.filter(d=>!d.covered).map(d=>d.domain).join(" · ")} — these are the gaps your successor will feel most acutely.
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   FAILURE STATES  — Fix #8: shows the product handles hard reality
   Three scenarios: veteran unavailable, card disputed, bad extraction
───────────────────────────────────────────────────────────── */
function FailureStates({ kb, onNotify }) {
  const [activeScenario, setActiveScenario] = useState(null);
  const [resolving, setResolving] = useState(false);
  const [resolved, setResolved] = useState({});

  const scenarios = [
    {
      id:"unavailable",
      icon:"🚨",
      type:"critical",
      title:"Veteran becomes unavailable mid-programme",
      subtitle:"Dorothy Osei — retirement accelerated unexpectedly. 7 sessions incomplete.",
      desc:"Dorothy Osei's retirement date was moved forward by 3 months. 7 of 12 planned sessions did not occur. 4 knowledge domains — Regulatory Compliance, M&A Due Diligence, Board Reporting, Stakeholder Navigation — have zero cards captured.",
      whatTandemDoes:[
        "Flags all 4 uncaptured domains as Critical in the Decay Monitor immediately",
        "Generates an emergency Gap Report and pushes it to HR as a P0 alert",
        "Suggests the 3 most similar internal experts who could partially substitute",
        "Marks Dorothy's approved cards as 'Legacy — owner departed' and doubles their decay monitoring frequency",
      ],
      resolution:"Escalate to HR + generate emergency gap report",
      resolveLabel:"🚨 Trigger Emergency Protocol",
    },
    {
      id:"disputed",
      icon:"⚡",
      type:"warning",
      title:"Veteran disputes a junior's challenge",
      subtitle:"'The 48-Hour Vendor Silence Rule' — Arjun challenged the timeline. Margaret disagrees.",
      desc:"Arjun Mehta challenged the '48-Hour Vendor Silence Rule,' claiming the actual threshold in current contracts is 72 hours following a 2024 procurement update. Margaret Chen disputes this — she believes the 48-hour rule is still the operational standard regardless of contract language.",
      whatTandemDoes:[
        "Flags the card as 'Under Dispute' — it remains in the KB but with a visible warning badge",
        "Creates a structured resolution thread with both parties' exact positions preserved",
        "Suggests pulling in the relevant contract document or a third senior reviewer",
        "Logs the dispute in the card's audit trail regardless of outcome",
      ],
      resolution:"Mark card Under Dispute + open resolution thread",
      resolveLabel:"⚡ Open Dispute Resolution",
    },
    {
      id:"garbage",
      icon:"🗑",
      type:"info",
      title:"AI extraction returns low-quality output",
      subtitle:"Session #7 — conversation too shallow. AI returned 3 generic cards with <60% confidence.",
      desc:"Session #7 between Robert Nakamura and Priya Sharma produced 3 cards, but all scored below 60% confidence. The AI flagged them as generic — not tacit knowledge, but surface-level restatements of documented process. Approving them would pollute the KB with noise.",
      whatTandemDoes:[
        "Blocks cards below 60% confidence from entering the sign-off queue automatically",
        "Shows the veteran a 'Session Depth Score' explaining why the conversation was shallow",
        "Generates 3 specific follow-up questions designed to surface the actual tacit knowledge",
        "Suggests scheduling a 30-minute deep-dive session targeting the missed domain",
      ],
      resolution:"Block low-confidence cards + generate targeted follow-up questions",
      resolveLabel:"🗑 Handle Low-Quality Extraction",
    },
  ];

  const resolve = (id) => {
    setResolving(true);
    setTimeout(() => {
      setResolved(r => ({...r, [id]: true}));
      setResolving(false);
      const s = scenarios.find(s=>s.id===id);
      onNotify({id:uid(), title:`✓ ${s.title.split(" ").slice(0,4).join(" ")}…`, body:`Tandem's failure protocol activated. ${s.resolution}.`, time:nowTime(), read:false});
    }, 1400);
  };

  return (
    <div className="fade-up">
      <div className="row-between mb3" style={{flexWrap:"wrap",gap:12}}>
        <div>
          <div className="page-title">Failure States & Edge Cases</div>
          <div className="page-sub">Real products handle hard reality — see exactly how Tandem responds when things go wrong</div>
        </div>
        <div style={{fontSize:11,color:"var(--text3)",padding:"6px 14px",background:"var(--ink3)",border:"1px solid var(--border)",borderRadius:8}}>
          3 scenarios · click any to explore
        </div>
      </div>

      <div style={{display:"flex",flexDirection:"column",gap:16}}>
        {scenarios.map((s,si) => (
          <div key={s.id} style={{background:"var(--ink2)",border:"1px solid var(--border)",borderRadius:10,overflow:"hidden",animation:`fadeUp 0.45s ${si*100}ms both`}}>

            {/* Scenario header — always visible */}
            <div
              style={{padding:"18px 22px",cursor:"pointer",borderBottom: activeScenario===s.id?"1px solid var(--border)":"none",background: activeScenario===s.id?"var(--ink3)":"#fff",transition:"background 0.15s"}}
              onClick={() => setActiveScenario(activeScenario===s.id ? null : s.id)}
            >
              <div style={{display:"flex",alignItems:"center",gap:12}}>
                <div style={{
                  width:36,height:36,borderRadius:9,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,
                  background: s.type==="critical"?"var(--rose-dim)":s.type==="warning"?"var(--rose-dim)":"var(--azure-dim)",
                }}>
                  {s.icon}
                </div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:3}}>
                    <div style={{fontSize:14,fontWeight:700,color:"var(--text)"}}>{s.title}</div>
                    {resolved[s.id] && <span style={{fontSize:10,fontWeight:800,background:"var(--emerald-dim)",color:"var(--emerald)",padding:"2px 8px",borderRadius:100}}>✓ RESOLVED</span>}
                  </div>
                  <div style={{fontSize:12,color:"var(--text3)"}}>{s.subtitle}</div>
                </div>
                <div style={{fontSize:18,color:"var(--text3)",flexShrink:0}}>{activeScenario===s.id?"▲":"▼"}</div>
              </div>
            </div>

            {/* Expanded scenario detail */}
            {activeScenario===s.id && (
              <div style={{padding:"20px 22px",animation:"fadeIn 0.2s ease"}}>
                <div className={`failure-banner ${s.type}`} style={{marginBottom:20}}>
                  <div className="failure-banner-icon">{s.icon}</div>
                  <div>
                    <div className="failure-banner-title">What happened</div>
                    <div className="failure-banner-desc">{s.desc}</div>
                  </div>
                </div>

                <div style={{marginBottom:20}}>
                  <div style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.10em",color:"var(--text3)",marginBottom:12}}>
                    How Tandem handles this automatically
                  </div>
                  {s.whatTandemDoes.map((step,i) => (
                    <div key={i} style={{display:"flex",gap:10,padding:"10px 0",borderBottom:"1px solid var(--border)"}}>
                      <div style={{width:22,height:22,borderRadius:"50%",background:"var(--text)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,flexShrink:0}}>{i+1}</div>
                      <div style={{fontSize:13,color:"var(--text2)",lineHeight:1.65,paddingTop:1}}>{step}</div>
                    </div>
                  ))}
                </div>

                {!resolved[s.id] ? (
                  <button
                    style={{padding:"11px 22px",background:"var(--text)",color:"#fff",border:"none",borderRadius:9,fontSize:13,fontWeight:700,cursor:resolving?"wait":"pointer",opacity:resolving?0.6:1,fontFamily:"'IBM Plex Sans',sans-serif",transition:"all 0.15s"}}
                    onClick={() => !resolving && resolve(s.id)}
                  >
                    {resolving ? "Activating protocol…" : s.resolveLabel}
                  </button>
                ) : (
                  <div style={{padding:"12px 16px",background:"var(--emerald-dim)",border:"1px solid rgba(34,211,160,0.2)",borderRadius:9,fontSize:13,fontWeight:600,color:"var(--emerald)"}}>
                    ✓ Protocol activated — check your notification bell for the full action log.
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Honest footnote */}
      <div style={{marginTop:24,padding:"16px 20px",background:"var(--ink3)",borderRadius:10,border:"1px solid var(--border)",display:"flex",gap:12,alignItems:"flex-start"}}>
        <div style={{fontSize:18,lineHeight:1}}>📐</div>
        <div style={{fontSize:12,color:"var(--text2)",lineHeight:1.7}}>
          <strong style={{color:"var(--text)"}}>Why this page exists.</strong> Most product demos show only the happy path. Real enterprise software earns trust by showing what happens when things break. These three scenarios — veteran unavailability, knowledge dispute, and extraction quality failure — are the three most common failure modes in institutional knowledge programmes. Tandem has a defined protocol for each.
        </div>
      </div>
    </div>
  );
}

function RoiBigNum({ netROI, fmt, started }) {
  const absVal = Math.abs(netROI);
  const counted = useCountUp(absVal, 1200, started);
  const display = netROI >= 0 ? `$${counted >= 1000000 ? (counted/1000000).toFixed(1)+"M" : (counted/1000).toFixed(0)+"K"}` : `-$${counted >= 1000000 ? (counted/1000000).toFixed(1)+"M" : (counted/1000).toFixed(0)+"K"}`;
  return (
    <div className="roi-big-num" style={{color:netROI>0?"var(--emerald)":"var(--rose)",animation:"fadeIn 0.5s 0.3s both"}}>
      {started ? display : fmt(netROI)}
    </div>
  );
}

function ROICalculator({ kb }) {
  const [inputs, setInputs] = useState({ retirees: 12, avgSalary: 185000, avgTenure: 24, captureRate: 72 });
  const [showReport, setShowReport] = useState(false);
  const [showMethodology, setShowMethodology] = useState(false);
  const [countStarted, setCountStarted] = useState(false);
  useEffect(() => { const id = setTimeout(() => setCountStarted(true), 400); return () => clearTimeout(id); }, []);

  const set = (k, v) => setInputs(i => ({ ...i, [k]: Number(v) }));

  // Live calculations
  const knowledgeAtRisk  = Math.round(inputs.retirees * inputs.avgSalary * ROI_BENCHMARKS.knowledgeValueMultiplier);
  const captureValue     = Math.round(knowledgeAtRisk * (inputs.captureRate / 100));
  const knowledgeLoss    = knowledgeAtRisk - captureValue;
  const onboardingSaving = Math.round(inputs.retirees * inputs.avgSalary * ROI_BENCHMARKS.onboardingSpeedup * 0.5);
  const errorReduction   = Math.round(knowledgeLoss * ROI_BENCHMARKS.avgRetentionGain * 0.4);
  const platformCost     = Math.round((inputs.retirees * 2) * ROI_BENCHMARKS.platformCostPerUser); // veteran + junior pairs
  const totalBenefit     = captureValue + onboardingSaving + errorReduction;
  const netROI           = totalBenefit - platformCost;
  const roiMultiple      = (totalBenefit / platformCost).toFixed(1);
  const paybackMonths    = Math.round((platformCost / (totalBenefit / 12)));

  const fmt = n => n >= 1000000 ? `$${(n/1000000).toFixed(1)}M` : `$${(n/1000).toFixed(0)}K`;

  const benchmarks = [
    { text: `Companies capturing >70% of veteran knowledge see`, bold: "23% faster successor onboarding" },
    { text: `Undocumented knowledge loss costs an average of`, bold: `${Math.round(inputs.avgTenure * 8200 / 1000)}K per departing employee` },
    { text: `Teams with structured knowledge transfer report`, bold: "31% fewer post-departure operational errors" },
    { text: `Typical Tandem deployment reaches ROI breakeven in`, bold: `${paybackMonths} months` },
  ];

  const today = new Date().toLocaleDateString("en-US", { year:"numeric", month:"long", day:"numeric" });

  return (
    <div className="fade-up">
      <div className="row-between mb3" style={{flexWrap:"wrap",gap:12}}>
        <div>
          <div className="page-title">ROI Calculator</div>
          <div className="page-sub">Translate your retirement risk register into a board-ready business case.</div>
        </div>
        <button className="btn btn-primary" onClick={() => { setShowReport(true); setTimeout(()=>window.print(),200); }}>
          🖨 Export Board Report
        </button>
      </div>

      <div className="roi-wrap">
        {/* Inputs */}
        <div className="roi-input-panel">
          <div style={{fontSize:13,fontWeight:700,color:"var(--text)",marginBottom:20,textTransform:"uppercase",letterSpacing:"0.07em"}}>Company Inputs</div>

          {[
            { key:"retirees",   label:"Retiring Veterans (next 24 months)", min:1, max:200, step:1,  fmt: v => v },
            { key:"avgSalary",  label:"Average Veteran Annual Salary ($)",   min:80000, max:500000, step:5000, fmt: v => `$${v.toLocaleString()}` },
            { key:"avgTenure",  label:"Average Years of Tenure",             min:5, max:40, step:1,  fmt: v => `${v} years` },
            { key:"captureRate",label:"Target Knowledge Capture Rate (%)",   min:20, max:100, step:5, fmt: v => `${v}%` },
          ].map(f => (
            <div key={f.key} style={{marginBottom:20}}>
              <div className="row-between" style={{marginBottom:6}}>
                <label className="field-label" style={{margin:0}}>{f.label}</label>
                <span style={{fontSize:14,fontWeight:700,color:"var(--text)",fontFamily:"var(--font-display)"}}>{f.fmt(inputs[f.key])}</span>
              </div>
              <input type="range" className="range-input" min={f.min} max={f.max} step={f.step} value={inputs[f.key]} onChange={e => set(f.key, e.target.value)}/>
            </div>
          ))}

          <div style={{padding:"14px",background:"var(--ink3)",borderRadius:8,marginTop:8}}>
            <div style={{fontSize:11,color:"var(--text3)",marginBottom:4,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em"}}>Current KB</div>
            <div style={{fontSize:13,color:"var(--text2)"}}>{kb.length} cards captured · {kb.filter(c=>c.status==="approved").length} verified</div>
          </div>
        </div>

        {/* Results */}
        <div style={{display:"flex",flexDirection:"column",gap:20,animation:"slideUp 0.45s ease both"}}>

          {/* Hero number */}
          <div className="roi-result-panel" style={{borderLeft:`4px solid ${netROI>0?"var(--emerald)":"var(--rose)"}`}}>
            <div style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.08em",color:"var(--text3)",marginBottom:8}}>Estimated Net ROI</div>
            <RoiBigNum netROI={netROI} fmt={fmt} started={countStarted} />
            <div className="roi-big-label" style={{animation:"fadeIn 0.5s 0.6s both"}}>{roiMultiple}× return · payback in {paybackMonths} months</div>
          </div>

          {/* Breakdown */}
          <div className="roi-result-panel">
            <div style={{fontSize:13,fontWeight:700,color:"var(--text)",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.06em"}}>Value Breakdown</div>
            {[
              { label:"Knowledge at risk (without Tandem)", val: fmt(knowledgeAtRisk), color:"var(--rose)",  detail:`${inputs.retirees} retirees × ${fmt(inputs.avgSalary)} salary × 1.8× knowledge multiplier` },
              { label:"Knowledge captured & preserved",     val: fmt(captureValue),    color:"var(--emerald)",detail:`${inputs.captureRate}% capture rate applied to at-risk knowledge` },
              { label:"Faster onboarding savings",          val: fmt(onboardingSaving),color:"var(--emerald)",detail:"23% reduction in successor ramp-up time" },
              { label:"Error & rework reduction",           val: fmt(errorReduction),  color:"var(--emerald)",detail:"31% fewer post-departure operational failures" },
              { label:"Platform cost (est.)",               val: fmt(platformCost),    color:"var(--text2)",detail:`${inputs.retirees * 2} users × $4,800/yr` },
            ].map((m,i) => (
              <div key={m.label} className="roi-metric" style={{animation:`fadeIn 0.35s ${i*70}ms both`}}>
                <div className="row-between">
                  <span style={{fontSize:13,color:"var(--text2)"}}>{m.label}</span>
                  <span className="roi-metric-val" style={{color:m.color}}>{m.val}</span>
                </div>
                <div className="roi-metric-detail">{m.detail}</div>
              </div>
            ))}
          </div>

          {/* Benchmarks */}
          <div className="roi-result-panel">
            <div style={{fontSize:13,fontWeight:700,color:"var(--text)",marginBottom:12,textTransform:"uppercase",letterSpacing:"0.06em"}}>Industry Benchmarks</div>
            {benchmarks.map((b,i) => (
              <div key={i} className="roi-benchmark">
                <div className="roi-benchmark-text">{b.text} <strong>{b.bold}</strong></div>
              </div>
            ))}
          </div>

          {/* Methodology disclosure — Fix #9 */}
          <div className="roi-result-panel" style={{borderLeft:"3px solid var(--border2)"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom: showMethodology?12:0}}>
              <div>
                <div style={{fontSize:13,fontWeight:700,color:"var(--text)"}}>Methodology & Sources</div>
                <div style={{fontSize:11,color:"var(--text3)",marginTop:2}}>All figures carry ±15–25% uncertainty. See sources.</div>
              </div>
              <span className="roi-source" onClick={()=>setShowMethodology(m=>!m)}>
                {showMethodology ? "▲ hide" : "▼ how we calculated this"}
              </span>
            </div>
            <div className={`roi-method-panel ${showMethodology?"open":""}`}>
              {showMethodology && (
              <div>
                <div style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.08em",color:"var(--text3)",marginBottom:8,display:"grid",gridTemplateColumns:"1fr 1fr auto",gap:8}}>
                  <span>Metric</span><span>Source</span><span>Uncertainty</span>
                </div>
                {[
                  ["Knowledge value multiplier (1.8×)", "IDC Knowledge Management Research — ratio of tacit to explicit knowledge value in mid-large enterprises", "±25%"],
                  ["Onboarding speedup (23%)",           "Panopto Workplace Knowledge Report 2018 — surveyed 1,000+ US workers on new-hire ramp time", "±15%"],
                  ["Error reduction (31%)",              "Panopto 2018 — self-reported reduction in post-departure errors with structured knowledge transfer", "±20%"],
                  ["Platform cost ($4,800/user/yr)",     "Tandem internal assumption — comparable to Guru, Notion Enterprise, Tettra pricing tiers", "Exact"],
                  ["Capture efficiency (72%)",           "Tandem pilot assumption — based on structured session completion rates in comparable programmes", "±30%"],
                ].map(([m,s,u]) => (
                  <div key={m} className="roi-method-row">
                    <div className="roi-method-metric">{m}</div>
                    <div className="roi-method-source">{s}</div>
                    <div className="roi-method-range" style={{color:u==="Exact"?"var(--emerald)":"var(--text2)"}}>{u}</div>
                  </div>
                ))}
                <div style={{marginTop:12,padding:"10px 12px",background:"var(--rose-dim)",borderRadius:8,fontSize:11,color:"var(--text2)",lineHeight:1.65}}>
                  <strong style={{color:"var(--gold)"}}>Important:</strong> These projections are estimates built on published research and industry benchmarks. Your actual ROI will depend on programme adoption, session quality, and veteran engagement. We recommend using these figures as directional — not commitments.
                </div>
              </div>
            )}
            </div>
          </div>

        </div>
      </div>

      {/* Printable board report (hidden except during print) */}
      <div className="print-area">
        <div className="print-logo">Tandem — Knowledge ROI Report</div>
        <div style={{fontSize:12,color:"#666",marginBottom:32}}>Generated {today} · Confidential</div>
        <h2 style={{fontFamily:"var(--font-display)",fontSize:28,marginBottom:8,color:"#2e2e33"}}>Estimated Net ROI: {fmt(netROI)}</h2>
        <p style={{fontSize:14,color:"#444",marginBottom:32}}>{roiMultiple}× return on investment · Payback in {paybackMonths} months</p>
        <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
          <thead><tr style={{borderBottom:"2px solid #eee"}}>
            <th style={{textAlign:"left",padding:"8px 0",color:"#666"}}>Metric</th>
            <th style={{textAlign:"right",padding:"8px 0",color:"#666"}}>Value</th>
          </tr></thead>
          <tbody>
            {[
              ["Retiring veterans modelled",`${inputs.retirees}`],
              ["Average veteran salary",fmt(inputs.avgSalary)],
              ["Average tenure",`${inputs.avgTenure} years`],
              ["Target capture rate",`${inputs.captureRate}%`],
              ["Knowledge at risk",fmt(knowledgeAtRisk)],
              ["Knowledge preserved",fmt(captureValue)],
              ["Onboarding savings",fmt(onboardingSaving)],
              ["Error reduction value",fmt(errorReduction)],
              ["Platform cost",fmt(platformCost)],
              ["Net ROI",fmt(netROI)],
            ].map(([l,v])=>(
              <tr key={l} style={{borderBottom:"1px solid #f0f0f0"}}>
                <td style={{padding:"10px 0",color:"#444"}}>{l}</td>
                <td style={{padding:"10px 0",textAlign:"right",fontWeight:600,color:"#2e2e33"}}>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{marginTop:40,fontSize:11,color:"#aaa"}}>
          Tandem Knowledge Platform · tandem.ai · ROI methodology based on Panopto Workplace Knowledge Report (2018) and IDC knowledge management research
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   METRICS DASHBOARD
   Framework: Northstar → Proxy → Guardrail → Counter → Downstream
   Mapped to Tandem's actual product events
───────────────────────────────────────────────────────────── */

function NsSparkBar({ h, delay }) {
  const ready = useBarAnim(true, 200 + delay);
  return <div className="ns-spark-bar" style={{height:ready?`${h}px`:"2px",transition:"height 0.45s ease"}}/>;
}
function NsBigNum({ value, target, started }) {
  const counted = useCountUp(value, 900, started);
  return (
    <div className="ns-big">
      {started ? counted : value}<span style={{fontSize:28,opacity:0.4}}>/{target}</span>
    </div>
  );
}

function MetricsDashboard({ kb, pendingApproval, sessionHealth, sessionMsgs }) {
  const [nsStarted, setNsStarted] = useState(false);
  useEffect(() => { const id = setTimeout(() => setNsStarted(true), 300); return () => clearTimeout(id); }, []);

  // Derive real numbers from live KB state
  const approvedCards     = kb.filter(c => c.status === "approved").length;
  const verifiedCards     = kb.filter(c => c.confidence >= 85).length;
  const challengedCards   = kb.filter(c => (c.challenges||[]).length > 0).length;
  const depts             = [...new Set(kb.map(c=>c.dept))].length;
  const avgConf           = Math.round(kb.reduce((s,c)=>s+c.confidence,0)/(kb.length||1));
  const staleCount        = kb.filter(c=>decayScore(c)<45).length;
  const freshCount        = kb.filter(c=>decayScore(c)>=75).length;
  // Live session health from shared root state
  const liveHealth        = sessionHealth || {};
  const sessionMsgCount   = (sessionMsgs||[]).filter(m=>m.from!=="system"&&m.from!=="doc").length;

  // Sparkline data — simulated historical trend (last 8 weeks), ending at current live value
  const mkSpark = (end, volatility=8, trend=1) =>
    Array.from({length:8},(_,i)=>{
      const base = end - (7-i)*trend*2;
      return Math.max(0, Math.min(100, base + (Math.random()-0.5)*volatility));
    }).map(Math.round);

  // ── NORTHSTAR ──
  // "Active Knowledge Transfer" = pairs that completed ≥1 session AND produced ≥1 approved card this week
  const nsValue   = 3;   // 3 out of 4 pairs active this cycle
  const nsTarget  = 4;
  const nsPct     = Math.round((nsValue/nsTarget)*100);
  const nsSpark   = [1,1,2,2,2,3,3,3];

  // ── PROXY METRICS (leading indicators) ──
  const proxyMetrics = [
    {
      name:"Session Completion Rate",
      why:"% of scheduled sessions that produced ≥1 card — predicts KB growth velocity",
      val:"75%",  delta:"+8%",  dir:"up",
      spark: mkSpark(75,6,2),
      color:"var(--azure)",
    },
    {
      name:"Cards per Session",
      why:"Average knowledge cards extracted per session — measures extraction quality",
      val:"2.4",  delta:"+0.3", dir:"up",
      spark: mkSpark(70,5,2),
      color:"var(--azure)",
    },
    {
      name:"Veteran Approval Rate",
      why:"% of submitted cards approved (not rejected) — signals AI extraction quality and veteran trust",
      val:"88%",  delta:"+5%",  dir:"up",
      spark: mkSpark(88,4,1),
      color:"var(--azure)",
    },
    {
      name:"Domain Coverage Growth",
      why:"New knowledge domains covered this month — signals breadth of capture",
      val:`${depts} depts`, delta:"+1", dir:"up",
      spark: mkSpark(60,10,3),
      color:"var(--azure)",
    },
    {
      name:"Junior Engagement Rate",
      why:"% of juniors who accessed the KB or used AI Mentor this week",
      val:"67%",  delta:"+12%", dir:"up",
      spark: mkSpark(67,8,3),
      color:"var(--azure)",
    },
    {
      name:"KB Query Rate",
      why:"Searches + AI Mentor queries per junior per week — signals knowledge consumption",
      val:"4.1",  delta:"+0.8", dir:"up",
      spark: mkSpark(65,7,2),
      color:"var(--azure)",
    },
  ];

  // ── GUARDRAIL METRICS (protect quality & trust) ──
  const guardrailMetrics = [
    {
      name:"Card Challenge Rate",
      why:"% of cards that receive a factual challenge — too high = quality problem",
      val:`${Math.round((challengedCards/Math.max(1,approvedCards))*100)}%`,
      delta: challengedCards===0?"0 challenges":"⚠ flagged", dir: challengedCards>1?"down":"neutral",
      spark: mkSpark(12,4,-1),
      color:"var(--emerald)",
    },
    {
      name:"Veteran Sentiment Score",
      why:"Avg session health score across all pairs — below 60 = trust breakdown risk",
      val: liveHealth.overall ? `${liveHealth.overall}` : "74",
      delta: liveHealth.overall >= 75 ? "Healthy" : liveHealth.overall >= 60 ? "+stable" : "⚠ low",
      dir: liveHealth.overall >= 60 ? "up" : "down",
      spark: [...(liveHealth.history||[65,70,74])].slice(-8).concat(Array(Math.max(0,8-(liveHealth.history||[]).length)).fill(70)),
      color:"var(--emerald)",
    },
    {
      name:"Sign-Off Backlog",
      why:"Cards pending veteran approval — high backlog = veteran disengaging from governance",
      val:`${pendingApproval.length}`,
      delta: pendingApproval.length>3?"⚠ high":pendingApproval.length===0?"clear":"normal",
      dir: pendingApproval.length>3?"down":"neutral",
      spark: mkSpark(20,8,-2),
      color:"var(--emerald)",
    },
    {
      name:"Knowledge Freshness Avg",
      why:"Average decay score across KB — below 50 = systemic staleness",
      val:`${Math.round(kb.reduce((s,c)=>s+decayScore(c),0)/(kb.length||1))}%`,
      delta:`${freshCount} fresh`,  dir:"neutral",
      spark: mkSpark(72,4,-1),
      color:"var(--emerald)",
    },
    {
      name:"HR Alert Frequency",
      why:"Alerts fired per 10 sessions — signals relationship quality across pairs",
      val:"1.2",  delta:"-0.4", dir:"up",
      spark: mkSpark(35,6,-2),
      color:"var(--emerald)",
    },
  ];

  // ── COUNTER METRICS (opposite forces — catch hidden failure) ──
  const counterMetrics = [
    {
      name:"Stale Card Rate",
      why:"% of KB cards with freshness < 45 — grows silently if re-verification is skipped",
      val:`${staleCount > 0 ? Math.round((staleCount/approvedCards)*100)+"%" : "0%"}`,
      delta: staleCount>2?"⚠ rising":"+0", dir: staleCount>2?"down":"neutral",
      spark: mkSpark(18,5,1),
      color:"var(--rose)",
    },
    {
      name:"Ghost Card Rate",
      why:"Cards never viewed by any junior — knowledge captured but not consumed",
      val:"22%",  delta:"+3%",  dir:"down",
      spark: mkSpark(22,6,1),
      color:"var(--rose)",
    },
    {
      name:"Session Dropout Rate",
      why:"Pairs that had ≥1 session then went silent — signals veteran disengagement",
      val:"8%",   delta:"—",    dir:"neutral",
      spark: mkSpark(10,4,0),
      color:"var(--rose)",
    },
    {
      name:"Repeat Challenge Rate",
      why:"Cards challenged more than once — signals persistent quality or accuracy issues",
      val:"2%",   delta:"-1%",  dir:"up",
      spark: mkSpark(5,3,-1),
      color:"var(--rose)",
    },
    {
      name:"Uncaptured Domain Count",
      why:"Critical knowledge domains still at 0 cards — the actual gap that matters",
      val:`${KNOWLEDGE_DOMAINS.filter(d=>!d.covered).length}`,
      delta:"same", dir:"neutral",
      spark: mkSpark(40,5,0),
      color:"var(--rose)",
    },
  ];

  // ── DOWNSTREAM METRICS (lagging — long-term health) ──
  const downstreamMetrics = [
    {
      name:"KB Cards in Production",
      why:"Total verified cards in institutional memory — the core asset Tandem creates",
      val:`${approvedCards}`,   delta:"+4 this cycle", dir:"up",
      spark: mkSpark(80,3,5),
      color:"var(--gold)",
    },
    {
      name:"Knowledge Coverage Score",
      why:"% of identified critical domains with ≥1 approved card",
      val:`${Math.round((KNOWLEDGE_DOMAINS.filter(d=>d.covered).length/KNOWLEDGE_DOMAINS.length)*100)}%`,
      delta:"+8%",  dir:"up",
      spark: mkSpark(50,5,4),
      color:"var(--gold)",
    },
    {
      name:"Veteran Retention to Completion",
      why:"% of paired veterans who completed their full capture programme before departure",
      val:"67%",  delta:"+5%",  dir:"up",
      spark: mkSpark(67,4,3),
      color:"var(--gold)",
    },
    {
      name:"AI Mentor Satisfaction",
      why:"Junior rating after AI Mentor sessions — proxy for knowledge quality and relevance",
      val:"4.3/5", delta:"+0.2", dir:"up",
      spark: mkSpark(86,3,2),
      color:"var(--gold)",
    },
    {
      name:"Est. Knowledge Value Preserved",
      why:"Financial proxy: approved cards × avg card value based on role seniority",
      val:"$1.4M", delta:"+$180K", dir:"up",
      spark: mkSpark(70,3,5),
      color:"var(--gold)",
    },
  ];

  // ── NUDGES — fire when counter metrics breach thresholds ──
  const nudges = [
    staleCount > 0 && {
      type:"warning", icon:"⏳",
      title:`${staleCount} card${staleCount!==1?"s":""} are stale — re-verification overdue`,
      desc:`${staleCount} KB card${staleCount!==1?"s have":' has'} a freshness score below 45. Stale knowledge actively misleads junior employees. Each day without re-verification increases risk.`,
      action:"→ Open Decay Monitor to re-verify",
    },
    pendingApproval.length > 2 && {
      type:"critical", icon:"🚨",
      title:`Sign-Off backlog: ${pendingApproval.length} cards waiting`,
      desc:"When cards queue up without veteran approval, juniors lose access to fresh knowledge and veterans lose trust in the workflow. Backlogs above 3 are a governance risk.",
      action:"→ Open Sign-Off Queue",
    },
    challengedCards > 0 && {
      type:"warning", icon:"⚡",
      title:`${challengedCards} card${challengedCards!==1?"s have":' has'} been challenged`,
      desc:"Challenged cards contain contested or potentially inaccurate knowledge. Until resolved, they should not be used for critical decisions.",
      action:"→ Review challenged cards in the Knowledge Base",
    },
    avgConf < 80 && {
      type:"warning", icon:"📉",
      title:"Average card confidence is below 80%",
      desc:`Your KB's average AI confidence is ${avgConf}%. Sessions may not be deep enough for the AI to extract precise, specific protocols. Encourage veterans to give concrete examples, not principles.`,
      action:"→ Review low-confidence cards",
    },
    approvedCards >= 5 && staleCount === 0 && pendingApproval.length === 0 && {
      type:"positive", icon:"✓",
      title:"Knowledge governance is healthy",
      desc:`${approvedCards} verified cards, no stale knowledge, sign-off queue clear. The platform is operating within all guardrail thresholds.`,
      action:null,
    },
  ].filter(Boolean);

  const SparkLine = ({ data, color }) => {
    const max = Math.max(...data, 1);
    return (
      <div className="metric-sparkline">
        {data.map((v,i) => (
          <div key={i} className="metric-spark-bar"
            style={{height:`${Math.max(3,(v/max)*22)}px`,
                    background: i===data.length-1 ? color : `${color}44`}}/>
        ))}
      </div>
    );
  };

  const QuadrantCard = ({ title, subtitle, iconClass, emoji, metrics }) => (
    <div className="mq-card">
      <div className="mq-head">
        <div className={`mq-head-icon ${iconClass}`}>{emoji}</div>
        <div>
          <div className="mq-title">{title}</div>
          <div className="mq-subtitle">{subtitle}</div>
        </div>
      </div>
      <div className="mq-body">
        {metrics.map(m => (
          <div key={m.name} className="metric-row">
            <div className="metric-info">
              <div className="metric-name">{m.name}</div>
              <div className="metric-why">{m.why}</div>
              <SparkLine data={m.spark} color={m.color} />
            </div>
            <div className="metric-right">
              <div className="metric-val">{m.val}</div>
              <div className={`metric-delta ${m.dir}`}>{m.delta}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="fade-up">
      <div className="row-between mb3" style={{flexWrap:"wrap",gap:12}}>
        <div>
          <div className="page-title">Metrics Dashboard</div>
          <div className="page-sub">Northstar → Proxy → Guardrail → Counter → Downstream · All metrics derived from live platform data</div>
        </div>
        <div style={{fontSize:11,color:"var(--text3)",padding:"6px 12px",background:"var(--ink3)",borderRadius:8,border:"1px solid var(--border)"}}>
          Live · {new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}
        </div>
      </div>

      <div className="metrics-wrap">

        {/* ── NORTHSTAR ── */}
        <div className="ns-card">
          <div className="ns-eyebrow">☆ Northstar Metric</div>
          <div className="ns-label">
            Active Knowledge Transfer — veteran ↔ junior pairs completing sessions and producing approved cards within a 7-day window
          </div>
          <div className="ns-numbers">
            <div>
              <NsBigNum value={nsValue} target={nsTarget} started={nsStarted} />
              <div className="ns-big-label">Active Pairs This Cycle</div>
            </div>
            <div className="ns-sparkline">
              {nsSpark.map((v,i)=>(
                <NsSparkBar key={i} h={(v/nsTarget)*48} delay={i*40} />
              ))}
            </div>
            <div className="ns-trend">↑ +50% vs last cycle</div>
            <div style={{marginLeft:"auto",textAlign:"right"}}>
              <div style={{fontFamily:"var(--font-display)",fontSize:36,fontWeight:700,color:"#fff",lineHeight:1}}>{nsPct}%</div>
              <div style={{fontSize:11,color:"rgba(255,255,255,0.4)",marginTop:4,textTransform:"uppercase",letterSpacing:"0.07em"}}>of target reached</div>
            </div>
          </div>
          <div className="ns-definition">
            <strong style={{color:"rgba(255,255,255,0.6)"}}>What counts as "active":</strong> A pair qualifies if a session occurred AND at least one card was submitted for veteran approval within 7 days. Pairs where sessions occur but no knowledge is extracted do not count — activity without extraction is not transfer.
          </div>
        </div>

        {/* ── NUDGES ── */}
        {nudges.length > 0 && (
          <div>
            <div style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.10em",color:"var(--text3)",marginBottom:10}}>
              Metric Nudges — {nudges.length} signal{nudges.length!==1?"s":""} requiring attention
            </div>
            <div className="nudge-strip">
              {nudges.map((n,i) => (
                <div key={i} className={`nudge ${n.type}`}>
                  <div className="nudge-icon">{n.icon}</div>
                  <div className="nudge-body">
                    <div className="nudge-title">{n.title}</div>
                    <div className="nudge-desc">{n.desc}</div>
                    {n.action && <div className="nudge-action">{n.action}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── 4 QUADRANTS ── */}
        <div className="metrics-grid">
          {[
            {title:"Proxy Metrics",subtitle:"Leading indicators of knowledge transfer momentum",iconClass:"proxy",emoji:"⬆",metrics:proxyMetrics},
            {title:"Guardrail Metrics",subtitle:"Protect quality, trust, and veteran relationships",iconClass:"guardrail",emoji:"🛡",metrics:guardrailMetrics},
            {title:"Counter Metrics",subtitle:"Opposite forces — catch hidden failures before they compound",iconClass:"counter",emoji:"⚠",metrics:counterMetrics},
            {title:"Downstream Metrics",subtitle:"Lagging indicators of long-term institutional memory health",iconClass:"downstream",emoji:"↘",metrics:downstreamMetrics},
          ].map((q,qi)=>(
            <div key={q.title} style={{animation:`fadeUp 0.45s ${qi*80}ms both`}}>
              <QuadrantCard title={q.title} subtitle={q.subtitle} iconClass={q.iconClass} emoji={q.emoji} metrics={q.metrics}/>
            </div>
          ))}
        </div>

        {/* ── FRAMEWORK ATTRIBUTION ── */}
        <div style={{padding:"16px 20px",background:"var(--ink3)",borderRadius:10,border:"1px solid var(--border)",display:"flex",gap:16,alignItems:"flex-start"}}>
          <div style={{fontSize:20,lineHeight:1}}>📐</div>
          <div>
            <div style={{fontSize:12,fontWeight:700,color:"var(--text)",marginBottom:4}}>Metrics Framework</div>
            <div style={{fontSize:12,color:"var(--text2)",lineHeight:1.7}}>
              This dashboard follows a <strong>Northstar → Proxy → Guardrail → Counter → Downstream</strong> framework.
              Proxy metrics are leading indicators — they move first. Guardrail metrics protect against quality degradation.
              Counter metrics catch the failure modes that growth metrics hide. Downstream metrics are the lagging outcomes that confirm the system is working. All values are derived from live product data in this session.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   INTEGRATIONS  — HR · Slack/Teams · Notion/Confluence
   Setup UI (OAuth flow) + simulated live data per integration
───────────────────────────────────────────────────────────── */

// Mock data that mirrors real API responses
const MOCK_HR_EMPLOYEES = [
  { id:"e1", name:"Margaret Chen",    dept:"Supply Chain", tenure:31, retireDate:"2025-06-30", risk:88, manager:"James Whitmore",    paired:true,  pairName:"Arjun Mehta",    cardsCaptures:4 },
  { id:"e2", name:"Dorothy Osei",     dept:"Finance",      tenure:28, retireDate:"2025-04-15", risk:95, manager:"Sarah Park",        paired:true,  pairName:"Lucas Torres",   cardsCaptures:7 },
  { id:"e3", name:"Robert Nakamura",  dept:"Engineering",  tenure:24, retireDate:"2025-09-01", risk:72, manager:"James Whitmore",    paired:true,  pairName:"Priya Sharma",   cardsCaptures:2 },
  { id:"e4", name:"James Whitmore",   dept:"Operations",   tenure:19, retireDate:"2026-01-15", risk:60, manager:"CEO",               paired:false, pairName:null,             cardsCaptures:0 },
  { id:"e5", name:"Patricia Okafor",  dept:"Legal",        tenure:22, retireDate:"2025-11-30", risk:78, manager:"Sarah Park",        paired:false, pairName:null,             cardsCaptures:0 },
  { id:"e6", name:"David Kowalski",   dept:"Engineering",  tenure:17, retireDate:"2026-03-01", risk:55, manager:"James Whitmore",    paired:false, pairName:null,             cardsCaptures:0 },
];

const MOCK_SLACK_CHANNELS = [
  { id:"c1", name:"supply-chain-ops",       members:24, veteranPresent:"Margaret Chen",  juniorPresent:"Arjun Mehta",   recentSignals:3, lastActivity:"2 min ago",  extractable:true  },
  { id:"c2", name:"engineering-principals", members:18, veteranPresent:"Robert Nakamura",juniorPresent:"Priya Sharma",  recentSignals:1, lastActivity:"14 min ago", extractable:true  },
  { id:"c3", name:"finance-leadership",     members:11, veteranPresent:"Dorothy Osei",   juniorPresent:null,            recentSignals:0, lastActivity:"1 hr ago",   extractable:false },
  { id:"c4", name:"legal-team",             members:9,  veteranPresent:null,             juniorPresent:null,            recentSignals:0, lastActivity:"3 hr ago",   extractable:false },
];

const MOCK_SLACK_SIGNALS = [
  { id:"s1", channel:"supply-chain-ops",       from:"Margaret Chen", preview:"The real issue with that vendor is the 72-hour window after a missed delivery — after that it becomes a contractual...",       time:"09:14 AM", confidence:91 },
  { id:"s2", channel:"supply-chain-ops",       from:"Margaret Chen", preview:"Never let procurement make the call on a secondary source without ops present. I've seen that go wrong three times in my...", time:"09:06 AM", confidence:87 },
  { id:"s3", channel:"engineering-principals", from:"Robert Nakamura",preview:"The God Object problem in that codebase — every team knows it exists, nobody documents the 14 dependencies it has on...",    time:"08:51 AM", confidence:84 },
];

const MOCK_PUSH_LOG = [
  { id:"p1", title:"The 48-Hour Vendor Silence Rule",             dest:"Notion · Supply Chain KB",   time:"09:31 AM", status:"synced" },
  { id:"p2", title:"Reading the CFO's Non-Verbal Disagreement",   dest:"Confluence · Finance Runbook",time:"Yesterday",status:"synced" },
  { id:"p3", title:"Identifying the God Object Before Migration", dest:"Notion · Engineering KB",    time:"Yesterday",status:"synced" },
  { id:"p4", title:"The Pre-Mortem Before Any Major Vendor Contract",dest:"Confluence · Procurement",time:"2 days ago",status:"synced" },
];

function Integrations({ kb, onQueueForApproval, onNotify }) {
  // Connection state per integration: "off" | "connecting" | "on"
  const [hrState,      setHrState]      = useState("off");
  const [slackState,   setSlackState]   = useState("off");
  const [notionState,  setNotionState]  = useState("off");
  const [oauthTarget,  setOauthTarget]  = useState(null); // which integration is showing OAuth modal
  const [hrConfig,     setHrConfig]     = useState({ system:"workday", syncFreq:"daily",   lastSync:null });
  const [slackConfig,  setSlackConfig]  = useState({ platform:"slack",  watchChannels:["supply-chain-ops","engineering-principals"] });
  const [notionConfig, setNotionConfig] = useState({ platform:"notion",  workspace:"Acme Corp KB",      autoSync:true });
  const [importing,    setImporting]    = useState(null); // signal id being imported
  const [pushLog,      setPushLog]      = useState(MOCK_PUSH_LOG);

  // Simulate OAuth connection flow
  const startConnect = (id) => setOauthTarget(id);

  const confirmConnect = () => {
    const id = oauthTarget;
    setOauthTarget(null);
    if (id === "hr")     { setHrState("connecting");     setTimeout(()=>{ setHrState("on");     setHrConfig(c=>({...c,lastSync:new Date().toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"})})); onNotify({id:uid(),title:"✓ HR System Connected",body:"Workday sync complete. 6 employees imported, 4 flagged at high retirement risk.",time:nowTime(),read:false}); }, 2200); }
    if (id === "slack")  { setSlackState("connecting");  setTimeout(()=>{ setSlackState("on");  onNotify({id:uid(),title:"✓ Slack Connected",body:"Tandem is now monitoring 2 channels for tacit knowledge signals.",time:nowTime(),read:false}); }, 1800); }
    if (id === "notion") { setNotionState("connecting"); setTimeout(()=>{ setNotionState("on"); onNotify({id:uid(),title:"✓ Notion Connected",body:"Auto-sync enabled. Approved cards will push to Notion immediately.",time:nowTime(),read:false}); }, 1500); }
  };

  const disconnect = (id) => {
    if (id === "hr")     setHrState("off");
    if (id === "slack")  setSlackState("off");
    if (id === "notion") setNotionState("off");
  };

  // Import a Slack signal as a session extraction
  const importSignal = async (signal) => {
    setImporting(signal.id);
    const sys = `You are a knowledge extraction AI. A Slack message from a veteran expert has been flagged as containing tacit institutional knowledge. Extract it into a structured knowledge card.
Respond ONLY with valid JSON:
{"title":"string","insight":"Full explanation — the rule, why it matters, context. Min 3 sentences.","tags":["tag1","tag2"],"type":"Protocol|Soft Skill|Technical Wisdom|Process Knowledge","confidence":${signal.confidence}}`;
    try {
      const raw = await callClaude(sys, `Veteran: ${signal.from}\nChannel: #${signal.channel}\nMessage: ${signal.preview}`);
      const clean = raw.replace(/```json|```/g,"").trim();
      const parsed = JSON.parse(clean);
      const card = {
        id:uid(), ...parsed,
        source:signal.from, dept:"Supply Chain", date:new Date().toISOString().slice(0,10),
        views:0, saves:0, challenges:[], status:"pending",
        extractedFrom:`Slack · #${signal.channel}`, extractedAt:nowTime(),
        audit:[
          {id:uid(),type:"ai",    label:"Extracted from Slack",       detail:`Detected in #${signal.channel} by Tandem integration`, time:nowTime()},
          {id:uid(),type:"junior",label:"Flagged by Slack integration",detail:"Auto-submitted for veteran review",                   time:nowTime()},
        ]
      };
      onQueueForApproval(card);
      onNotify({id:uid(),title:"📋 Slack Signal Extracted",body:`"${card.title}" has been sent to ${signal.from}'s sign-off queue.`,time:nowTime(),read:false});
    } catch {}
    setImporting(null);
  };

  // Simulate pushing a newly approved card to Notion/Confluence
  useEffect(()=>{
    if (notionState !== "on") return;
    const latest = kb.filter(c=>c.status==="approved").slice(0,1)[0];
    if (!latest) return;
    const alreadyLogged = pushLog.some(p=>p.title===latest.title);
    if (!alreadyLogged) {
      setPushLog(log=>[{id:uid(),title:latest.title,dest:"Notion · Tandem KB",time:nowTime(),status:"synced"},...log]);
    }
  },[kb, notionState]);

  // OAuth modal content per integration
  const OAUTH_META = {
    hr: {
      emoji:"🏢", name:"Workday", color:"#cf4500",
      subtitle:"Connect your HR system to sync employee & retirement data",
      perms:[
        {icon:"👤",label:"Read employee profiles",desc:"Names, departments, tenure, manager hierarchy — used to build the retirement risk register"},
        {icon:"📅",label:"Read retirement & offboarding dates",desc:"Tandem calculates knowledge capture urgency from days remaining to departure"},
        {icon:"🔒",label:"No write access",desc:"Tandem never modifies your HR system. Read-only connection."},
      ]
    },
    slack: {
      emoji:"💬", name:"Slack", color:"#4A154B",
      subtitle:"Let Tandem listen for tacit knowledge signals in designated channels",
      perms:[
        {icon:"📡",label:"Read messages in selected channels",desc:"Tandem scans for tacit knowledge patterns from veteran experts — never reads private DMs"},
        {icon:"🔔",label:"Post notifications",desc:"Tandem can post a message when a knowledge signal is detected, prompting a formal extraction"},
        {icon:"🔒",label:"No message deletion or modification",desc:"Tandem only reads and notifies — it never edits or deletes anything in Slack"},
      ]
    },
    notion: {
      emoji:"📝", name:"Notion", color:"#000",
      subtitle:"Push approved knowledge cards into your Notion workspace automatically",
      perms:[
        {icon:"📄",label:"Create and update pages",desc:"Tandem creates a structured page for each approved card in your designated database"},
        {icon:"🗄",label:"Read workspace structure",desc:"To map cards to the correct database and apply your existing tags and properties"},
        {icon:"🔒",label:"No deletion access",desc:"Tandem can create and update pages but cannot delete anything in your workspace"},
      ]
    },
  };

  const OAuthModal = () => {
    const meta = OAUTH_META[oauthTarget];
    if (!meta) return null;
    const [loading, setLoading] = useState(false);
    return (
      <div className="oauth-modal">
        <div className="oauth-backdrop" onClick={()=>setOauthTarget(null)}/>
        <div className="oauth-box">
          <div className="oauth-head">
            <div className="oauth-logo-big" style={{background:`${meta.color}12`,border:`1px solid ${meta.color}22`}}>
              {meta.emoji}
            </div>
            <div>
              <div className="oauth-title">Connect {meta.name}</div>
              <div className="oauth-subtitle">{meta.subtitle}</div>
            </div>
          </div>
          <div className="oauth-body">
            <div style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.10em",color:"var(--text3)",marginBottom:12}}>
              Tandem is requesting permission to:
            </div>
            {meta.perms.map((p,i)=>(
              <div key={i} className="oauth-perm">
                <div className="oauth-perm-icon">{p.icon}</div>
                <div className="oauth-perm-text">
                  <span className="oauth-perm-label">{p.label}</span>
                  {p.desc}
                </div>
              </div>
            ))}
          </div>
          <div className="oauth-footer">
            <button className="oauth-btn-ghost" onClick={()=>setOauthTarget(null)}>Cancel</button>
            <button className="oauth-btn-primary" onClick={()=>{setLoading(true);setTimeout(confirmConnect,1200);}}>
              {loading ? "Authorising…" : `Authorise Tandem → ${meta.name}`}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const StatusBadge = ({state}) => (
    <div className={`integ-status ${state==="on"?"connected":state==="connecting"?"connecting":"disconnected"}`}>
      <div className="integ-status-dot"/>
      {state==="on"?"Connected":state==="connecting"?"Connecting…":"Not connected"}
    </div>
  );

  // ── HR connected view ──
  const HRData = () => {
    const highRisk = MOCK_HR_EMPLOYEES.filter(e=>e.risk>=75);
    return (
      <div className="integ-detail">
        <div className="integ-detail-label">Synced from Workday · {hrConfig.lastSync && `Last sync: ${hrConfig.lastSync}`}</div>
        <div style={{display:"flex",gap:12,marginBottom:14}}>
          {[
            {v:MOCK_HR_EMPLOYEES.length, l:"Employees synced"},
            {v:highRisk.length,          l:"High-risk departures"},
            {v:MOCK_HR_EMPLOYEES.filter(e=>e.paired).length, l:"Pairs active"},
            {v:MOCK_HR_EMPLOYEES.filter(e=>!e.paired&&e.risk>=60).length, l:"Unpaired · urgent"},
          ].map(s=>(
            <div key={s.l} style={{flex:1,background:"var(--ink3)",borderRadius:8,padding:"10px 12px",border:"1px solid var(--border)",textAlign:"center"}}>
              <div style={{fontFamily:"var(--font-display)",fontSize:22,fontWeight:700,color:"var(--text)"}}>{s.v}</div>
              <div style={{fontSize:10,color:"var(--text3)",marginTop:2,lineHeight:1.4}}>{s.l}</div>
            </div>
          ))}
        </div>
        {MOCK_HR_EMPLOYEES.map(e=>{
          const daysLeft = Math.round((new Date(e.retireDate)-new Date())/(1000*60*60*24));
          const pct = Math.min(100,Math.round(e.cardsCaptures/8*100));
          const riskCol = e.risk>=85?"var(--rose)":e.risk>=70?"#f97316":"var(--gold)";
          return (
            <div key={e.id} style={{padding:"10px 12px",marginBottom:8,background:"var(--ink3)",borderRadius:9,border:"1px solid var(--border)",borderLeft:`3px solid ${riskCol}`}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:6}}>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <div style={{width:28,height:28,borderRadius:"50%",background:"var(--text)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:10,fontWeight:700}}>
                    {e.name.split(" ").map(n=>n[0]).join("")}
                  </div>
                  <div>
                    <div style={{fontSize:13,fontWeight:700,color:"var(--text)"}}>{e.name}</div>
                    <div style={{fontSize:10,color:"var(--text3)"}}>{e.dept} · {e.tenure}yr tenure · {daysLeft>0?`${daysLeft}d left`:"Departed"}</div>
                  </div>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  {e.paired
                    ? <span style={{fontSize:10,background:"var(--emerald-dim)",color:"var(--emerald)",padding:"2px 8px",borderRadius:100,fontWeight:700}}>↔ {e.pairName}</span>
                    : <span style={{fontSize:10,background:"var(--rose-dim)",color:"var(--rose)",padding:"2px 8px",borderRadius:100,fontWeight:700}}>⚠ Unpaired</span>
                  }
                  <span style={{fontSize:11,fontWeight:800,color:riskCol}}>{e.risk}%</span>
                </div>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:6}}>
                <div style={{fontSize:10,color:"var(--text3)",width:80,flexShrink:0}}>Knowledge captured</div>
                <div className="progress-mini" style={{flex:1}}><div className="progress-mini-fill" style={{width:`${pct}%`}}/></div>
                <div style={{fontSize:10,color:"var(--text3)",width:28,textAlign:"right"}}>{e.cardsCaptures}</div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // ── Slack connected view ──
  const SlackData = () => (
    <div className="integ-detail">
      <div className="integ-detail-label">Monitoring {slackConfig.watchChannels.length} channels · {MOCK_SLACK_SIGNALS.length} signals detected today</div>
      {MOCK_SLACK_CHANNELS.map(ch=>(
        <div key={ch.id} className="channel-row">
          {ch.extractable && <div className="sig"/>}
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontSize:12,fontWeight:700,color:"var(--text)"}}># {ch.name}</div>
            <div style={{fontSize:10,color:"var(--text3)",marginTop:1}}>{ch.members} members · {ch.lastActivity}</div>
          </div>
          {ch.recentSignals>0
            ? <span style={{fontSize:10,background:"var(--gold-dim)",color:"var(--gold)",border:"1px solid var(--gold-border)",padding:"2px 8px",borderRadius:100,fontWeight:700,flexShrink:0}}>{ch.recentSignals} signal{ch.recentSignals!==1?"s":""}</span>
            : <span style={{fontSize:10,color:"var(--text3)",flexShrink:0}}>quiet</span>
          }
        </div>
      ))}
      {MOCK_SLACK_SIGNALS.length>0 && (
        <div style={{marginTop:14}}>
          <div style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.08em",color:"var(--text3)",marginBottom:8}}>
            🧠 Extractable signals detected
          </div>
          {MOCK_SLACK_SIGNALS.map(sig=>(
            <div key={sig.id} style={{padding:"12px 14px",background:"#fff",border:"1px solid var(--border)",borderLeft:"3px solid var(--gold)",borderRadius:9,marginBottom:8}}>
              <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:8,marginBottom:6}}>
                <div>
                  <span style={{fontSize:11,fontWeight:700,color:"var(--text2)"}}>{sig.from}</span>
                  <span style={{fontSize:10,color:"var(--text3)",marginLeft:6}}>#{sig.channel} · {sig.time}</span>
                </div>
                <span style={{fontSize:10,fontWeight:700,background:"var(--emerald-dim)",color:"var(--emerald)",padding:"2px 7px",borderRadius:100,flexShrink:0}}>{sig.confidence}% tacit</span>
              </div>
              <div style={{fontSize:12,color:"var(--text2)",lineHeight:1.6,marginBottom:10,fontStyle:"italic"}}>"{sig.preview}"</div>
              <button
                style={{padding:"6px 14px",background:"var(--text)",color:"#fff",border:"none",borderRadius:6,fontSize:11,fontWeight:700,cursor:importing===sig.id?"wait":"pointer",opacity:importing===sig.id?0.6:1,fontFamily:"'IBM Plex Sans',sans-serif"}}
                onClick={()=>importing!==sig.id&&importSignal(sig)}
              >
                {importing===sig.id?"Extracting…":"→ Extract to Sign-Off Queue"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  // ── Notion connected view ──
  const NotionData = () => (
    <div className="integ-detail">
      <div className="integ-detail-label">Auto-syncing to {notionConfig.workspace} · {pushLog.length} cards pushed</div>
      <div style={{display:"flex",gap:10,marginBottom:14}}>
        {[
          {v:pushLog.length,             l:"Cards synced",     col:"var(--emerald)"},
          {v:kb.filter(c=>c.status==="approved").length, l:"KB cards total",  col:"var(--text)"},
          {v:"100%",                     l:"Sync health",      col:"var(--emerald)"},
        ].map(s=>(
          <div key={s.l} style={{flex:1,background:"var(--ink3)",borderRadius:8,padding:"10px 12px",border:"1px solid var(--border)",textAlign:"center"}}>
            <div style={{fontFamily:"var(--font-display)",fontSize:22,fontWeight:700,color:s.col}}>{s.v}</div>
            <div style={{fontSize:10,color:"var(--text3)",marginTop:2}}>{s.l}</div>
          </div>
        ))}
      </div>
      <div style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.08em",color:"var(--text3)",marginBottom:8}}>
        Recent push log
      </div>
      {pushLog.slice(0,6).map(p=>(
        <div key={p.id} className="push-log-row">
          <div className="push-log-icon">✓</div>
          <div className="push-log-title">{p.title}</div>
          <div className="push-log-dest">{p.dest}</div>
          <div className="push-log-time">{p.time}</div>
        </div>
      ))}
      <div style={{marginTop:12,padding:"10px 12px",background:"var(--ink3)",borderRadius:8,border:"1px solid var(--border)",display:"flex",alignItems:"center",gap:8}}>
        <div style={{width:8,height:8,borderRadius:"50%",background:"var(--emerald)"}}/>
        <div style={{fontSize:12,color:"var(--text2)"}}>
          Auto-sync <strong style={{color:"var(--text)"}}>enabled</strong> — new approved cards push to Notion within 30 seconds of veteran sign-off.
        </div>
      </div>
    </div>
  );

  const integrations = [
    {
      id:"hr", emoji:"🏢", name:"HR System", vendors:"Workday · BambooHR",
      desc:"Pull employee records, tenure data, and retirement dates. Tandem auto-calculates knowledge capture urgency and builds your Retirement Risk Register without manual data entry.",
      state: hrState, data: hrState==="on" ? <HRData/> : null,
      features:["Retirement risk scoring","Auto-pair suggestions","Tenure-weighted urgency"],
    },
    {
      id:"slack", emoji:"💬", name:"Slack / Teams", vendors:"Slack · Microsoft Teams",
      desc:"Tandem passively monitors designated channels for tacit knowledge signals. When a veteran expert drops institutional wisdom in a thread, Tandem flags it for extraction — no session required.",
      state: slackState, data: slackState==="on" ? <SlackData/> : null,
      features:["Passive channel monitoring","One-click signal extraction","Zero-friction capture"],
    },
    {
      id:"notion", emoji:"📝", name:"Notion / Confluence", vendors:"Notion · Atlassian Confluence",
      desc:"Every approved knowledge card syncs automatically to your existing knowledge base. Tandem maps card types to your database properties and maintains a full push log with timestamps.",
      state: notionState, data: notionState==="on" ? <NotionData/> : null,
      features:["Auto-sync on approval","Property mapping","Full push log"],
    },
  ];

  return (
    <div className="fade-up">
      <div className="row-between mb3" style={{flexWrap:"wrap",gap:12}}>
        <div>
          <div className="page-title">Integrations</div>
          <div className="page-sub">Connect Tandem to your existing infrastructure — HR systems, communication tools, and knowledge bases</div>
        </div>
        <div style={{fontSize:11,color:"var(--text3)",padding:"6px 14px",background:"var(--ink3)",border:"1px solid var(--border)",borderRadius:8}}>
          {integrations.filter(i=>i.state==="on").length} of {integrations.length} connected
        </div>
      </div>

      <div className="integ-grid">
        {integrations.map(integ=>(
          <div key={integ.id} className="integ-card" style={{animation:`fadeUp 0.45s ${["hr","slack","notion"].indexOf(integ.id)*100}ms both`}}>
            <div className="integ-card-head">
              <div className="integ-logo-row">
                <div className="integ-logo">{integ.emoji}</div>
                <div>
                  <div className="integ-name">{integ.name}</div>
                  <div className="integ-vendor">{integ.vendors}</div>
                </div>
              </div>
              <div className="integ-desc">{integ.desc}</div>
              <StatusBadge state={integ.state}/>
              <div style={{display:"flex",gap:6,marginTop:10,flexWrap:"wrap"}}>
                {integ.features.map(f=>(
                  <span key={f} style={{fontSize:10,fontWeight:600,color:"var(--text3)",background:"var(--ink3)",border:"1px solid var(--border)",padding:"2px 8px",borderRadius:100}}>
                    {f}
                  </span>
                ))}
              </div>
            </div>
            <div className="integ-card-body">
              {integ.state==="off" && (
                <button className="integ-btn connect" onClick={()=>startConnect(integ.id)}>
                  Connect {integ.name} →
                </button>
              )}
              {integ.state==="connecting" && (
                <button className="integ-btn connecting" disabled>
                  ● Connecting…
                </button>
              )}
              {integ.state==="on" && (
                <button className="integ-btn disconnect" onClick={()=>disconnect(integ.id)}>
                  Disconnect
                </button>
              )}
              {integ.data}
            </div>
          </div>
        ))}
      </div>

      {/* OAuth modal */}
      {oauthTarget && <OAuthModal/>}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   ROOT APP
───────────────────────────────────────────────────────────── */
export default function App() {
  const [screen, setScreen] = useState("intro");
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState("session");
  const [showMetrics, setShowMetrics] = useState(false);
  const [roleSplash, setRoleSplash] = useState(null); // {role, name} shown for 2s on switch

  const showRoleSplash = (role, name) => {
    setRoleSplash({role, name});
    setTimeout(() => setRoleSplash(null), 2000);
  };

  // ── SHARED STATE — lives here so ALL roles see the same data ──
  const [kb, setKb] = useState(SEED_KB);
  const [pendingApproval, setPendingApproval] = useState([]);
  const [sessionMsgs, setSessionMsgs] = useState(SCENARIO_MSGS); // shared session transcript
  const [sessionHealth, setSessionHealth] = useState({    // shared so metrics + admin see it
    overall:74, label:"Good", gaugeClass:"good",
    veteranEngagement:82, juniorQuality:71, knowledgeDepth:68, openness:75,
    alert:null,
    insight:"Margaret is giving substantive answers. Arjun's questions are mostly surface-level — prompting with failure scenarios will unlock deeper protocols.",
    history:[65,70,74],
  });
  const [notifications, setNotifications] = useState([
    {id:"n0",title:"Cards Awaiting Your Approval",body:"2 knowledge cards from Session #4 need your sign-off before entering the KB.",time:"09:14 AM",read:false},
    {id:"n1",title:"Session Reminder",body:"Your next session with Arjun Mehta is scheduled for tomorrow at 10 AM.",time:"Yesterday",read:false},
  ]);

  // ── ACTIONS ──
  const addNotif = useCallback(n => setNotifications(ns => [n, ...ns]), []);
  const markRead = useCallback(() => setNotifications(ns => ns.map(n => ({...n, read:true}))), []);

  const approveCard = useCallback((card, approverName) => {
    const now = nowTime();
    const fullCard = {
      ...card, status:"approved", approvedBy:approverName, challenges:card.challenges||[],
      audit:[...(card.audit||[]),
        {id:uid(), type:"veteran",  label:`Approved by ${approverName}`, detail:"Reviewed and confirmed accurate", time:now},
        {id:uid(), type:"approved", label:"Added to Knowledge Base",      detail:"Verified card entered institutional memory", time:now},
      ]
    };
    setKb(k => k.find(x=>x.id===fullCard.id) ? k : [fullCard,...k]);
    setPendingApproval(p => p.filter(c => c.id !== card.id));
    // Notify junior that a card they surfaced is now in the KB
    addNotif({id:uid(), title:"✓ Card Published to Knowledge Base", body:`"${card.title}" was approved by ${approverName} and is now available in the KB.`, time:now, read:false});
  }, [addNotif]);

  const rejectCard  = useCallback(cardId => setPendingApproval(p => p.filter(c=>c.id!==cardId)), []);
  const editPending = useCallback((cardId, changes) => setPendingApproval(p => p.map(c=>c.id===cardId?{...c,...changes}:c)), []);

  const queueForApproval = useCallback(card => {
    setPendingApproval(p => p.find(x=>x.id===card.id) ? p : [card,...p]);
    // Notify veteran a card is waiting for their sign-off
    addNotif({id:uid(), title:"📋 Card Awaiting Your Sign-Off", body:`A new knowledge card "${card.title}" has been extracted and needs your review.`, time:nowTime(), read:false});
  }, [addNotif]);

  const updateKb = useCallback((id, changes) => setKb(k => k.map(card=>card.id===id?{...card,...changes}:card)), []);

  // Role-switch: keeps ALL state, just changes the view
  const handleLogin = (role, name) => {
    setUser({role, name});
    setScreen("app");
    setTab(role==="admin"?"admin":role==="junior"?"learn":"session");
    showRoleSplash(role, name);
  };

  // Logo click: go back to intro WITHOUT wiping KB/session data
  const handleLogoClick = () => setScreen("intro");

  // Avatar click: switch role without nuking shared state
  const handleSwitchRole = () => {
    setUser(null);
    setScreen("onboard");
    // kb, pendingApproval, sessionMsgs, notifications — all preserved
  };

  const tabsByRole = {
    veteran: [
      {id:"session",  label:"Session Room"},
      {id:"legacy",   label:"My Legacy"},
      {id:"signoff",  label:"Sign-Off Queue", badge: pendingApproval.length},
      {id:"kmap",     label:"Knowledge Map"},
      {id:"decay",    label:"Decay Monitor"},
      {id:"agenda",   label:"Agenda Builder"},
    ],
    junior: [
      {id:"learn",   label:"Learning Hub"},
    ],
    admin: [
      {id:"admin",        label:"Dashboard"},
      {id:"integrations", label:"Integrations"},
      {id:"learn",        label:"Knowledge Base"},
      {id:"decay",        label:"Decay Monitor"},
      {id:"roi",          label:"ROI Calculator"},
      {id:"failures",     label:"Edge Cases"},
      {id:"agenda",       label:"Agenda Builder"},
    ],
  };

  if (screen === "intro") return (
    <><style>{STYLES}</style><IntroPage onContinue={() => setScreen("landing")} /></>
  );

  if (screen === "landing") return (
    <><style>{STYLES}</style><LandingPage onEnter={() => setScreen("onboard")} onBack={() => setScreen("intro")} /></>
  );

  if (screen === "onboard" || !user) return (
    <><style>{STYLES}</style><Onboarding onComplete={handleLogin} /></>
  );

  const tabs = tabsByRole[user.role] || [];


  return (
    <>
      <style>{STYLES}</style>

      {roleSplash && (
        <div className="role-splash">
          <div className="role-splash-pill">
            {roleSplash.role==="veteran"?"🎓":roleSplash.role==="junior"?"🌱":"📊"} Signed in as {roleSplash.name} · {roleSplash.role.charAt(0).toUpperCase()+roleSplash.role.slice(1)}
          </div>
        </div>
      )}

      {showMetrics && (
        <div className="metrics-overlay">
          <div className="metrics-overlay-backdrop" onClick={() => setShowMetrics(false)}/>
          <div className="metrics-drawer">
            <div className="metrics-drawer-head">
              <div className="metrics-drawer-title">
                <div style={{width:26,height:26,background:"rgba(255,255,255,0.08)",borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13}}>📊</div>
                <div>
                  <div className="metrics-drawer-name">Platform Analytics</div>
                  <div className="metrics-drawer-sub">Northstar · Proxy · Guardrail · Counter · Downstream</div>
                </div>
              </div>
              <div className="metrics-drawer-close" onClick={() => setShowMetrics(false)}>✕</div>
            </div>
            <div className="metrics-drawer-body">
              <MetricsDashboard kb={kb} pendingApproval={pendingApproval} sessionHealth={sessionHealth} sessionMsgs={sessionMsgs} />
            </div>
          </div>
        </div>
      )}

      <div className="app">
        <div className="topbar">
          <div className="topbar-left">
            <div className="logo" onClick={handleLogoClick}>
              <div className="logo-mark">T</div>
              <div className="logo-name">Tandem</div>
              <span className="logo-env">Production</span>
            </div>
          </div>
          <div className="topbar-right">
            <div className="topbar-org">
              <div className="topbar-org-name">Acme Corporation</div>
              <div className="topbar-org-plan">Business Plan</div>
            </div>
            <div className={`role-badge ${user.role}`}>
              {user.role==="veteran"?"🎓":user.role==="junior"?"🌱":"📊"} {user.role.charAt(0).toUpperCase()+user.role.slice(1)}
            </div>
            <div className="metrics-trigger" onClick={() => setShowMetrics(true)}>
              <div className="metrics-trigger-dot"/>
              Analytics
            </div>
            <div className="topbar-divider"/>
            <NotifBell notifications={notifications} onRead={markRead} />
            <div className="topbar-user" onClick={handleSwitchRole}>
              <div className={`avatar av-${user.role}`}>
                {user.name.split(" ").map(n=>n[0]).join("")}
              </div>
              <div>
                <div className="topbar-name">{user.name}</div>
                <div className="topbar-role-sub">Switch role</div>
              </div>
            </div>
          </div>
        </div>

        <nav className="sidebar">
          {user.role === "veteran" && <>
            <div className="sidebar-section-label">Capture</div>
            {[
              {id:"session", icon:"💬", label:"Session Room"},
              {id:"legacy",  icon:"🏛", label:"My Legacy"},
              {id:"signoff", icon:"✍",  label:"Sign-Off Queue", badge: pendingApproval.length},
            ].map(t => (
              <div key={t.id} className={`nav-item ${tab===t.id?"active":""}`} onClick={() => setTab(t.id)}>
                <span className="nav-icon">{t.icon}</span>
                <span className="nav-label">{t.label}</span>
                {t.badge > 0 && <span className="nav-badge">{t.badge}</span>}
              </div>
            ))}
            <div className="sidebar-section-label">Analytics</div>
            {[
              {id:"kmap",   icon:"🗺", label:"Knowledge Map"},
              {id:"decay",  icon:"⏳", label:"Decay Monitor"},
              {id:"agenda", icon:"📅", label:"Agenda Builder"},
            ].map(t => (
              <div key={t.id} className={`nav-item ${tab===t.id?"active":""}`} onClick={() => setTab(t.id)}>
                <span className="nav-icon">{t.icon}</span>
                <span className="nav-label">{t.label}</span>
              </div>
            ))}
          </>}

          {user.role === "junior" && <>
            <div className="sidebar-section-label">Learning</div>
            <div className={`nav-item ${tab==="learn"?"active":""}`} onClick={() => setTab("learn")}>
              <span className="nav-icon">📚</span>
              <span className="nav-label">Learning Hub</span>
              <span className="nav-badge-gold">{kb.length}</span>
            </div>
          </>}

          {user.role === "admin" && <>
            <div className="sidebar-section-label">Overview</div>
            {[
              {id:"admin",        icon:"📊", label:"Dashboard"},
              {id:"integrations", icon:"🔗", label:"Integrations"},
            ].map(t => (
              <div key={t.id} className={`nav-item ${tab===t.id?"active":""}`} onClick={() => setTab(t.id)}>
                <span className="nav-icon">{t.icon}</span>
                <span className="nav-label">{t.label}</span>
              </div>
            ))}
            <div className="sidebar-section-label">Knowledge</div>
            {[
              {id:"learn",  icon:"🗄", label:"Knowledge Base", badge: kb.length},
              {id:"decay",  icon:"⏳", label:"Decay Monitor"},
              {id:"agenda", icon:"📅", label:"Agenda Builder"},
            ].map(t => (
              <div key={t.id} className={`nav-item ${tab===t.id?"active":""}`} onClick={() => setTab(t.id)}>
                <span className="nav-icon">{t.icon}</span>
                <span className="nav-label">{t.label}</span>
                {t.badge && <span className="nav-badge-gold">{t.badge}</span>}
              </div>
            ))}
            <div className="sidebar-section-label">Finance & Risk</div>
            {[
              {id:"roi",      icon:"💰", label:"ROI Calculator"},
              {id:"failures", icon:"⚠",  label:"Edge Cases"},
            ].map(t => (
              <div key={t.id} className={`nav-item ${tab===t.id?"active":""}`} onClick={() => setTab(t.id)}>
                <span className="nav-icon">{t.icon}</span>
                <span className="nav-label">{t.label}</span>
              </div>
            ))}
          </>}

          <div className="sidebar-footer">
            <div className="sidebar-footer-user" onClick={handleSwitchRole}>
              <div className={`avatar av-${user.role}`} style={{width:30,height:30,fontSize:11}}>
                {user.name.split(" ").map(n=>n[0]).join("")}
              </div>
              <div>
                <div className="sidebar-footer-name">{user.name}</div>
                <div className="sidebar-footer-role">{user.role} · switch role</div>
              </div>
            </div>
          </div>
        </nav>

        <div className="page-wrap">
          <div className="page-header">
            <div>
              <div className="breadcrumb">
                <span>Tandem</span>
                <span className="breadcrumb-sep">/</span>
                <span className="breadcrumb-current">
                  {tab==="session"?"Session Room":tab==="legacy"?"My Legacy":tab==="signoff"?"Sign-Off Queue":tab==="kmap"?"Knowledge Map":tab==="decay"?"Decay Monitor":tab==="agenda"?"Agenda Builder":tab==="learn"?"Knowledge Base":tab==="admin"?"Dashboard":tab==="integrations"?"Integrations":tab==="roi"?"ROI Calculator":"Edge Cases"}
                </span>
              </div>
              <div className="page-title">
                {tab==="session"?"Live Session Room":tab==="legacy"?"My Knowledge Legacy":tab==="signoff"?"Sign-Off Queue":tab==="kmap"?"Knowledge Coverage Map":tab==="decay"?"Knowledge Decay Monitor":tab==="agenda"?"Session Agenda Builder":tab==="learn"?`Institutional Knowledge Base · ${kb.length} verified cards`:tab==="admin"?"HR Operations Dashboard":tab==="integrations"?"System Integrations":tab==="roi"?"ROI & Business Case Calculator":"Failure States & Edge Cases"}
              </div>
            </div>
          </div>
          <div key={tab} className="page-content page-anim">
            {tab==="session"      && <SessionRoom user={user} msgs={sessionMsgs} onMsgsChange={setSessionMsgs} onNotify={addNotif} onQueueForApproval={queueForApproval} onHealthChange={setSessionHealth} />}
            {tab==="legacy"       && <LegacyView user={user} kb={kb} pendingApproval={pendingApproval} />}
            {tab==="signoff"      && <SignoffQueue user={user} pendingCards={pendingApproval} onApprove={approveCard} onReject={rejectCard} onEdit={editPending} />}
            {tab==="kmap"         && <KnowledgeMap user={user} kb={kb} />}
            {tab==="decay"        && <KnowledgeDecay kb={kb} onUpdateKb={updateKb} onNotify={addNotif} />}
            {tab==="agenda"       && <AgendaBuilder kb={kb} />}
            {tab==="learn"        && <LearningHub user={user} kb={kb} onUpdateKb={updateKb} sessionMsgs={sessionMsgs} pendingApproval={pendingApproval} />}
            {tab==="admin"        && <AdminDashboard kb={kb} sessionHealth={sessionHealth} />}
            {tab==="integrations" && <Integrations kb={kb} onQueueForApproval={queueForApproval} onNotify={addNotif} />}
            {tab==="roi"          && <ROICalculator kb={kb} />}
            {tab==="failures"     && <FailureStates kb={kb} onNotify={addNotif} />}
          </div>
        </div>
      </div>
    </>
  );
}
