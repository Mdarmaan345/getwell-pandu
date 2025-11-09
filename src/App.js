import React, { useEffect, useRef, useState } from "react";

/**
 * Single-file React app for "Get well soon, Pandu"
 * - Self-contained styles (injected)
 * - Internal confetti canvas (no external packages)
 * - Mobile-first, virtual hug button + animation
 *
 * Replace src/App.jsx with this and run the app.
 */

export default function App() {
  const [step, setStep] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showHug, setShowHug] = useState(false);

  useEffect(() => {
    // auto-advance the steps for the interactive flow
    if (step < 3) {
      const t = setTimeout(() => setStep((s) => s + 1), 1200 + step * 900);
      return () => clearTimeout(t);
    }
    if (step === 3) {
      // small delay then show confetti
      setTimeout(() => setShowConfetti(true), 600);
    }
  }, [step]);

  useEffect(() => {
    injectStyles();
  }, []);

  const handleReplay = () => {
    setShowConfetti(false);
    setShowHug(false);
    setStep(0);
    // allow auto-advance to run again
  };

  const handleSendLove = () => {
    setStep(3);
    setShowConfetti(true);
  };

  const handleHug = () => {
    setShowHug(true);
    setTimeout(() => setShowHug(false), 1800);
  };

  return (
    <div className="gw-wrapper">
      <div className="card">
        <div className="top-ornament">
          <div className="flower" />
        </div>

        <div className="content">
          <h1 className="title">Get Well Soon, Pandu 🌷</h1>

          <div className="chat" role="list">
            <Bubble visible={step >= 1} side="left" emoji="👋">
              Hey Pandu
            </Bubble>

            <Bubble visible={step >= 2} side="right" emoji="😔">
              I heard you're not feeling well
            </Bubble>

            <Bubble visible={step >= 3} side="left" emoji="💖" highlight>
              Get well soon, Pandu
            </Bubble>
          </div>

          <div className="actions">
            <button className="btn-soft" onClick={handleReplay}>
              Replay
            </button>
            <button
              className="btn-strong"
              onClick={() => {
                handleSendLove();
              }}
            >
              Send love
            </button>
          </div>

          <div className="dots" aria-hidden>
            {[1, 2, 3].map((n) => (
              <div key={n} className={`dot ${step >= n ? "active" : ""}`} />
            ))}
          </div>
        </div>

        <FloatingHearts active={showConfetti} />
        {showConfetti && <ConfettiCanvas />}
      </div>

      <footer className="small-note">A tiny wish made with lots of love 💕</footer>

      {step === 3 && (
        <div className="hug-area">
          <button className="hug-button" onClick={handleHug}>
            Send a Virtual Hug 💞
          </button>
        </div>
      )}

      {showHug && <div className="hug-animation" aria-hidden>🤗💖</div>}
    </div>
  );
}

/* --- small components --- */

function Bubble({ children, side = "left", emoji = "", visible, highlight }) {
  return (
    <div className={`bubble-row ${side} ${visible ? "in" : "out"}`} aria-hidden={!visible}>
      <div className={`bubble ${highlight ? "highlight" : ""}`}>
        <span className="emoji">{emoji}</span>
        <div className="msg">{children}</div>
      </div>
    </div>
  );
}

function FloatingHearts({ active }) {
  return (
    <div className={`hearts ${active ? "play" : ""}`} aria-hidden>
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className={`heart h${i + 1}`} />
      ))}
    </div>
  );
}

/* Confetti implemented with canvas (no external lib) */
function ConfettiCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const colors = ["#FFD6E0", "#FFE9B3", "#CDE7FF", "#FAD6FF", "#E2F7EA"];
    const pieces = 140;
    const confetti = [];

    for (let i = 0; i < pieces; i++) {
      confetti.push({
        x: Math.random() * w,
        y: Math.random() * h - h,
        r: Math.random() * 6 + 4,
        d: Math.random() * 60 + 20,
        color: colors[Math.floor(Math.random() * colors.length)],
        tilt: Math.random() * 10 - 10,
        tiltInc: Math.random() * 0.07 + 0.04,
      });
    }

    let raf;
    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < confetti.length; i++) {
        const p = confetti[i];
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x + p.tilt, p.y, p.r, p.r * 0.6);
        p.tilt += p.tiltInc;
        p.y += Math.sin(p.d) + 1 + p.r / 2;
        p.x += Math.sin(p.d / 2);
        if (p.y > h) {
          p.y = -10;
          p.x = Math.random() * w;
        }
      }
      raf = requestAnimationFrame(draw);
    }
    draw();

    function onResize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} className="confetti-canvas" />;
}

/* --- styles injected at runtime so you don't need App.css --- */
function injectStyles() {
  if (document.getElementById("gw-styles")) return;
  const style = document.createElement("style");
  style.id = "gw-styles";
  style.innerHTML = `
:root{
  --bg1: #FFF7FB;
  --bg2: #F7FDFF;
  --accent: #FF87C1;
  --muted: #7C7C89;
}
*{box-sizing:border-box}
body,html,#root{height:100%}
.gw-wrapper{
  min-height:100vh;
  display:flex;
  align-items:center;
  justify-content:center;
  flex-direction:column;
  background: radial-gradient(1200px 600px at 10% 10%, #FFF0F6 0%, transparent 10%),
              radial-gradient(1000px 500px at 90% 90%, #F0FDFF 0%, transparent 10%),
              linear-gradient(135deg, var(--bg1), var(--bg2));
  font-family: 'Poppins', system-ui, -apple-system, 'Segoe UI', Roboto, Arial;
  padding: 28px;
  overflow:hidden;
}
.card{
  width:92%;
  max-width:640px;
  border-radius:22px;
  background:linear-gradient(180deg, rgba(255,255,255,0.95), rgba(255,255,255,0.8));
  box-shadow:0 14px 40px rgba(30,30,60,0.12);
  position:relative;
  padding:28px;
  backdrop-filter: blur(8px);
}
.top-ornament{position:absolute;top:-24px;left:20px}
.flower{width:56px;height:56px;border-radius:14px;background:linear-gradient(135deg,#FFD6E0,#FFDDE6);box-shadow:0 6px 18px rgba(255,130,170,0.18);position:relative}
.flower::after{content:'';position:absolute;inset:8px;border-radius:10px;background:linear-gradient(180deg,#FFF,#FFEFF4)}
.content{text-align:center;max-width:520px;margin:0 auto}
.title{font-size:2rem;margin:6px 0 18px 0;color:#3b3b4a}
.chat{display:flex;flex-direction:column;gap:14px;min-height:170px;align-items:flex-start}
.bubble-row{display:flex;align-items:flex-end;opacity:0;transform:translateY(8px) scale(0.98);transition:all 520ms cubic-bezier(.2,.9,.28,1)}
.bubble-row.in{opacity:1;transform:translateY(0) scale(1)}
.bubble-row.left{justify-content:flex-start}
.bubble-row.right{justify-content:flex-end}
.bubble{background:linear-gradient(180deg, rgba(255,255,255,0.95), rgba(255,255,255,0.75));padding:14px 18px;border-radius:18px;box-shadow:0 8px 18px rgba(40,40,60,0.06);display:flex;align-items:center;gap:12px;max-width:80%}
.emoji{font-size:22px}
.msg{font-size:1rem;color:#3a3a46}
.bubble.highlight{background:linear-gradient(90deg,#FFF0F6,#FFF6F0);border:1px solid rgba(255,135,193,0.12);box-shadow:0 18px 36px rgba(255,120,160,0.06)}
.actions{display:flex;gap:14px;justify-content:center;margin-top:18px}
.btn-soft{background:transparent;border:1px solid rgba(60,60,80,0.08);padding:10px 20px;border-radius:16px;font-weight:600;cursor:pointer}
.btn-strong{background:linear-gradient(90deg,var(--accent),#FFB3D9);padding:10px 20px;border-radius:16px;border:none;color:white;font-weight:700;cursor:pointer;box-shadow:0 10px 30px rgba(255,130,170,0.12)}
.dots{display:flex;gap:8px;justify-content:center;margin-top:14px}
.dot{width:10px;height:10px;border-radius:50%;background:rgba(120,120,140,0.12);transition:all .35s}
.dot.active{transform:scale(1.45);background:linear-gradient(90deg,#FFB3D9,#FF87C1)}
.hearts{pointer-events:none;position:absolute;inset:0;overflow:hidden}
.heart{position:absolute;width:20px;height:20px;background:transparent;transform:translateY(0);opacity:0}
.heart::before,.heart::after{content:'';position:absolute;width:14px;height:20px;border-radius:12px;background:linear-gradient(180deg,#FFD6E0,#FFB3D9)}
.heart::before{left:7px;transform:rotate(-45deg)}
.heart::after{left:-7px;transform:rotate(45deg)}
${[...Array(12)].map((_,i)=>`.h${i+1}{left:${5 + i*7}% ; bottom:-30px;animation:floatUp ${6 + (i%5)}s ${i*0.14}s linear infinite;opacity:0.95;transform-origin:center;}`).join("\n")}
@keyframes floatUp{0%{transform:translateY(0) scale(0.95);opacity:0}6%{opacity:1}40%{transform:translateY(-240px) rotate(10deg) scale(1.05)}100%{transform:translateY(-640px) rotate(-20deg) scale(0.9);opacity:0}}
.hearts.play .heart{opacity:1}
.confetti-canvas{position:fixed;pointer-events:none;top:0;left:0;width:100%;height:100%;z-index:1000}
.small-note{margin-top:18px;color:var(--muted);font-size:14px;text-align:center}
.hug-area{margin-top:18px}
.hug-button{background:#f9a1b0;border:none;padding:12px 22px;border-radius:40px;color:white;font-size:1rem;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,0.08);transition:transform .25s}
.hug-button:hover{transform:scale(1.04)}
.hug-animation{position:fixed;bottom:18%;left:50%;transform:translateX(-50%);font-size:2.6rem;animation:pop 1.2s ease-in-out}
@keyframes pop{0%,100%{transform:translateX(-50%) scale(1)}50%{transform:translateX(-50%) scale(1.2)}}
@media (max-width:540px){
  .title{font-size:1.6rem}
  .card{padding:20px;border-radius:20px}
  .bubble{padding:12px 14px;border-radius:20px;max-width:86%}
  .flower{width:48px;height:48px}
  .hug-button{padding:10px 18px}
}
  `;
  document.head.appendChild(style);
}
