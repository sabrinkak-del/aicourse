"use client"

import { useState } from "react"
import type { Course } from "@/lib/courses"

interface ModalsProps {
  openModal: string | null
  onClose: () => void
  onLogin: (name: string, email: string) => void
  selectedCourse: Course | null
}

export function Modals({ openModal, onClose, onLogin, selectedCourse }: ModalsProps) {
  const [loginEmail, setLoginEmail] = useState("")
  const [registerName, setRegisterName] = useState("")
  const [registerEmail, setRegisterEmail] = useState("")
  const [currentLessonIndex, setCurrentLessonIndex] = useState<number | null>(null)

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const storedUser = localStorage.getItem("user_" + loginEmail)
    const name = storedUser ? JSON.parse(storedUser).name : loginEmail.split("@")[0]
    onLogin(name, loginEmail)
  }

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onLogin(registerName, registerEmail)
  }

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
      setCurrentLessonIndex(null)
    }
  }

  const showCourseOverview = () => {
    setCurrentLessonIndex(null)
  }

  const viewLesson = (index: number) => {
    setCurrentLessonIndex(index)
  }

  const renderCourseContent = () => {
    if (!selectedCourse) return null

    const course = selectedCourse

    if (currentLessonIndex !== null) {
      const lesson = course.fullContent.lessons[currentLessonIndex] || {
        title: course.fullContent.syllabus[currentLessonIndex],
        content: `
          <h4>ברוכים הבאים לשיעור ${currentLessonIndex + 1}</h4>
          <p>שיעור זה עוסק ב: <strong>${course.fullContent.syllabus[currentLessonIndex]}</strong>.</p>
          <div style="background: rgba(255,255,255,0.05); padding: 30px; border-radius: 15px; margin: 30px 0; border: 1px dashed var(--primary);">
            <p style="font-size: 1.1rem; color: var(--text-muted);">כאן תמצאו את התכנים המקצועיים, סרטוני הדרכה, קבצי עבודה ומשימות לתרגול.</p>
            <p>אנחנו עובדים על סרטון ההדרכה הרלוונטי לשיעור זה. בינתיים, מומלץ לעבור על המצגת והחומרים הכתובים.</p>
          </div>
          <h5>משימת השיעור:</h5>
          <p>כתבו סיכום קצר של הנלמד ושלחו בפורום הקורס.</p>
        `,
      }

      return (
        <div>
          <button
            onClick={showCourseOverview}
            className="mb-5 px-5 py-2 rounded-full font-semibold cursor-pointer border border-[var(--primary)] text-[var(--primary)] bg-transparent hover:bg-[var(--primary)] hover:text-black transition-all"
          >
            חזרה לסילבוס
          </button>
          <span className="inline-block px-4 py-1.5 bg-[var(--primary-glow)] text-[var(--primary)] rounded-full text-sm font-bold mb-4">
            שיעור {currentLessonIndex + 1} מתוך {course.fullContent.syllabus.length}
          </span>
          <h2 className="text-3xl font-bold text-[var(--primary)] mb-5">{lesson.title}</h2>

          <div
            className="lesson-body glass p-8 rounded-[20px]"
            dangerouslySetInnerHTML={{ __html: lesson.content }}
          />

          <div className="flex justify-between mt-10">
            {currentLessonIndex > 0 ? (
              <button
                onClick={() => viewLesson(currentLessonIndex - 1)}
                className="px-6 py-3 rounded-full font-semibold cursor-pointer bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-white border-none shadow-[0_0_20px_var(--primary-glow)]"
              >
                שיעור קודם
              </button>
            ) : (
              <div></div>
            )}
            {currentLessonIndex < course.fullContent.syllabus.length - 1 ? (
              <button
                onClick={() => viewLesson(currentLessonIndex + 1)}
                className="px-6 py-3 rounded-full font-semibold cursor-pointer bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-white border-none shadow-[0_0_20px_var(--primary-glow)]"
              >
                שיעור הבא
              </button>
            ) : (
              <button
                onClick={() => alert("כל הכבוד! סיימת את הקורס.")}
                className="px-6 py-3 rounded-full font-semibold cursor-pointer bg-[#10b981] text-white border-none"
              >
                סיים קורס
              </button>
            )}
          </div>
        </div>
      )
    }

    return (
      <div id="course-details-content">
        <img
          src={course.img}
          alt={course.title}
          className="w-full h-[350px] object-cover rounded-[20px] mb-6 shadow-[0_15px_45px_rgba(0,0,0,0.6)]"
        />
        <span className="inline-block px-4 py-1.5 bg-[var(--primary-glow)] text-[var(--primary)] rounded-full text-sm font-bold mb-4">
          {course.category} | {course.fullContent.level}
        </span>
        <h2>{course.title}</h2>
        <div className="text-lg text-[var(--text-muted)] mb-8 bg-[rgba(255,255,255,0.05)] p-5 rounded-xl">
          {course.fullContent.description}
        </div>

        <h3>{"סילבוס הקורס (לחץ על שיעור כדי להתחיל)"}</h3>
        <div className="mt-5 grid gap-4">
          {course.fullContent.syllabus.map((item, i) => (
            <div
              key={i}
              onClick={() => viewLesson(i)}
              className="p-5 bg-[rgba(255,255,255,0.03)] border border-[var(--glass-border)] rounded-xl transition-all flex items-center gap-4 cursor-pointer hover:bg-[rgba(0,210,255,0.15)] hover:-translate-x-[10px] hover:border-[var(--primary)]"
            >
              <div className="bg-[var(--primary)] text-black w-9 h-9 flex items-center justify-center rounded-full font-extrabold shrink-0">
                {i + 1}
              </div>
              <div>{item}</div>
            </div>
          ))}
        </div>

        <div className="mt-10 p-5 bg-[var(--primary-glow)] rounded-2xl text-center">
          <h4 className="mb-3 text-xl font-bold">משך הקורס: {course.fullContent.duration}</h4>
          <button
            onClick={() => viewLesson(0)}
            className="px-7 py-3 rounded-full font-semibold cursor-pointer bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-white border-none shadow-[0_0_20px_var(--primary-glow)]"
          >
            התחל שיעור ראשון
          </button>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Login Modal */}
      <div
        className={`modal ${openModal === "login" ? "open" : ""}`}
        onClick={handleBackdropClick}
      >
        <div className="modal-content glass">
          <span
            className="absolute top-5 left-5 text-2xl cursor-pointer text-white hover:text-[var(--primary)]"
            onClick={onClose}
          >
            &times;
          </span>
          <h2 className="mb-6 text-center text-2xl font-bold">כניסה לחשבון</h2>
          <form onSubmit={handleLoginSubmit}>
            <div className="form-group">
              <label className="text-white">{"דוא\"ל"}</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="text-white">סיסמה</label>
              <input type="password" required />
            </div>
            <button
              type="submit"
              className="w-full px-7 py-3 rounded-full font-semibold cursor-pointer bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-white border-none shadow-[0_0_20px_var(--primary-glow)]"
            >
              התחבר
            </button>
          </form>
        </div>
      </div>

      {/* Register Modal */}
      <div
        className={`modal ${openModal === "register" ? "open" : ""}`}
        onClick={handleBackdropClick}
      >
        <div className="modal-content glass">
          <span
            className="absolute top-5 left-5 text-2xl cursor-pointer text-white hover:text-[var(--primary)]"
            onClick={onClose}
          >
            &times;
          </span>
          <h2 className="mb-6 text-center text-2xl font-bold">הרשמה למערכת</h2>
          <form onSubmit={handleRegisterSubmit}>
            <div className="form-group">
              <label className="text-white">שם מלא</label>
              <input
                type="text"
                required
                value={registerName}
                onChange={(e) => setRegisterName(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="text-white">{"דוא\"ל"}</label>
              <input
                type="email"
                required
                value={registerEmail}
                onChange={(e) => setRegisterEmail(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="text-white">סיסמה</label>
              <input type="password" required />
            </div>
            <button
              type="submit"
              className="w-full px-7 py-3 rounded-full font-semibold cursor-pointer bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-white border-none shadow-[0_0_20px_var(--primary-glow)]"
            >
              הירשם עכשיו
            </button>
          </form>
        </div>
      </div>

      {/* Course Viewer Modal */}
      <div
        className={`modal ${openModal === "course" ? "open" : ""}`}
        onClick={handleBackdropClick}
      >
        <div className="modal-content glass !max-w-[900px] max-h-[85vh] overflow-y-auto">
          <span
            className="absolute top-5 left-5 text-2xl cursor-pointer text-white hover:text-[var(--primary)] z-10"
            onClick={() => {
              onClose()
              setCurrentLessonIndex(null)
            }}
          >
            &times;
          </span>
          {renderCourseContent()}
        </div>
      </div>

      {/* Terms Modal */}
      <div
        className={`modal ${openModal === "terms" ? "open" : ""}`}
        onClick={handleBackdropClick}
      >
        <div className="modal-content glass !max-w-[800px] max-h-[80vh] overflow-y-auto">
          <span
            className="absolute top-5 left-5 text-2xl cursor-pointer text-white hover:text-[var(--primary)]"
            onClick={onClose}
          >
            &times;
          </span>
          <div className="p-5">
            <h2 className="text-[var(--primary)] mb-5 text-2xl font-bold">תקנון האתר</h2>
            <div className="text-[var(--text-muted)] leading-relaxed">
              <p>ברוכים הבאים ל-AI Master. השימוש באתר ובשירותיו כפוף לתנאים המפורטים להלן...</p>
              <h3 className="text-white my-5 text-xl font-semibold">1. הרשמה וחשבונות</h3>
              <p>המשתמש מתחייב לספק פרטים נכונים ומדויקים בעת ההרשמה...</p>
              <h3 className="text-white my-5 text-xl font-semibold">2. קניין רוחני</h3>
              <p>כל התכנים באתר, כולל קורסים, סרטונים וטקסטים, הם רכושה הבלעדי של AI Master...</p>
            </div>
          </div>
        </div>
      </div>

      {/* Privacy Modal */}
      <div
        className={`modal ${openModal === "privacy" ? "open" : ""}`}
        onClick={handleBackdropClick}
      >
        <div className="modal-content glass !max-w-[800px] max-h-[80vh] overflow-y-auto">
          <span
            className="absolute top-5 left-5 text-2xl cursor-pointer text-white hover:text-[var(--primary)]"
            onClick={onClose}
          >
            &times;
          </span>
          <div className="p-5">
            <h2 className="text-[var(--primary)] mb-5 text-2xl font-bold">מדיניות פרטיות</h2>
            <div className="text-[var(--text-muted)] leading-relaxed">
              <p>אנחנו ב-AI Master מחויבים לשמור על פרטיותך. מסמך זה מפרט איזה מידע אנחנו אוספים וכיצד...</p>
              <h3 className="text-white my-5 text-xl font-semibold">איסוף מידע</h3>
              <p>אנו אוספים מידע אישי בעת הרשמה (שם, אימייל) ומידע טכני על השימוש באתר...</p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Modal */}
      <div
        className={`modal ${openModal === "faq" ? "open" : ""}`}
        onClick={handleBackdropClick}
      >
        <div className="modal-content glass !max-w-[800px] max-h-[80vh] overflow-y-auto">
          <span
            className="absolute top-5 left-5 text-2xl cursor-pointer text-white hover:text-[var(--primary)]"
            onClick={onClose}
          >
            &times;
          </span>
          <div className="p-5">
            <h2 className="text-[var(--primary)] mb-5 text-2xl font-bold">שאלות נפוצות</h2>
            <div className="text-[var(--text-muted)] leading-relaxed">
              <div className="mb-5">
                <h4 className="text-white font-semibold">האם הקורסים מיועדים למתחילים?</h4>
                <p>כן, יש לנו מגוון קורסים המיועדים במיוחד לאנשים ללא רקע קודם.</p>
              </div>
              <div className="mb-5">
                <h4 className="text-white font-semibold">איך מקבלים גישה לתכנים?</h4>
                <p>לאחר הרשמה וכניסה למערכת, כל הקורסים יהיו זמינים ללמידה בלחיצת כפתור.</p>
              </div>
              <div className="mb-5">
                <h4 className="text-white font-semibold">האם מקבלים תעודה בסיום הקורס?</h4>
                <p>כן, לאחר השלמת כל המודולים והמשימות, תישלח אליכם תעודת גמר דיגיטלית מטעם AI Master.</p>
              </div>
              <div className="mb-5">
                <h4 className="text-white font-semibold">כמה זמן נמשכת הגישה לקורס?</h4>
                <p>הגישה לקורסים היא ללא הגבלת זמן. תוכלו לחזור וללמוד בכל רגע שתרצו.</p>
              </div>
              <div className="mb-5">
                <h4 className="text-white font-semibold">האם יש תמיכה וליווי במהלך הלימודים?</h4>
                <p>בוודאי! יש לנו פורום תמיכה פעיל וקבוצת וואטסאפ לסטודנטים שבה ניתן לשאול שאלות ולקבל עזרה מהמדריכים.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
