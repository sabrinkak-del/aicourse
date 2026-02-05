"use client"

import { useEffect, useRef } from "react"
import { courses, type Course } from "@/lib/courses"
import Image from "next/image"

interface CoursesSectionProps {
  onOpenCourse: (course: Course) => void
  currentUser: { name: string; email: string } | null
  onOpenModal: (modalId: string) => void
}

export function CoursesSection({ onOpenCourse, currentUser, onOpenModal }: CoursesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement[]>([])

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

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card)
    })

    return () => observer.disconnect()
  }, [])

  const handleLearnClick = (course: Course) => {
    if (!currentUser) {
      alert("יש להירשם או להתחבר כדי לגשת לקורסים!")
      onOpenModal("register")
    } else {
      onOpenCourse(course)
    }
  }

  return (
    <section id="courses" ref={sectionRef} className="py-24 reveal">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">הקורסים שלנו</h2>
          <p className="text-[var(--text-muted)] text-lg">בחר את המסלול המתאים לך והפוך למומחה AI</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          {courses.map((course, index) => (
            <div
              key={course.title}
              ref={(el) => {
                if (el) cardsRef.current[index] = el
              }}
              className="reveal bg-[var(--glass)] border border-[var(--glass-border)] backdrop-blur-[10px] shadow-[0_10px_30px_rgba(0,0,0,0.2)] rounded-2xl overflow-hidden transition-all duration-400 hover:-translate-y-[10px] hover:shadow-[0_15px_45px_rgba(0,140,255,0.2)]"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="relative w-full h-[200px]">
                <Image
                  src={course.img}
                  alt={course.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="p-6">
                <span className="inline-block bg-[rgba(0,210,255,0.25)] border border-[var(--primary-glow)] text-white px-3 py-1 rounded-full text-sm font-semibold mb-3">
                  {course.category}
                </span>
                <h3 className="text-xl font-bold mb-3">{course.title}</h3>
                <p className="text-[var(--text-muted)] mb-4">{course.desc}</p>
                <div className="flex justify-between items-center border-t border-[var(--glass-border)] pt-4">
                  <span className="font-bold text-[var(--primary)] text-xl">{course.price}</span>
                  <button
                    onClick={() => handleLearnClick(course)}
                    className="px-5 py-2 rounded-full font-semibold cursor-pointer transition-all bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-white border-none shadow-[0_0_20px_var(--primary-glow)] hover:-translate-y-[2px] hover:shadow-[0_10px_25px_rgba(0,210,255,0.6)]"
                  >
                    למד עכשיו
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
