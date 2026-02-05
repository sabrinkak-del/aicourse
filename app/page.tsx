"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { CoursesSection } from "@/components/courses-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { Modals } from "@/components/modals"
import { BackgroundEffects } from "@/components/background-effects"
import type { Course } from "@/lib/courses"

export default function Home() {
  const [openModal, setOpenModal] = useState<string | null>(null)
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string } | null>(null)
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)

  useEffect(() => {
    const storedUser = localStorage.getItem("current_user")
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser))
    }
  }, [])

  const handleOpenModal = (modalId: string) => {
    setOpenModal(modalId)
  }

  const handleCloseModal = () => {
    setOpenModal(null)
  }

  const handleLogin = (name: string, email: string) => {
    const user = { name, email }
    setCurrentUser(user)
    localStorage.setItem("current_user", JSON.stringify(user))
    localStorage.setItem("user_" + email, JSON.stringify({ name }))
    setOpenModal(null)
  }

  const handleOpenCourse = (course: Course) => {
    setSelectedCourse(course)
    setOpenModal("course")
  }

  return (
    <>
      <BackgroundEffects />
      <Header onOpenModal={handleOpenModal} currentUser={currentUser} />

      <main>
        <Hero />
        <About />
        <CoursesSection
          onOpenCourse={handleOpenCourse}
          currentUser={currentUser}
          onOpenModal={handleOpenModal}
        />
        <ContactSection />
      </main>

      <Footer onOpenModal={handleOpenModal} />

      <Modals
        openModal={openModal}
        onClose={handleCloseModal}
        onLogin={handleLogin}
        selectedCourse={selectedCourse}
      />
    </>
  )
}
