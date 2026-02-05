export interface Lesson {
  title: string
  content: string
}

export interface CourseFullContent {
  description: string
  syllabus: string[]
  duration: string
  level: string
  lessons: Lesson[]
}

export interface Course {
  title: string
  desc: string
  price: string
  category: string
  img: string
  fullContent: CourseFullContent
}

export const courses: Course[] = [
  {
    title: "Mastering ChatGPT",
    desc: "למד להנדס פרומפטים כמו מקצוען ולייעל את העבודה היומית שלך.",
    price: "₪299",
    category: "מתחילים",
    img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    fullContent: {
      description:
        "קורס מקיף זה ייקח אתכם מאפס למקצוענות בשימוש ב-ChatGPT. תלמדו טכניקות הנדסת פרומפטים מתקדמות, יצירת תוכן, ניתוח נתונים ואוטומציה של משימות יומיומיות.",
      syllabus: [
        "מבוא לעולם ה-Generative AI",
        "הנדסת פרומפטים: הטכניקות הסודיות",
        "שימוש ב-ChatGPT לכתיבת קוד ופתרון בעיות",
        "יצירת אסטרטגיות שיווק ותוכן",
        "אינטגרציה עם כלי פרודוקטיביות",
      ],
      duration: "15 שעות",
      level: "מתחילים עד מתקדמים",
      lessons: [
        {
          title: "מבוא לעולם ה-Generative AI",
          content: `
            <h4>ברוכים הבאים לעתיד</h4>
            <p>בינה מלאכותית ג'נרטיבית היא המהפכה הגדולה ביותר מאז המצאת האינטרנט. בשיעור זה נבין איך המודלים האלו עובדים מתחת למכסה המנוע.</p>
            <div style="background: rgba(0,210,255,0.1); padding: 20px; border-radius: 10px; margin: 20px 0;">
              <strong>נקודות מפתח:</strong>
              <ul>
                <li>מה זה LLM (Large Language Model)?</li>
                <li>ההיסטוריה המהירה של OpenAI.</li>
                <li>ההבדל בין בינה מלאכותית רגילה לג'נרטיבית.</li>
              </ul>
            </div>
            <p>ChatGPT מבוסס על ארכיטקטורת Transformer, המאפשרת לו להבין הקשרים ארוכים בטקסט בצורה חסרת תקדים.</p>
          `,
        },
        {
          title: "הנדסת פרומפטים: הטכניקות הסודיות",
          content: `
            <h4>אמנות הדיאלוג עם המכונה</h4>
            <p>הסוד לשימוש מוצלח ב-AI הוא לא מה אתה שואל, אלא איך אתה שואל. נלמד את נוסחת ה-RISE.</p>
            <ul style="margin: 20px 0;">
              <li><strong>R - Role:</strong> הגדרת תפקיד ל-AI.</li>
              <li><strong>I - Input:</strong> מתן מידע רקע מדויק.</li>
              <li><strong>S - Steps:</strong> פירוט שלבי העבודה.</li>
              <li><strong>E - Expectation:</strong> הגדרת מבנה הפלט הרצוי.</li>
            </ul>
            <p>תרגול: נסה לכתוב פרומפט שיוצר תוכנית עבודה שבועית למנהל פרויקטים.</p>
          `,
        },
      ],
    },
  },
  {
    title: "Midjourney Design",
    desc: "יצירת אמנות ויזואלית מדהימה בעזרת הבינה המלאכותית המובילה בעולם.",
    price: "₪349",
    category: "עיצוב",
    img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
    fullContent: {
      description:
        "גלו את כוחה של היצירתיות הדיגיטלית. קורס זה מלמד אתכם לשלוט ב-Midjourney ליצירת לוגואים, איורים, עיצוב פנים ואמנות קונספטואלית ברמה הגבוהה ביותר.",
      syllabus: [
        "הגדרת Midjourney ושימוש ב-Discord",
        "מבנה הפרומפט הוויזואלי",
        "שימוש בפרמטרים מתקדמים (--v 6, --ar, etc)",
        "שילוב תמונות קיימות (Image-to-Image)",
        "הפיכת יצירות לנכסים מסחריים",
      ],
      duration: "12 שעות",
      level: "כל הרמות",
      lessons: [
        {
          title: "הגדרת Midjourney ושימוש ב-Discord",
          content: `
            <h4>צעדים ראשונים בעולם הוויזואלי</h4>
            <p>כדי להתחיל ליצור, עלינו לחבר את החשבון שלנו לשרת הדיסקורד של Midjourney.</p>
            <div style="border-right: 4px solid var(--primary); padding-right: 15px; margin: 20px 0;">
              1. פתיחת חשבון Discord.<br>
              2. הרשמה ל-Midjourney.com.<br>
              3. שימוש בפקודת /imagine.
            </div>
            <p>בשיעור זה נראה איך לנווט בתוך ה-Newbie Channels ואיך ליצור שרת פרטי משלכם עם הבוט.</p>
          `,
        },
      ],
    },
  },
  {
    title: "AI Automation Workflow",
    desc: "בנה אוטומציות חכמות המשלבות AI בתוך העסק שלך.",
    price: "₪599",
    category: "אוטומציה",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
    fullContent: {
      description:
        "הפכו את העסק שלכם למכונה משומנת היטב. תלמדו לחבר בין Make.com, Zapier וכללי ה-AI כדי לחסוך מאות שעות עבודה בחודש.",
      syllabus: [
        "מבוא לאוטומציה ללא קוד (No-code)",
        "בניית תהליכי עבודה המבוססים על GPT-4",
        "אוטומציה של שירות לקוחות ומכירות",
        "ניהול מאגרי מידע חכמים עם Airtable",
        "פרויקט גמר: בניית מערכת אוטונומית מקצה לקצה",
      ],
      duration: "20 שעות",
      level: "בינוני",
      lessons: [],
    },
  },
  {
    title: "Developer AI Tools",
    desc: "שימוש ב-GitHub Copilot וכלים נוספים לכתיבת קוד מהירה וחכמה.",
    price: "₪449",
    category: "פיתוח",
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
    fullContent: {
      description:
        "הכפילו את מהירות כתיבת הקוד שלכם. נלמד להשתמש ב-Copilot, Cursor ו-ChatGPT בצורה שתהפוך אתכם למפתחים יעילים ומהירים פי 10.",
      syllabus: [
        "הגדרת סביבת עבודה מבוססת AI",
        "כתיבת Unit Tests בעזרת AI",
        "Refactoring וניקוי קוד בעזרת מודלים",
        "פתרון באגים מורכבים במינימום זמן",
        "אבטחת מידע ושימוש אחראי בכלי AI",
      ],
      duration: "10 שעות",
      level: "למפתחים",
      lessons: [],
    },
  },
  {
    title: "AI Video Creation",
    desc: "יצירה ועריכת סרטונים מלאים בעזרת כלי AI מתקדמים.",
    price: "₪499",
    category: "וידאו",
    img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800",
    fullContent: {
      description:
        "מהפכת הווידאו כאן. תלמדו ליצור סרטונים ריאליסטיים, אווטארים מדברים ואפקטים ויזואליים בעזרת Runway, HeyGen ו-Pika.",
      syllabus: [
        "כתיבת תסריט לסרטון בעזרת AI",
        "יצירת סרטונים מטקסט (Text-to-Video)",
        "דיבוב וסנכרון שפתיים (Lip-sync)",
        "עריכת וידאו חכמה ב-CapCut ו-Adobe Premiere",
        "שיווק סרטונים ברשתות החברתיות",
      ],
      duration: "14 שעות",
      level: "כל הרמות",
      lessons: [],
    },
  },
  {
    title: "Python for AI",
    desc: "יסודות התכנות ב-Python במיוחד עבור עולם ה-Machine Learning.",
    price: "₪399",
    category: "פיתוח",
    img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800",
    fullContent: {
      description:
        "הבסיס לכל מהנדס AI. קורס זה יעניק לכם את הכלים התכנותיים הנדרשים כדי להבין, לבנות ולהריץ מודלים של בינה מלאכותית.",
      syllabus: [
        "יסודות Python ומשתנים",
        "עבודה עם ספריות NumPy ו-Pandas",
        "ויזואליזציה של נתונים עם Matplotlib",
        "מבוא לספריות Scikit-Learn",
        "בניית מודל חיזוי ראשון",
      ],
      duration: "25 שעות",
      level: "מתחילים",
      lessons: [],
    },
  },
  {
    title: "Marketing with AI",
    desc: "שיווק דיגיטלי חכם מבוסס נתונים וכלים יוצרי תוכן.",
    price: "₪289",
    category: "שיווק",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    fullContent: {
      description:
        "שדרגו את הקמפיינים שלכם. נלמד להשתמש ב-AI ליצירת מודעות, ניתוח קהלים ואופטימיזציה של תקציבי פרסום.",
      syllabus: [
        "מחקר שוק בעזרת כלי AI",
        "יצירת קריאייטיב ומודעות בקנה מידה רחב",
        "ניהול קהילות ורשתות חברתיות עם AI",
        "שימוש ב-AI ל-SEO חכם",
        "מדידה ושיפור ביצועים (ROAS)",
      ],
      duration: "12 שעות",
      level: "למשווקים",
      lessons: [],
    },
  },
  {
    title: "Ethics of AI",
    desc: "הבנת ההשפעות החברתיות והאתיקה מאחורי המהפכה.",
    price: "₪199",
    category: "תיאוריה",
    img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800",
    fullContent: {
      description:
        "הצד הלא טכנולוגי של המהפכה. קורס מרתק על ההשפעה של AI על עולם העבודה, פרטיות, הטיות אלגוריתמיות והעתיד האנושי.",
      syllabus: [
        "היסטוריה קצרה של האתיקה ב-AI",
        "מודלים של הטיות ואיך לזהות אותן",
        "זכויות יוצרים בעידן ה-AI",
        "השפעת ה-AI על שוק התעסוקה",
        "דיון: האם AI יכול להיות מודע?",
      ],
      duration: "8 שעות",
      level: "כל הרמות",
      lessons: [],
    },
  },
  {
    title: "LLM Fine-tuning",
    desc: "אימון מודלים קיימים על הנתונים האישיים שלך.",
    price: "₪899",
    category: "מתקדם",
    img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    fullContent: {
      description:
        "קחו את המודלים לקצה. נלמד איך לקחת מודלים כמו Llama או GPT-4 ולהתאים אותם ספציפית לצרכים העסקיים או המחקריים שלכם.",
      syllabus: [
        "מבוא ל-Fine-tuning ו-Transfer Learning",
        "הכנת דאטה-סטים לאימון מודלים",
        "שימוש ב-PyTorch ו-HuggingFace",
        "טכניקות אימון יעילות (LoRA, QLoRA)",
        "פריסת מודלים מותאמים אישית בענן",
      ],
      duration: "30 שעות",
      level: "מתקדם מאוד",
      lessons: [],
    },
  },
  {
    title: "Custom AI Bots",
    desc: "בניית צ'אטבוטים מותאמים אישית לשירות לקוחות ומכירות.",
    price: "₪459",
    category: "אוטומציה",
    img: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&q=80&w=800",
    fullContent: {
      description:
        "בנו את העובד הדיגיטלי המושלם. קורס זה מלמד איך לבנות בוטים חכמים שיודעים לקרוא את המסמכים שלכם, לענות ללקוחות ולבצע פעולות בעולם האמיתי.",
      syllabus: [
        "מבוא לבוטים מבוססי RAG",
        "חיבור בוטים למאגרי נתונים (Vectors)",
        "אינטגרציה עם WhatsApp, Slack וטלגרם",
        "בניית ממשקי שיחה חכמים",
        "אופטימיזציה של פגישות ומכירות דרך בוט",
      ],
      duration: "16 שעות",
      level: "בינוני",
      lessons: [],
    },
  },
  {
    title: "AI Business Strategy",
    desc: "הטמעת בינה מלאכותית ברמה הניהולית להובלת צמיחה עסקית.",
    price: "₪799",
    category: "ניהול",
    img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800",
    fullContent: {
      description:
        "הובלת המהפכה בארגון שלכם. קורס זה מיועד למנהלים ובעלי עסקים שרוצים להבין איך להטמיע AI בצורה אסטרטגית, לחסוך בעלויות ולהוביל את השוק.",
      syllabus: [
        "מיפוי הזדמנויות AI בארגון",
        "ניהול שינוי ותרבות ארגונית בעידן ה-AI",
        "הערכת עלויות וחישוב ROI לפרויקטי AI",
        "אסטרטגיות נתונים וביטחון מידע",
        "בניית צוותי AI פנימיים",
      ],
      duration: "18 שעות",
      level: "מנהלים",
      lessons: [],
    },
  },
  {
    title: "Creative Writing with AI",
    desc: "חקירת עולם הכתיבה והיצירתיות בעזרת מודלי שפה מתקדמים.",
    price: "₪249",
    category: "תוכן",
    img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=800",
    fullContent: {
      description:
        "כתבו ספרים, מאמרים ותסריטים בעזרת ג'יני של מילים. תלמדו איך להשתמש ב-AI כשותף ליצירה מבלי לאבד את הקול האותנטי שלכם.",
      syllabus: [
        "בניית עולמות ודמויות עם AI",
        "התגברות על מחסומי כתיבה",
        "עריכה וליטוש של תוכן ג'נרטיבי",
        "פרסום עצמי ושיווק ספרים בעידן הדיגיטלי",
        "שימוש ב-AI לכתיבה אקדמית ועיתונאית",
      ],
      duration: "10 שעות",
      level: "כל הרמות",
      lessons: [],
    },
  },
]
