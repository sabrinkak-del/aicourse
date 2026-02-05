"use client"

import { useEffect, useRef, useState } from "react"

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active")
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (result.success) {
        alert("תודה! ההודעה נשלחה בהצלחה.")
        setFormData({ name: "", email: "", message: "" })
      } else {
        alert("שגיאה בשליחת ההודעה. נסה שוב מאוחר יותר.")
      }
    } catch {
      alert("שגיאה בחיבור לשרת.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" ref={sectionRef} className="py-24 reveal">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            צרו <span className="text-[var(--primary)]">קשר</span>
          </h2>
          <p className="text-[var(--text-muted)] text-lg">נשמח לשמוע מכם! שלחו לנו הודעה ונחזור אליכם בהקדם.</p>
        </div>

        <div className="max-w-[600px] mx-auto p-10 glass rounded-[20px]">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="text-white">שם מלא</label>
              <input
                type="text"
                placeholder="הכנס את שמך"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="text-white">{"דוא\"ל"}</label>
              <input
                type="email"
                placeholder="example@gmail.com"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="text-white">הודעה</label>
              <textarea
                rows={5}
                placeholder="כתוב לנו..."
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-7 py-3 rounded-full font-semibold cursor-pointer transition-all bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-white border-none shadow-[0_0_20px_var(--primary-glow)] hover:-translate-y-[3px] hover:shadow-[0_10px_25px_rgba(0,210,255,0.6)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "שולח..." : "שלח הודעה"}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
