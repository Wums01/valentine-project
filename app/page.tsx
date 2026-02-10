"use client"

import { useMemo, useState } from "react"

function FloatingHearts() {
  // simple floating hearts (no extra libraries)
  const hearts = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100, // %
        size: 14 + Math.random() * 22, // px
        duration: 6 + Math.random() * 6, // seconds
        delay: Math.random() * 2.5, // seconds
        opacity: 0.25 + Math.random() * 0.45,
      })),
    []
  )

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        zIndex: 0,
      }}
    >
      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(30vh) scale(1); opacity: 0; }
          10% { opacity: var(--op); }
          100% { transform: translateY(-120vh) scale(1.15); opacity: 0; }
        }
      `}</style>

      {hearts.map((h) => (
        <div
          key={h.id}
          style={{
            position: "absolute",
            left: `${h.left}%`,
            bottom: "-10vh",
            fontSize: h.size,
            opacity: h.opacity,
            filter: "drop-shadow(0 10px 30px rgba(255,46,122,0.25))",
            animation: `floatUp ${h.duration}s linear ${h.delay}s infinite`,
            ["--op" as any]: h.opacity,
          }}
        >
          💗
        </div>
      ))}
    </div>
  )
}

export default function Page() {
  const [noCount, setNoCount] = useState(0)
  const [accepted, setAccepted] = useState(false)

  const noTexts = [
    "No",
    "Are you sure?",
    "Think again 😭",
    "Be serious now",
    "Last chance o",
    "Don’t do me like this 😩",
    "Okay you’re playing",
    "You wan fight? 😭",
  ]

  const noLabel = useMemo(
    () => noTexts[Math.min(noCount, noTexts.length - 1)],
    [noCount]
  )

  const yesScale = useMemo(() => Math.min(1 + noCount * 0.35, 8), [noCount])
  const noScale = useMemo(() => Math.max(1 - noCount * 0.07, 0.55), [noCount])

  const showAreYouSure = noCount > 0 && noCount < 5

  function handleNo() {
    setNoCount((c) => c + 1)
  }

  function handleYes() {
    setAccepted(true)
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: 24,
        background:
          "radial-gradient(circle at top, rgba(255, 0, 90, 0.25), transparent 55%), radial-gradient(circle at bottom, rgba(138, 43, 226, 0.20), transparent 60%), #07070b",
        color: "white",
        fontFamily:
          'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, "Helvetica Neue", Arial',
      }}
    >
      {!accepted ? (
        // ✅ QUESTION CARD SCREEN
        <div
          style={{
            width: "100%",
            maxWidth: 520,
            textAlign: "center",
            padding: 26,
            borderRadius: 22,
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.12)",
            boxShadow: "0 30px 90px rgba(0,0,0,0.55)",
            backdropFilter: "blur(10px)",
            position: "relative",
            zIndex: 2,
          }}
        >
          {/* image for question */}
          <img
            src="/valentine.jpg"
            alt="valentine"
            style={{
              width: "100%",
              maxWidth: 380,
              borderRadius: 18,
              margin: "0 auto 18px",
              display: "block",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          />

          <h1 style={{ margin: 0, fontSize: 28 }}>Will you be my Valentine?</h1>

          <p style={{ marginTop: 10, color: "rgba(255,255,255,0.75)" }}>
            Answer carefully… my village people are watching 👀
          </p>

          {showAreYouSure && (
            <p style={{ marginTop: 10, fontWeight: 900, color: "#ff4d88" }}>
              Are you sure?
            </p>
          )}

          <div
            style={{
              marginTop: 22,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 14,
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={handleYes}
              style={{
                transform: `scale(${yesScale})`,
                transition: "transform 160ms ease",
                padding: "12px 22px",
                borderRadius: 14,
                border: 0,
                background: "linear-gradient(90deg, #ff2e7a, #b300ff)",
                color: "white",
                fontSize: 18,
                fontWeight: 900,
                cursor: "pointer",
                position: "relative",
                zIndex: 10,
              }}
            >
              Yes
            </button>

            <button
              onClick={handleNo}
              style={{
                transform: `scale(${noScale})`,
                transition: "transform 160ms ease",
                padding: "12px 18px",
                borderRadius: 14,
                border: "1px solid rgba(255,255,255,0.18)",
                background: "rgba(255,255,255,0.05)",
                color: "white",
                fontSize: 16,
                fontWeight: 900,
                cursor: "pointer",
              }}
            >
              {noLabel}
            </button>
          </div>
        </div>
      ) : (
        // ✅ FULL SCREEN YES MODE (dramatic + hearts)
        <div
          style={{
            position: "fixed",
            inset: 0,
            background:
              "radial-gradient(circle at center, rgba(255,0,90,0.35), transparent 60%), #05050a",
            display: "grid",
            placeItems: "center",
            textAlign: "center",
            padding: 24,
          }}
        >
          <FloatingHearts />

          <div style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 560 }}>
            {/* YES image */}
            <div
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 22,
                padding: 22,
                boxShadow: "0 30px 90px rgba(0,0,0,0.55)",
                backdropFilter: "blur(10px)",
              }}
            >
              <img
                src="/yes.jpg"
                alt="celebration"
                style={{
                  width: "100%",
                  maxWidth: 420,
                  borderRadius: 20,
                  margin: "0 auto 18px",
                  display: "block",
                }}
              />

              <h1
                style={{
                  fontSize: 42,
                  fontWeight: 950,
                  letterSpacing: -1,
                  background: "linear-gradient(90deg, #ff2e7a, #b300ff)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  margin: "8px 0 12px",
                }}
              >
                Omooo you said YES?!
              </h1>

              <p
                style={{
                  fontSize: 18,
                  color: "rgba(255,255,255,0.88)",
                  margin: 0,
                  lineHeight: 1.6,
                }}
              >
                You just made my heart beat louder.
                <br />
                Valentine’s is officially confirmed.
                <br />
                No refunds. No exchange.
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}