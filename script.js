
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. ELEMENTS & SETTINGS
    // =====================================

    const languageButton = document.getElementById("language-btn");

    const modal = document.getElementById("project-modal");
    const modalTitle = document.getElementById("modal-title");
    const modalDescription = document.getElementById("modal-description");
    const modalStatus = document.getElementById("modal-status");
    const modalClose = document.getElementById("modal-close");
    const modalTags = document.getElementById("modal-tags");

    const menuToggle = document.getElementById("menu-toggle");
    const mainNavigation = document.getElementById("main-navigation");

    const backToTopButton = document.getElementById("back-to-top");
    const yearElement = document.getElementById("year");

    const canvas = document.getElementById("particles");

    const inquiryForm = document.getElementById("inquiry-form");

    const projectButtons = document.querySelectorAll(
        "button.project-details-btn[data-project]"
    );

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    let currentLanguage = "en";
    let currentProject = null;
    let previousActiveElement = null;

    // =====================================
    // 2. TRANSLATIONS
    // =====================================

    const staticTranslations = {

        "PROJECT 01": "المشروع 01",
        "PROJECT 02": "المشروع 02",
        "PROJECT 03": "المشروع 03",

        "AI SYSTEM": "نظام الذكاء الاصطناعي",
        "INTELLIGENT LEARNING": "التعلم الذكي",
        "BUILDING INTELLIGENCE": "نبني الذكاء",
        "EXPLORE": "استكشف",

        "COMMERCE EXPERIENCE": "تجربة التجارة الإلكترونية",
        "YOUR NEXT STORE": "متجرك القادم",
        "DESIGNED FOR BUSINESS": "مصمم للأعمال",

        "AI Learning": "التعلم بالذكاء الاصطناعي",
        "Interactive UI": "واجهة تفاعلية",
        "Language Education": "تعليم اللغات",
        "Responsive Design": "تصميم متجاوب",
        "Product Catalog": "كتالوج المنتجات",
        "Online Shopping": "التسوق الإلكتروني",

        "Business": "الأعمال",
        "Products": "المنتجات",
        "Marketing": "التسويق",
        "UI Design": "تصميم الواجهات",
        "Dashboard": "لوحة التحكم",
        "Management": "الإدارة",

        "Artificial Intelligence": "الذكاء الاصطناعي",
        "EXPERIMENT": "تجربة",
        "NEW IDEAS": "أفكار جديدة",

        "Select Project Type": "اختر نوع المشروع",
        "Business Website": "موقع تجاري",
        "Website": "موقع إلكتروني",
        "E-commerce": "متجر إلكتروني",
        "E-Commerce": "متجر إلكتروني",
        "Landing Page": "صفحة هبوط",
        "Web Application": "تطبيق ويب",
        "Other": "أخرى",

        "Select Budget": "اختر الميزانية",
        "Under $100": "أقل من 100 دولار",
        "$100 - $300": "من 100 إلى 300 دولار",
        "$300 - $500": "من 300 إلى 500 دولار",
        "$500+": "أكثر من 500 دولار",
        "Not Sure Yet": "غير محدد حتى الآن",
        "Not decided": "لم أحدد الميزانية بعد"
    };

    // =====================================
    // 3. HELPER FUNCTIONS
    // =====================================

    function translateText(text) {

        const cleanText = text.trim();

        if (currentLanguage === "ar") {
            return staticTranslations[cleanText] || cleanText;
        }

        return cleanText;

    }

    // Translate direct text without deleting child elements.

    function updateElementText(element) {

        const translatedText = element.getAttribute(
            "data-" + currentLanguage
        );

        if (translatedText === null) return;

        const textNodes = Array.from(element.childNodes).filter(
            function (node) {
                return node.nodeType === Node.TEXT_NODE &&
                    node.textContent.trim() !== "";
            }
        );

        if (textNodes.length > 0) {

            textNodes[0].textContent = translatedText;

            // Remove additional direct text nodes only.
            textNodes.slice(1).forEach(function (node) {
                node.textContent = "";
            });

        } else if (element.children.length === 0) {

            element.textContent = translatedText;

        }

    }

    // =====================================
    // 4. PREPARE PROJECT TRANSLATIONS
    // =====================================

    function prepareStaticTranslations() {

        document.querySelectorAll(".project-card *").forEach(
            function (element) {

                if (element.hasAttribute("data-en")) return;

                if (element.children.length !== 0) return;

                const englishText = element.textContent.trim();

                if (staticTranslations[englishText]) {

                    element.setAttribute("data-en", englishText);

                    element.setAttribute(
                        "data-ar",
                        staticTranslations[englishText]
                    );

                }

            }
        );

    }

    // =====================================
    // 5. PROJECT DATA
    // =====================================

    const projects = {

        cognia: {

            title: {
                en: "COGNIA / EVA",
                ar: "COGNIA / EVA"
            },

            description: {

                en: "COGNIA is an ambitious AI project. EVA is designed to become an intelligent language tutor that helps people learn languages through interactive conversations and personalized learning experiences. The project is currently in development.",

                ar: "كوجنيا مشروع طموح في مجال الذكاء الاصطناعي. وتهدف إيفا إلى أن تصبح معلمة لغات ذكية تساعد الأشخاص على تعلم اللغات من خلال المحادثات التفاعلية وتجارب التعلم الشخصية. المشروع لا يزال قيد التطوير."

            },

            status: {
                en: "IN DEVELOPMENT",
                ar: "قيد التطوير"
            },

            tags: [
                "HTML",
                "CSS",
                "JavaScript",
                "Artificial Intelligence"
            ]

        },

        upcoming: {

            title: {
                en: "COMING SOON",
                ar: "قريباً"
            },

            description: {

                en: "A new digital project is being planned. More details will be announced when development begins.",

                ar: "هناك مشروع رقمي جديد قيد التخطيط. سيتم الإعلان عن المزيد من التفاصيل عند بدء التطوير."

            },

            status: {
                en: "PLANNED",
                ar: "مخطط له"
            },

            tags: [
                "EXPERIMENT",
                "NEW IDEAS"
            ]

        }

    };

    // =====================================
    // 6. UPDATE PROJECT MODAL
    // =====================================

    function updateModalContent(projectId) {

        const project = projects[projectId];

        if (!project) return;

        if (modalTitle) {

            modalTitle.textContent =
                project.title[currentLanguage];

        }

        if (modalDescription) {

            modalDescription.textContent =
                project.description[currentLanguage];

        }

        if (modalStatus) {

            modalStatus.textContent =
                project.status[currentLanguage];

        }

        if (modalTags) {

            modalTags.replaceChildren();

            project.tags.forEach(function (tag) {

                const tagElement = document.createElement("span");

                tagElement.textContent = translateText(tag);

                modalTags.appendChild(tagElement);

            });

        }

    }

    // =====================================
    // 7. OPEN PROJECT MODAL
    // =====================================

    function openModal(projectId, button) {

        if (!modal || !projects[projectId]) {

            console.error("Project modal or project data not found.");

            return;

        }

        currentProject = projectId;
        previousActiveElement = button;

        updateModalContent(projectId);

        modal.classList.add("show");

        modal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        if (modalClose) {
            modalClose.focus();
        }

    }

    // =====================================
    // 8. CLOSE PROJECT MODAL
    // =====================================

    function closeModal() {

        if (!modal) return;

        modal.classList.remove("show");

        modal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        currentProject = null;

        if (previousActiveElement) {

            previousActiveElement.focus();

            previousActiveElement = null;

        }

    }

    // =====================================
    // 9. PROJECT BUTTON EVENTS
    // =====================================

    projectButtons.forEach(function (button) {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            const projectId = button.getAttribute("data-project");

            openModal(projectId, button);

        });

    });

    // =====================================
    // 10. MODAL EVENTS
    // =====================================

    if (modalClose) {

        modalClose.addEventListener("click", closeModal);

    }

    if (modal) {

        modal.addEventListener("click", function (event) {

            if (event.target === modal) {
                closeModal();
            }

        });

    }

    // =====================================
    // 11. MOBILE MENU
    // =====================================

    function updateMenuAccessibility(isOpen) {

        if (!menuToggle) return;

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? (currentLanguage === "ar"
                    ? "إغلاق قائمة التنقل"
                    : "Close navigation menu")
                : (currentLanguage === "ar"
                    ? "فتح قائمة التنقل"
                    : "Open navigation menu")
        );

    }

    function closeMobileMenu() {

        if (!menuToggle || !mainNavigation) return;

        mainNavigation.classList.remove("mobile-open");

        menuToggle.classList.remove("active");

        updateMenuAccessibility(false);

    }

    if (menuToggle && mainNavigation) {

        menuToggle.addEventListener("click", function () {

            const isOpen =
                mainNavigation.classList.toggle("mobile-open");

            menuToggle.classList.toggle("active", isOpen);

            updateMenuAccessibility(isOpen);

        });

        mainNavigation.querySelectorAll("a").forEach(
            function (link) {

                link.addEventListener("click", closeMobileMenu);

            }
        );

        window.addEventListener("resize", function () {

            if (window.innerWidth > 768) {
                closeMobileMenu();
            }

        });

    }

    // =====================================
    // 12. LANGUAGE SYSTEM
    // =====================================

    function updateLanguage() {

        document.documentElement.lang = currentLanguage;

        document.documentElement.dir =
            currentLanguage === "ar" ? "rtl" : "ltr";

        // Translate elements with data-en and data-ar.

        document.querySelectorAll("[data-en][data-ar]").forEach(
            function (element) {

                updateElementText(element);

            }
        );

        // Translate placeholders.

        document.querySelectorAll(
            "[data-placeholder-en][data-placeholder-ar]"
        ).forEach(function (element) {

            element.placeholder = element.getAttribute(
                "data-placeholder-" + currentLanguage
            );

        });

        // Translate select options.

        document.querySelectorAll(
            "select option[data-en][data-ar]"
        ).forEach(function (option) {

            option.textContent = option.getAttribute(
                "data-" + currentLanguage
            );

        });

        // Translate language button.

        if (languageButton) {

            languageButton.textContent =
                currentLanguage === "en" ? "عربي" : "English";

        }

        // Update open project modal.

        if (currentProject) {

            updateModalContent(currentProject);

        }

        // Update mobile menu accessibility.

        if (menuToggle) {

            const isOpen =
                mainNavigation &&
                mainNavigation.classList.contains("mobile-open");

            updateMenuAccessibility(isOpen);

        }

    }

    if (languageButton) {

        languageButton.addEventListener("click", function () {

            currentLanguage =
                currentLanguage === "en" ? "ar" : "en";

            updateLanguage();

        });

    }

    // =====================================
    // 13. CURRENT YEAR
    // =====================================

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }

    // =====================================
    // 14. SMOOTH SCROLL
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(
        function (link) {

            link.addEventListener("click", function (event) {

                const targetId = link.getAttribute("href");

                if (!targetId || targetId === "#") return;

                const targetElement = document.getElementById(
                    targetId.substring(1)
                );

                if (targetElement) {

                    event.preventDefault();

                    targetElement.scrollIntoView({

                        behavior: reduceMotion ? "auto" : "smooth"

                    });

                }

            });

        }
    );

    // =====================================
    // 15. ACTIVE NAVIGATION
    // =====================================

    const navigationLinks = document.querySelectorAll(
        '.navbar nav a[href^="#"]'
    );

    const navigationSections = [];

    navigationLinks.forEach(function (link) {

        const sectionId = link.getAttribute("href").substring(1);

        const section = document.getElementById(sectionId);

        if (section) {

            navigationSections.push({
                link: link,
                section: section
            });

        }

    });

    function updateActiveNavigation() {

        if (navigationSections.length === 0) return;

        let currentSection = navigationSections[0];

        const scrollPosition = window.scrollY + 180;

        navigationSections.forEach(function (item) {

            if (item.section.offsetTop <= scrollPosition) {

                currentSection = item;

            }

        });

        navigationSections.forEach(function (item) {

            const isActive = item === currentSection;

            item.link.classList.toggle("active", isActive);

            if (isActive) {

                item.link.setAttribute("aria-current", "location");

            } else {

                item.link.removeAttribute("aria-current");

            }

        });

    }

    window.addEventListener(
        "scroll",
        updateActiveNavigation,
        { passive: true }
    );

    updateActiveNavigation();

    // =====================================
    // 16. SCROLL REVEAL
    // =====================================

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window && !reduceMotion) {

        const revealObserver = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                        revealObserver.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.15
            }

        );

        revealElements.forEach(function (element) {

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {

            element.classList.add("active");

        });

    }

    // =====================================
    // 17. PARTICLE BACKGROUND
    // =====================================

    if (
        canvas &&
        !reduceMotion &&
        window.matchMedia("(min-width: 651px)").matches
    ) {

        const ctx = canvas.getContext("2d");

        if (ctx) {

            let particles = [];

            let animationId = null;

            const mouse = {
                x: null,
                y: null,
                radius: 120
            };

            function createParticles() {

                particles = [];

                const count = Math.min(

                    Math.floor(
                        (window.innerWidth * window.innerHeight) / 18000
                    ),

                    85

                );

                for (let i = 0; i < count; i++) {

                    particles.push({

                        x: Math.random() * window.innerWidth,

                        y: Math.random() * window.innerHeight,

                        size: Math.random() * 2 + 0.5,

                        speedX: (Math.random() - 0.5) * 0.5,

                        speedY: (Math.random() - 0.5) * 0.5

                    });

                }

            }

            function resizeCanvas() {

                const pixelRatio = Math.min(
                    window.devicePixelRatio || 1,
                    2
                );

                canvas.width = window.innerWidth * pixelRatio;

                canvas.height = window.innerHeight * pixelRatio;

                canvas.style.width = window.innerWidth + "px";

                canvas.style.height = window.innerHeight + "px";

                ctx.setTransform(
                    pixelRatio,
                    0,
                    0,
                    pixelRatio,
                    0,
                    0
                );

                createParticles();

            }

            function drawParticles() {

                if (document.hidden) {

                    animationId = null;

                    return;

                }

                ctx.clearRect(
                    0,
                    0,
                    window.innerWidth,
                    window.innerHeight
                );

                particles.forEach(function (particle) {

                    particle.x += particle.speedX;

                    particle.y += particle.speedY;

                    if (
                        particle.x < 0 ||
                        particle.x > window.innerWidth
                    ) {

                        particle.speedX *= -1;

                    }

                    if (
                        particle.y < 0 ||
                        particle.y > window.innerHeight
                    ) {

                        particle.speedY *= -1;

                    }

                    if (mouse.x !== null && mouse.y !== null) {

                        const dx = mouse.x - particle.x;

                        const dy = mouse.y - particle.y;

                        const distance = Math.sqrt(
                            dx * dx + dy * dy
                        );

                        if (
                            distance < mouse.radius &&
                            distance > 0
                        ) {

                            const force =
                                (mouse.radius - distance) / mouse.radius;

                            particle.x -=
                                (dx / distance) * force * 0.5;

                            particle.y -=
                                (dy / distance) * force * 0.5;

                        }

                    }

                    ctx.beginPath();

                    ctx.arc(
                        particle.x,
                        particle.y,
                        particle.size,
                        0,
                        Math.PI * 2
                    );

                    ctx.fillStyle = "rgba(0, 217, 255, 0.7)";

                    ctx.fill();

                });

                animationId = requestAnimationFrame(drawParticles);

            }

            function startAnimation() {

                if (!animationId && !document.hidden) {

                    animationId = requestAnimationFrame(drawParticles);

                }

            }

            function stopAnimation() {

                if (animationId !== null) {

                    cancelAnimationFrame(animationId);

                    animationId = null;

                }

            }

            window.addEventListener("resize", resizeCanvas);

            window.addEventListener("mousemove", function (event) {

                mouse.x = event.clientX;

                mouse.y = event.clientY;

            });

            window.addEventListener("mouseout", function (event) {

                if (!event.relatedTarget) {

                    mouse.x = null;

                    mouse.y = null;

                }

            });

            document.addEventListener(
                "visibilitychange",
                function () {

                    if (document.hidden) {

                        stopAnimation();

                    } else {

                        startAnimation();

                    }

                }
            );

            resizeCanvas();

            startAnimation();

        }

    }

    // =====================================
    // 18. BACK TO TOP
    // =====================================

    if (backToTopButton) {

        function updateBackToTopButton() {

            backToTopButton.classList.toggle(
                "show",
                window.scrollY > 400
            );

        }

        window.addEventListener(
            "scroll",
            updateBackToTopButton,
            { passive: true }
        );

        backToTopButton.addEventListener("click", function () {

            window.scrollTo({

                top: 0,

                behavior: reduceMotion ? "auto" : "smooth"

            });

        });

        updateBackToTopButton();

    }

    // =====================================
    // 19. KEYBOARD EVENTS
    // =====================================

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            modal &&
            modal.classList.contains("show")
        ) {

            closeModal();

        }

        if (event.key === "Escape") {

            closeMobileMenu();

        }

    });

    // =====================================
    // 20. PROJECT INQUIRY FORM
    // =====================================

    function getTranslatedFormValue(value) {

        if (currentLanguage === "ar") {

            return staticTranslations[value] || value;

        }

        return value;

    }

    if (inquiryForm) {

        inquiryForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const nameField = document.getElementById("client-name");

            const emailField = document.getElementById("client-email");

            const typeField = document.getElementById("project-type");

            const budgetField = document.getElementById("project-budget");

            const detailsField = document.getElementById("project-details");

            if (
                !nameField ||
                !emailField ||
                !typeField ||
                !budgetField ||
                !detailsField
            ) {

                console.error(
                    "One or more inquiry form fields are missing."
                );

                return;

            }

            const clientName = nameField.value.trim();

            const clientEmail = emailField.value.trim();

            const projectType = getTranslatedFormValue(
                typeField.value
            );

            const projectBudget = getTranslatedFormValue(
                budgetField.value
            );

            const projectDetails = detailsField.value.trim();

            if (
                !clientName ||
                !clientEmail ||
                !projectDetails
            ) {

                alert(
                    currentLanguage === "ar"
                        ? "من فضلك أكمل البيانات المطلوبة."
                        : "Please complete the required fields."
                );

                return;

            }

            const message = currentLanguage === "ar"

                ? `
مرحباً!

أرغب في مناقشة مشروع جديد معك.

الاسم: ${clientName}

البريد الإلكتروني: ${clientEmail}

نوع المشروع: ${projectType}

الميزانية المتوقعة: ${projectBudget}

تفاصيل المشروع:
${projectDetails}

أتطلع إلى التواصل معك.
`

                : `
Hello Abdelrahman!

I would like to discuss a new project.

Name: ${clientName}

Email: ${clientEmail}

Project Type: ${projectType}

Estimated Budget: ${projectBudget}

Project Details:
${projectDetails}

I look forward to hearing from you.
`;

            const whatsappNumber = "201040147079";

            const whatsappURL =
                "https://wa.me/" +
                whatsappNumber +
                "?text=" +
                encodeURIComponent(message);

            window.open(
                whatsappURL,
                "_blank",
                "noopener,noreferrer"
            );

        });

    }

    // =====================================
    // 21. INITIALIZATION
    // =====================================

    prepareStaticTranslations();

    updateLanguage();

    console.log("Portfolio JavaScript Loaded Successfully!");

    console.log(
        "Project buttons found:",
        projectButtons.length
    );

    console.log(
        "Navigation links found:",
        navigationLinks.length
    );

    console.log(
        "COGNIA / EVA Project System Initialized."
    );

});
