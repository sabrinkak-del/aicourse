"use client"

import { useEffect, useState } from "react"

interface HeaderProps {
  onOpenModal: (modalId: string) => void
  currentUser: { name: string; email: string } | null
}

export function Header({ onOpenModal, currentUser }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-400 ${
        scrolled ? "bg-[rgba(5,10,27,0.85)] backdrop-blur-[20px] py-3 border-b border-[rgba(255,255,255,0.1)]" : "py-5"
      }`}
    >
      <nav className="max-w-[1200px] mx-auto px-5 flex justify-between items-center">
        <div className="flex items-center gap-3 flex-1">
          <span className="text-[2.2rem] font-extrabold text-white tracking-[1px] uppercase [text-shadow:0_0_10px_rgba(255,255,255,0.8),0_0_20px_rgba(255,255,255,0.4)]">
            Master
          </span>
          <span className="text-[2.2rem] font-extrabold text-[var(--primary)] ml-[10px] [text-shadow:0_0_20px_var(--primary),0_0_40px_var(--primary-glow)]">
            AI
          </span>
        </div>

        <ul className="hidden md:flex gap-10 flex-[2] justify-center">
          <li>
            <a
              href="#home"
              className="text-[1.2rem] font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--primary)]"
            >
              בית
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="text-[1.2rem] font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--primary)]"
            >
              אודות
            </a>
          </li>
          <li>
            <a
              href="#courses"
              className="text-[1.2rem] font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--primary)]"
            >
              קורסים
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="text-[1.2rem] font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--primary)]"
            >
              צור קשר
            </a>
          </li>
        </ul>

        <div className="flex-1 flex justify-start gap-4">
          {currentUser ? (
            <div className="font-semibold text-[var(--primary)]">ברוך הבא, {currentUser.name}!</div>
          ) : (
            <>
              <button
                onClick={() => onOpenModal("login")}
                className="px-7 py-3 rounded-full font-semibold cursor-pointer transition-all border border-[var(--primary)] text-[var(--primary)] bg-transparent hover:-translate-y-[3px]"
              >
                כניסה
              </button>
              <button
                onClick={() => onOpenModal("register")}
                className="px-7 py-3 rounded-full font-semibold cursor-pointer transition-all bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-white border-none shadow-[0_0_20px_var(--primary-glow)] hover:-translate-y-[3px] hover:shadow-[0_10px_25px_rgba(0,210,255,0.6)]"
              >
                הרשמה
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
