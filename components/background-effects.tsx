"use client"

import { useEffect, useRef } from "react"

export function BackgroundEffects() {
  const particlesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!particlesRef.current) return

    const container = particlesRef.current
    
    for (let i = 0; i < 50; i++) {
      const particle = document.createElement("div")
      particle.style.cssText = `
        position: absolute;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        width: ${Math.random() * 3}px;
        height: ${Math.random() * 3}px;
        background: white;
        border-radius: 50%;
        opacity: ${Math.random()};
        animation: twinkle ${Math.random() * 5 + 2}s infinite alternate;
      `
      container.appendChild(particle)
    }

    return () => {
      container.innerHTML = ""
    }
  }, [])

  return (
    <>
      {/* Particles */}
      <div
        ref={particlesRef}
        className="fixed top-0 left-0 w-full h-full z-[-1] pointer-events-none"
      />

      {/* Background Blobs */}
      <div className="fixed top-0 left-0 w-full h-full z-[-1] overflow-hidden">
        <div
          className="absolute w-[400px] h-[400px] rounded-full opacity-30"
          style={{
            top: "-100px",
            left: "-100px",
            background: "var(--secondary)",
            filter: "blur(100px)",
            animation: "float 20s infinite alternate",
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full opacity-30"
          style={{
            bottom: "-100px",
            right: "-100px",
            background: "var(--accent)",
            filter: "blur(100px)",
            animation: "float 20s infinite alternate",
            animationDelay: "-5s",
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full opacity-30"
          style={{
            top: "40%",
            left: "60%",
            background: "#6366f1",
            filter: "blur(100px)",
            animation: "float 20s infinite alternate",
            animationDelay: "-10s",
          }}
        />
      </div>
    </>
  )
}
