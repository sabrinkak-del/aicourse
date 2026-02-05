"use client"

import { useEffect, useRef } from "react"

export function About() {
  const sectionRef = useRef<HTMLElement>(null)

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

  return (
    <section id="about" ref={sectionRef} className="py-16 reveal">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            אודות <span className="text-[var(--primary)]">AI Master</span>
          </h2>
          <div className="text-lg md:text-xl max-w-[900px] mx-auto text-[var(--text-muted)] text-justify leading-8">
            <p className="mb-5">
              <strong className="text-white">AI Master</strong> הוא המרכז הדיגיטלי המוביל בישראל להכשרה ופיתוח בעולמות
              הבינה המלאכותית. בעידן שבו הטכנולוגיה משתנה בקצב מסחרר, החזון שלנו הוא להעניק לכל אחד מבעלי עסקים ועד
              מפתחים את הכלים המעשיים והמתקדמים ביותר כדי להוביל את המהפכה הבאה.
            </p>
            <p className="mb-5">
              אנחנו לא רק בית ספר לקורסים דיגיטליים; אנחנו קהילה של חדשנות. התכנים שלנו נבנים על ידי מומחים מהשורה
              הראשונה שחיים ונושמים את עולם ה-AI ביום-יום. אנחנו מתמקדים בלמידה פרקטית (Hands-on), המאפשרת לכם ליישם את
              הידע באופן מיידי, לייעל תהליכי עבודה ולייצר יתרון תחרותי ממשי בשוק הגלובלי.
            </p>
            <p>
              בין אם מדובר בהנדסת פרומפטים, אוטומציות חכמות, עיצוב ג{"'"}נרטיבי או פיתוח מודלים מותאמים אישית אנחנו כאן
              כדי ללוות אתכם צעד אחר צעד, מרמת הבסיס ועד לרמת המאסטרי. הצטרפו לאלפי בוגרים שכבר הטמיעו את ה-AI בחיים
              המקצועיים שלהם וגילו עולם חדש של אפשרויות.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
