const courses = [
    {
        title: "Mastering ChatGPT",
        desc: "למד להנדס פרומפטים כמו מקצוען ולייעל את העבודה היומית שלך.",
        price: "₪299",
        category: "מתחילים",
        img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
        fullContent: {
            description: "קורס מקיף זה ייקח אתכם מאפס למקצוענות בשימוש ב-ChatGPT. תלמדו טכניקות הנדסת פרומפטים מתקדמות, יצירת תוכן, ניתוח נתונים ואוטומציה של משימות יומיומיות.",
            syllabus: [
                "מבוא לעולם ה-Generative AI",
                "הנדסת פרומפטים: הטכניקות הסודיות",
                "שימוש ב-ChatGPT לכתיבת קוד ופתרון בעיות",
                "יצירת אסטרטגיות שיווק ותוכן",
                "אינטגרציה עם כלי פרודוקטיביות"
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
                    `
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
                    `
                }
            ]
        }
    },
    {
        title: "Midjourney Design",
        desc: "יצירת אמנות ויזואלית מדהימה בעזרת הבינה המלאכותית המובילה בעולם.",
        price: "₪349",
        category: "עיצוב",
        img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
        fullContent: {
            description: "גלו את כוחה של היצירתיות הדיגיטלית. קורס זה מלמד אתכם לשלוט ב-Midjourney ליצירת לוגואים, איורים, עיצוב פנים ואמנות קונספטואלית ברמה הגבוהה ביותר.",
            syllabus: [
                "הגדרת Midjourney ושימוש ב-Discord",
                "מבנה הפרומפט הוויזואלי",
                "שימוש בפרמטרים מתקדמים (--v 6, --ar, etc)",
                "שילוב תמונות קיימות (Image-to-Image)",
                "הפיכת יצירות לנכסים מסחריים"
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
                    `
                }
            ]
        }
    },
    {
        title: "AI Automation Workflow",
        desc: "בנה אוטומציות חכמות המשלבות AI בתוך העסק שלך.",
        price: "₪599",
        category: "אוטומציה",
        img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
        fullContent: {
            description: "הפכו את העסק שלכם למכונה משומנת היטב. תלמדו לחבר בין Make.com, Zapier וכללי ה-AI כדי לחסוך מאות שעות עבודה בחודש.",
            syllabus: [
                "מבוא לאוטומציה ללא קוד (No-code)",
                "בניית תהליכי עבודה המבוססים על GPT-4",
                "אוטומציה של שירות לקוחות ומכירות",
                "ניהול מאגרי מידע חכמים עם Airtable",
                "פרויקט גמר: בניית מערכת אוטונומית מקצה לקצה"
            ],
            duration: "20 שעות",
            level: "בינוני",
            lessons: []
        }
    },
    {
        title: "Developer AI Tools",
        desc: "שימוש ב-GitHub Copilot וכלים נוספים לכתיבת קוד מהירה וחכמה.",
        price: "₪449",
        category: "פיתוח",
        img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
        fullContent: {
            description: "הכפילו את מהירות כתיבת הקוד שלכם. נלמד להשתמש ב-Copilot, Cursor ו-ChatGPT בצורה שתהפוך אתכם למפתחים יעילים ומהירים פי 10.",
            syllabus: [
                "הגדרת סביבת עבודה מבוססת AI",
                "כתיבת Unit Tests בעזרת AI",
                "Refactoring וניקוי קוד בעזרת מודלים",
                "פתרון באגים מורכבים במינימום זמן",
                "אבטחת מידע ושימוש אחראי בכלי AI"
            ],
            duration: "10 שעות",
            level: "למפתחים",
            lessons: []
        }
    },
    {
        title: "AI Video Creation",
        desc: "יצירה ועריכת סרטונים מלאים בעזרת כלי AI מתקדמים.",
        price: "₪499",
        category: "וידאו",
        img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800",
        fullContent: {
            description: "מהפכת הווידאו כאן. תלמדו ליצור סרטונים ריאליסטיים, אווטארים מדברים ואפקטים ויזואליים בעזרת Runway, HeyGen ו-Pika.",
            syllabus: [
                "כתיבת תסריט לסרטון בעזרת AI",
                "יצירת סרטונים מטקסט (Text-to-Video)",
                "דיבוב וסנכרון שפתיים (Lip-sync)",
                "עריכת וידאו חכמה ב-CapCut ו-Adobe Premiere",
                "שיווק סרטונים ברשתות החברתיות"
            ],
            duration: "14 שעות",
            level: "כל הרמות",
            lessons: []
        }
    },
    {
        title: "Python for AI",
        desc: "יסודות התכנות ב-Python במיוחד עבור עולם ה-Machine Learning.",
        price: "₪399",
        category: "פיתוח",
        img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800",
        fullContent: {
            description: "הבסיס לכל מהנדס AI. קורס זה יעניק לכם את הכלים התכנותיים הנדרשים כדי להבין, לבנות ולהריץ מודלים של בינה מלאכותית.",
            syllabus: [
                "יסודות Python ומשתנים",
                "עבודה עם ספריות NumPy ו-Pandas",
                "ויזואליזציה של נתונים עם Matplotlib",
                "מבוא לספריות Scikit-Learn",
                "בניית מודל חיזוי ראשון"
            ],
            duration: "25 שעות",
            level: "מתחילים",
            lessons: []
        }
    },
    {
        title: "Marketing with AI",
        desc: "שיווק דיגיטלי חכם מבוסס נתונים וכלים יוצרי תוכן.",
        price: "₪289",
        category: "שיווק",
        img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
        fullContent: {
            description: "שדרגו את הקמפיינים שלכם. נלמד להשתמש ב-AI ליצירת מודעות, ניתוח קהלים ואופטימיזציה של תקציבי פרסום.",
            syllabus: [
                "מחקר שוק בעזרת כלי AI",
                "יצירת קריאייטיב ומודעות בקנה מידה רחב",
                "ניהול קהילות ורשתות חברתיות עם AI",
                "שימוש ב-AI ל-SEO חכם",
                "מדידה ושיפור ביצועים (ROAS)"
            ],
            duration: "12 שעות",
            level: "למשווקים",
            lessons: []
        }
    },
    {
        title: "Ethics of AI",
        desc: "הבנת ההשפעות החברתיות והאתיקה מאחורי המהפכה.",
        price: "₪199",
        category: "תיאוריה",
        img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800",
        fullContent: {
            description: "הצד הלא טכנולוגי של המהפכה. קורס מרתק על ההשפעה של AI על עולם העבודה, פרטיות, הטיות אלגוריתמיות והעתיד האנושי.",
            syllabus: [
                "היסטוריה קצרה של האתיקה ב-AI",
                "מודלים של הטיות ואיך לזהות אותן",
                "זכויות יוצרים בעידן ה-AI",
                "השפעת ה-AI על שוק התעסוקה",
                "דיון: האם AI יכול להיות מודע?"
            ],
            duration: "8 שעות",
            level: "כל הרמות",
            lessons: []
        }
    },
    {
        title: "LLM Fine-tuning",
        desc: "אימון מודלים קיימים על הנתונים האישיים שלך.",
        price: "₪899",
        category: "מתקדם",
        img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
        fullContent: {
            description: "קחו את המודלים לקצה. נלמד איך לקחת מודלים כמו Llama או GPT-4 ולהתאים אותם ספציפית לצרכים העסקיים או המחקריים שלכם.",
            syllabus: [
                "מבוא ל-Fine-tuning ו-Transfer Learning",
                "הכנת דאטה-סטים לאימון מודלים",
                "שימוש ב-PyTorch ו-HuggingFace",
                "טכניקות אימון יעילות (LoRA, QLoRA)",
                "פריסת מודלים מותאמים אישית בענן"
            ],
            duration: "30 שעות",
            level: "מתקדם מאוד",
            lessons: []
        }
    },
    {
        title: "Custom AI Bots",
        desc: "בניית צ'אטבוטים מותאמים אישית לשירות לקוחות ומכירות.",
        price: "₪459",
        category: "אוטומציה",
        img: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&q=80&w=800",
        fullContent: {
            description: "בנו את העובד הדיגיטלי המושלם. קורס זה מלמד איך לבנות בוטים חכמים שיודעים לקרוא את המסמכים שלכם, לענות ללקוחות ולבצע פעולות בעולם האמיתי.",
            syllabus: [
                "מבוא לבוטים מבוססי RAG",
                "חיבור בוטים למאגרי ננתונים (Vectors)",
                "אינטגרציה עם WhatsApp, Slack וטלגרם",
                "בניית ממשקי שיחה חכמים",
                "אופטימיזציה של פגישות ומכירות דרך בוט"
            ],
            duration: "16 שעות",
            level: "בינוני",
            lessons: []
        }
    },
    {
        title: "AI Business Strategy",
        desc: "הטמעת בינה מלאכולית ברמה הניהולית להובלת צמיחה עסקית.",
        price: "₪799",
        category: "ניהול",
        img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800",
        fullContent: {
            description: "הובלת המהפכה בארגון שלכם. קורס זה מיועד למנהלים ובעלי עסקים שרוצים להבין איך להטמיע AI בצורה אסטרטגית, לחסוך בעלויות ולהוביל את השוק.",
            syllabus: [
                "מיפוי הזדמנויות AI בארגון",
                "ניהול שינוי ותרבות ארגונית בעידן ה-AI",
                "הערכת עלויות וחישוב ROI לפרויקטי AI",
                "אסטרטגיות נתונים וביטחון מידע",
                "בניית צוותי AI פנימיים"
            ],
            duration: "18 hours",
            level: "מנהלים",
            lessons: []
        }
    },
    {
        title: "Creative Writing with AI",
        desc: "חקירת עולם הכתיבה והיצירתיות בעזרת מודלי שפה מתקדמים.",
        price: "₪249",
        category: "תוכן",
        img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=800",
        fullContent: {
            description: "כתבו ספרים, מאמרים ותסריטים בעזרת ג'יני של מילים. תלמדו איך להשתמש ב-AI כשותף ליצירה מבלי לאבד את הקול האותנטי שלכם.",
            syllabus: [
                "בניית עולמות ודמויות עם AI",
                "התגברות על מחסומי כתיבה",
                "עריכה וליטוש של תוכן ג'נרטיבי",
                "פרסום עצמי ושיווק ספרים בעידן הדיגיטלי",
                "שימוש ב-AI לכתיבה אקדמית ועיתונאית"
            ],
            duration: "10 שעות",
            level: "כל הרמות",
            lessons: []
        }
    }
];

let currentUser = JSON.parse(localStorage.getItem('current_user')) || null;

document.addEventListener('DOMContentLoaded', () => {
    const coursesContainer = document.getElementById('courses-container');

    courses.forEach((course, index) => {
        const card = document.createElement('div');
        card.className = 'course-card reveal';
        card.style.transitionDelay = `${index * 0.1}s`;
        card.innerHTML = `
            <img src="${course.img}" alt="${course.title}" class="course-img">
            <div class="course-info">
                <span class="course-badge">${course.category}</span>
                <h3>${course.title}</h3>
                <p>${course.desc}</p>
                <div class="course-meta">
                    <span class="course-price">${course.price}</span>
                    <button class="btn btn-primary learn-btn" data-title="${course.title}">למד עכשיו</button>
                </div>
            </div>
        `;
        coursesContainer.appendChild(card);
    });

    // Intersection Observer
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    };
    const observer = new IntersectionObserver(revealCallback, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Sticky Header
    window.addEventListener('scroll', () => {
        const header = document.getElementById('header');
        if (header && window.scrollY > 50) {
            header.classList.add('scrolled');
        } else if (header) {
            header.classList.remove('scrolled');
        }
    });

    // Typing Animation
    const typingSpan = document.getElementById('typing-text');
    if (typingSpan) {
        const words = ["AI", "בינה מלאכולית", "העתיד", "טכנולוגיה חכמה"];
        let wordIndex = 0, charIndex = 0, isDeleting = false, typeSpeed = 200;
        function type() {
            const currentWord = words[wordIndex];
            const displayedText = isDeleting ? currentWord.substring(0, charIndex - 1) : currentWord.substring(0, charIndex + 1);
            typingSpan.textContent = displayedText;
            if (!isDeleting && charIndex === currentWord.length) { isDeleting = true; typeSpeed = 1500; }
            else if (isDeleting && charIndex === 0) { isDeleting = false; wordIndex = (wordIndex + 1) % words.length; typeSpeed = 500; }
            else { typeSpeed = isDeleting ? 100 : 200; charIndex = isDeleting ? charIndex - 1 : charIndex + 1; }
            setTimeout(type, typeSpeed);
        }
        type();
    }

    // Particles
    const particleContainer = document.getElementById('particles-js');
    if (particleContainer) {
        for (let i = 0; i < 50; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            p.style.left = Math.random() * 100 + '%';
            p.style.top = Math.random() * 100 + '%';
            p.style.width = p.style.height = Math.random() * 3 + 'px';
            p.style.background = 'white'; p.style.position = 'absolute'; p.style.borderRadius = '50%'; p.style.opacity = Math.random();
            p.style.animation = `twinkle ${Math.random() * 5 + 2}s infinite alternate`;
            particleContainer.appendChild(p);
        }
    }
    const style = document.createElement('style');
    style.innerHTML = `@keyframes twinkle { from { opacity: 0.2; transform: scale(1); } to { opacity: 1; transform: scale(1.5); } }`;
    document.head.appendChild(style);

    // Auth UI
    const userWelcome = document.getElementById('user-welcome');
    const authContainer = document.getElementById('auth-container');
    function updateUIForLogin(name) {
        userWelcome.textContent = `ברוך הבא, ${name}!`;
        userWelcome.style.display = 'block';
        authContainer.querySelectorAll('.btn').forEach(btn => btn.style.display = 'none');
    }
    if (currentUser) updateUIForLogin(currentUser.name);

    // Course Viewer Logic
    function openCourseViewer(courseTitle) {
        const course = courses.find(c => c.title === courseTitle);
        if (!course) return;
        const viewerContent = document.getElementById('course-details-content');
        viewerContent.innerHTML = `
            <div id="course-overview-view">
                <img src="${course.img}" class="course-full-img" alt="${course.title}">
                <span class="content-badge">${course.category} | ${course.fullContent.level}</span>
                <h2>${course.title}</h2>
                <div class="course-full-description">${course.fullContent.description}</div>
                
                <h3>סילבוס הקורס (לחץ על שיעור כדי להתחיל)</h3>
                <div class="syllabus-list">
                    ${course.fullContent.syllabus.map((item, i) => `
                        <div class="syllabus-item" onclick="viewLesson('${course.title}', ${i})">
                            <div class="syllabus-item-number">${i + 1}</div>
                            <div class="syllabus-item-text">${item}</div>
                        </div>
                    `).join('')}
                </div>
                
                <div style="margin-top: 40px; padding: 20px; background: var(--primary-glow); border-radius: 15px; text-align: center;">
                    <h4 style="margin-bottom: 10px;">משך הקורס: ${course.fullContent.duration}</h4>
                    <button class="btn btn-primary" onclick="viewLesson('${course.title}', 0)">התחל שיעור ראשון</button>
                </div>
            </div>
            <div id="lesson-view" style="display: none;">
                <!-- Lesson content will be injected here -->
            </div>
        `;
        toggleModal('course-viewer-modal');
    }

    // Export to global for onclick handlers
    window.viewLesson = function (courseTitle, lessonIndex) {
        const course = courses.find(c => c.title === courseTitle);
        if (!course) return;

        const overview = document.getElementById('course-overview-view');
        const lessonContainer = document.getElementById('lesson-view');

        // Mocking extensive content if not defined
        const lesson = course.fullContent.lessons[lessonIndex] || {
            title: course.fullContent.syllabus[lessonIndex],
            content: `
                <h4>ברוכים הבאים לשיעור ${lessonIndex + 1}</h4>
                <p>שיעור זה עוסק ב: <strong>${course.fullContent.syllabus[lessonIndex]}</strong>.</p>
                <div style="background: rgba(255,255,255,0.05); padding: 30px; border-radius: 15px; margin: 30px 0; border: 1px dashed var(--primary);">
                    <p style="font-size: 1.1rem; color: var(--text-muted);">כאן תמצאו את התכנים המקצועיים, סרטוני הדרכה, קבצי עבודה ומשימות לתרגול.</p>
                    <p>אנחנו עובדים על סרטון ההדרכה הרלוונטי לשיעור זה. בינתיים, מומלץ לעבור על המצגת והחומרים הכתובים.</p>
                </div>
                <h5>משימת השיעור:</h5>
                <p>כתבו סיכום קצר של הנלמד ושלחו בפורום הקורס.</p>
            `
        };

        overview.style.display = 'none';
        lessonContainer.style.display = 'block';

        lessonContainer.innerHTML = `
            <button class="btn btn-outline" style="margin-bottom: 20px; border: 1px solid var(--primary); color: var(--primary); background: none;" onclick="showCourseOverview()">← חזרה לסילבוס</button>
            <span class="content-badge">שיעור ${lessonIndex + 1} מתוך ${course.fullContent.syllabus.length}</span>
            <h2 style="font-size: 2.2rem; margin-bottom: 20px;">${lesson.title}</h2>
            
            <div class="lesson-body glass" style="padding: 30px; border-radius: 20px;">
                ${lesson.content}
            </div>

            <div style="display: flex; justify-content: space-between; margin-top: 40px;">
                ${lessonIndex > 0 ? `<button class="btn btn-primary" onclick="viewLesson('${courseTitle}', ${lessonIndex - 1})">שיעור קודם</button>` : '<div></div>'}
                ${lessonIndex < course.fullContent.syllabus.length - 1 ? `<button class="btn btn-primary" onclick="viewLesson('${courseTitle}', ${lessonIndex + 1})">שיעור הבא</button>` : `<button class="btn btn-primary" style="background: #10b981;" onclick="alert('כל הכבוד! סיימת את הקורס.')">סיים קורס 🎉</button>`}
            </div>
        `;

        // Scroll to top of modal
        document.querySelector('#course-viewer-modal .modal-content').scrollTop = 0;
    };

    window.showCourseOverview = function () {
        document.getElementById('course-overview-view').style.display = 'block';
        document.getElementById('lesson-view').style.display = 'none';
    };

    coursesContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('learn-btn')) {
            if (!currentUser) {
                alert('יש להירשם או להתחבר כדי לגשת לקורסים!');
                toggleModal('register-modal');
            } else {
                openCourseViewer(e.target.dataset.title);
            }
        }
    });

    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    function handleLoginAction(name, email) {
        currentUser = { name, email };
        localStorage.setItem('current_user', JSON.stringify(currentUser));
        localStorage.setItem('user_' + email, JSON.stringify({ name }));
        updateUIForLogin(name);
        document.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
    }
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const storedUser = JSON.parse(localStorage.getItem('user_' + email));
            handleLoginAction(storedUser ? storedUser.name : email.split('@')[0], email);
        });
    }
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleLoginAction(document.getElementById('register-name').value, document.getElementById('register-email').value);
        });
    }

    // Contact Form Integration
    const contactUsForm = document.getElementById('contact-us-form');
    if (contactUsForm) {
        contactUsForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = contactUsForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;

            submitBtn.textContent = 'שולח...';
            submitBtn.disabled = true;

            const formData = {
                name: document.getElementById('contact-name').value,
                email: document.getElementById('contact-email').value,
                message: document.getElementById('contact-message').value
            };

            try {
                const response = await fetch('http://localhost:3000/send-email', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(formData),
                });

                const result = await response.json();

                if (result.success) {
                    alert('תודה! ההודעה נשלחה בהצלחה.');
                    contactUsForm.reset();
                } else {
                    alert('שגיאה בשליחת ההודעה. נסה שוב מאוחר יותר.');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('שגיאה בחיבור לשרת. וודא שהשרת פועל.');
            } finally {
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }
});

function toggleModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
}
window.onclick = function (event) { if (event.target.classList.contains('modal')) event.target.style.display = 'none'; }
