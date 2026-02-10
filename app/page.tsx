"use client"

import { useMemo, useState } from "react"

export default function Page() {
  const [noCount, setNoCount] = useState(0)
  const [accepted, setAccepted] = useState(false)

  const noTexts = [
    "No",
    "Are you sure?",
    "Think again",
    "Be serious now",
    "Last chance",
    "Don’t do me like this",
    "Okay you’re playing",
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
        // QUESTION SCREEN
        // FULL SCREEN YES MODE (dramatic card)
<div
  style={{
    position: "fixed",
    inset: 0,
    overflow: "hidden",
    background:
      "radial-gradient(circle at center, rgba(255,0,90,0.35), transparent 60%), #05050a",
    display: "grid",
    placeItems: "center",
    padding: 24,
  }}
>
  {/* Floating hearts */}
  <div
    style={{
      position: "absolute",
      inset: 0,
      overflow: "hidden",
      pointerEvents: "none",
    }}
  >
    {Array.from({ length: 20 }).map((_, i) => (
      <span
        key={i}
        style={{
          position: "absolute",
          left: `${(i * 100) / 20}%`,
          bottom: "-20px",
          fontSize: `${20 + (i % 5) * 6}px`,
          animation: `floatUp ${4 + (i % 4)}s linear infinite`,
          animationDelay: `${i * 0.2}s`,
        }}
      >
        ❤️
      </span>
    ))}
  </div>

  {/* Romantic Card */}
  <div
    style={{
      position: "relative",
      zIndex: 10,
      width: "100%",
      maxWidth: 520,
      textAlign: "center",
      padding: 30,
      borderRadius: 26,
      background: "rgba(255,255,255,0.07)",
      border: "1px solid rgba(255,255,255,0.15)",
      boxShadow: "0 40px 100px rgba(255,0,120,0.35)",
      backdropFilter: "blur(12px)",
    }}
  >
    <img
      src="/yes.jpg"
      alt="celebration"
      style={{
        width: "100%",
        borderRadius: 20,
        marginBottom: 22,
      }}
    />

    <h1
      style={{
        fontSize: 36,
        fontWeight: 900,
        marginBottom: 15,
        background: "linear-gradient(90deg, #ff2e7a, #b300ff)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      Omooo you said YES?!
    </h1>

    <p
      style={{
        fontSize: 18,
        color: "rgba(255,255,255,0.85)",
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
      ) : (
        // FULL SCREEN YES MODE (dramatic)
        <div
          style={{
            position: "fixed",
            inset: 0,
            overflow: "hidden",
            background:
              "radial-gradient(circle at center, rgba(255,0,90,0.35), transparent 60%), #05050a",
            display: "grid",
            placeItems: "center",
            textAlign: "center",
            padding: 24,
          }}
        >
          {/* Floating hearts layer */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              overflow: "hidden",
              pointerEvents: "none",
            }}
          >
            {Array.from({ length: 26 }).map((_, i) => (
              <span
                key={i}
                style={{
                  position: "absolute",
                  left: `${(i * 100) / 26}%`,
                  bottom: "-20px",
                  fontSize: `${18 + (i % 6) * 6}px`,
                  opacity: 0.9,
                  animation: `floatUp ${4 + (i % 5)}s linear infinite`,
                  animationDelay: `${(i % 8) * 0.25}s`,
                  filter: "drop-shadow(0 6px 14px rgba(255,0,90,0.35))",
                }}
              >
                ❤️
              </span>
            ))}
          </div>

          <div style={{ position: "relative", zIndex: 10 }}>
            {/* YES image */}
            <img
              src="/yes.jpg"
              alt="celebration"
              style={{
                width: "100%",
                maxWidth: 380,
                borderRadius: 20,
                marginBottom: 25,
              }}
            />

            <h1
              style={{
                fontSize: 42,
                fontWeight: 800,
                letterSpacing: -1,
                background: "linear-gradient(90deg, #ff2e7a, #b300ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                marginBottom: 15,
              }}
            >
              Omooo you said YES?!
            </h1>

            <p
              style={{
                fontSize: 20,
                color: "rgba(255,255,255,0.85)",
                maxWidth: 520,
                margin: "0 auto",
                lineHeight: 1.5,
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
      )}
    </main>
  )
}