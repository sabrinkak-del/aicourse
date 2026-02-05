"use client"

import { useEffect, useState } from "react"

export function Hero() {
  const [typingText, setTypingText] = useState("")

  useEffect(() => {
    const words = ["AI", "בינה מלאכותית", "העתיד", "טכנולוגיה חכמה"]
    let wordIndex = 0
    let charIndex = 0
    let isDeleting = false
    let timeout: NodeJS.Timeout

    function type() {
      const currentWord = words[wordIndex]
      let typeSpeed: number

      if (!isDeleting) {
        setTypingText(currentWord.substring(0, charIndex + 1))
        charIndex++

        if (charIndex === currentWord.length) {
          isDeleting = true
          typeSpeed = 1500
        } else {
          typeSpeed = 200
        }
      } else {
        setTypingText(currentWord.substring(0, charIndex - 1))
        charIndex--

        if (charIndex === 0) {
          isDeleting = false
          wordIndex = (wordIndex + 1) % words.length
          typeSpeed = 500
        } else {
          typeSpeed = 100
        }
      }

      timeout = setTimeout(type, typeSpeed)
    }

    type()

    return () => clearTimeout(timeout)
  }, [])

  return (
    <section id="home" className="h-screen flex items-center bg-transparent fade-in">
      <div className="max-w-[1200px] mx-auto px-5">
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            המקום שלך לשלוט ב-
            <span className="text-[var(--primary)] [text-shadow:0_0_20px_var(--primary)]">{typingText}</span>
          </h1>
          <p className="text-[var(--text-muted)] text-lg md:text-xl max-w-2xl mb-8 leading-relaxed">
            גלה את הקורסים הדיגיטליים המקיפים והמקצועיים ביותר בישראל ללימוד בינה מלאכותית. מהבסיס ועד לרמה המקצועית
            ביותר.
          </p>
          <div>
            <a
              href="#courses"
              className="inline-block px-7 py-3 rounded-full font-semibold cursor-pointer transition-all bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-white border-none shadow-[0_0_20px_var(--primary-glow)] hover:-translate-y-[3px] hover:shadow-[0_10px_25px_rgba(0,210,255,0.6)]"
            >
              התחל ללמוד עכשיו
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
