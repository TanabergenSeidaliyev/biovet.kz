document.addEventListener("DOMContentLoaded", async () => {

    // Аудармаларды бөлек JSON файлынан жүктеу
    let translations;
    try {
        const response = await fetch("./translations.json");
        if (!response.ok) throw new Error("translations.json жүктелмеді");
        translations = await response.json();
    } catch (error) {
        console.error("Аудармаларды жүктеу қатесі:", error);
        return;
    }
;

    // Тілді ауыстыру функциясы
    window.changeLanguage = function(lang) {
        const elements = document.querySelectorAll('[data-i18n]');

        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });

        // HTML тегінің lang атрибутын өзгерту (SEO үшін)
        document.documentElement.setAttribute('lang', lang);

        // Батырмалардың белсенді күйін ауыстыру
        document.querySelectorAll('.lang-switcher button').forEach(btn => {
            btn.classList.remove('active');
        });
        const activeBtn = document.getElementById(`btn-${lang}`);
        if (activeBtn) activeBtn.classList.add('active');

        // Таңдалған тілді localStorage-қа сақтау
        localStorage.setItem('selectedLang', lang);

        // Жылды қайта жаңарту
        updateFooterYear(lang);
    };

    function updateFooterYear(lang) {
        const currentYearElem = document.querySelector(".footer__bottom p");
        if (currentYearElem) {
            const year = new Date().getFullYear();
            if (lang === 'kk') {
                currentYearElem.innerHTML = `© ${year} ЖШС ҒӨО «БиоВет». Барлық құқықтар қорғалған.`;
            } else {
                currentYearElem.innerHTML = `© ${year} ТОО НПЦ «БиоВет». Все права защищены.`;
            }
        }
    }

    // Бет жүктелген кезде сақталған тілді қолдану
    const savedLang = localStorage.getItem('selectedLang') || 'kk';
    changeLanguage(savedLang);

    /* =====================================================
       AUTOSELECT PRODUCT (Чекбокстарды автоматты түрде белгілеу)
    ===================================================== */
    window.selectProduct = function(productValue) {
        const checkboxes = document.querySelectorAll('input[name="products"]');
        checkboxes.forEach(cb => {
            if (cb.value === productValue) {
                cb.checked = true; // Сәйкес келген өнімді белгілеу
            }
        });
    };

    /* =====================================================
       MOBILE MENU
    ===================================================== */
    const mobileMenuButton = document.getElementById("mobileMenuButton");
    const mobileMenu = document.getElementById("mobileMenu");

    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener("click", () => {
            mobileMenu.classList.toggle("active");
            const isOpen = mobileMenu.classList.contains("active");
            mobileMenuButton.setAttribute("aria-expanded", isOpen);
            mobileMenuButton.textContent = isOpen ? "✕" : "☰";
        });

        const mobileLinks = mobileMenu.querySelectorAll("a");
        mobileLinks.forEach((link) => {
            link.addEventListener("click", () => {
                mobileMenu.classList.remove("active");
                mobileMenuButton.textContent = "☰";
                mobileMenuButton.setAttribute("aria-expanded", "false");
            });
        });
    }

    /* ESC — MOBILE MENU CLOSE */
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            if (mobileMenu && mobileMenu.classList.contains("active")) {
                mobileMenu.classList.remove("active");
                mobileMenuButton.textContent = "☰";
                mobileMenuButton.setAttribute("aria-expanded", "false");
            }
        }
    });

    /* =====================================================
       ACTIVE NAVIGATION
    ===================================================== */
    const sections = document.querySelectorAll("main section[id]");
    const navigationLinks = document.querySelectorAll(".navigation__link");

    const updateActiveNavigation = () => {
        let currentSection = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute("id");
            }
        });

        navigationLinks.forEach((link) => {
            link.classList.remove("active");
            const href = link.getAttribute("href");
            if (href === `#${currentSection}`) {
                link.classList.add("active");
            }
        });
    };

    window.addEventListener("scroll", updateActiveNavigation);
    updateActiveNavigation();

    
    /* =====================================================
       ABOUT MODAL (Компания туралы модальды терезе)
    ===================================================== */
    const aboutModal = document.getElementById('aboutModal');
    const openAboutBtn = document.getElementById('openAboutModal');
    const closeAboutBtn = document.getElementById('closeAboutModal');
    const closeAboutOverlay = document.getElementById('closeAboutOverlay');

    if (aboutModal && openAboutBtn) {
        // Ашу
        openAboutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            aboutModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Артқы бет жылжымауы үшін
        });

        // Жабу функциясы
        const closeModal = () => {
            aboutModal.classList.remove('active');
            document.body.style.overflow = '';
        };

        closeAboutBtn?.addEventListener('click', closeModal);
        closeAboutOverlay?.addEventListener('click', closeModal);

        // Escape батырмасымен жабу
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && aboutModal.classList.contains('active')) {
                closeModal();
            }
        });
    }

    /* =====================================================
       REQUEST FORM (Telegram-ға қатесіз жіберу)
    ===================================================== */
    const requestFormElement = document.getElementById("requestForm");

    if (requestFormElement) {
        requestFormElement.addEventListener("submit", async (event) => {
            event.preventDefault();

            const formData = new FormData(requestFormElement);
            const name = formData.get("name");
            const phone = formData.get("phone");
            const message = formData.get("message");

            // Барлық таңдалған чекбокстарды жинау
            const selectedProducts = [];
            document.querySelectorAll('input[name="products"]:checked').forEach(cb => {
                selectedProducts.push(cb.value);
            });

            const product = selectedProducts.length > 0 ? selectedProducts.join(", ") : "Көрсетілмеген";

            // Markdown символдарсыз таза мәтін (400 қатесін болдырмау үшін)
            const text = `Жаңа өтінім (БиоВет):\n\n` +
                         `Аты: ${name}\n` +
                         `Телефон: ${phone}\n` +
                         `Өнім(дер): ${product}\n` +
                         `Хабарлама: ${message || 'Жоқ'}`;

            // Telegram Бот мағлұматтары
            const TOKEN = 'HIDDEN';
            const CHAT_IDS = ['HIDDEN'];
            const url = `https://api.telegram.org/bot${TOKEN}/sendMessage`;

            try {
                const promises = CHAT_IDS.map(chatId => 
                    fetch(url, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            chat_id: chatId,
                            text: text
                            // parse_mode алып тасталды, сонда арнайы символдардан 400 қатесі шықпайды
                        })
                    })
                );

                const responses = await Promise.all(promises);
                const allSuccess = responses.every(res => res.ok);

                const currentLang = localStorage.getItem('selectedLang') || 'kk';

                if (allSuccess) {
                    if (currentLang === 'kk') {
                        alert("Рахмет! Өтініміңіз сәтті жіберілді. Жақын арада сізбен хабарласамыз.");
                    } else {
                        alert("Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в ближайшее время.");
                    }
                    requestFormElement.reset();
                    
                    // Чекбокстарды тазалау
                    document.querySelectorAll('input[name="products"]').forEach(cb => cb.checked = false);
                } else {
                    if (currentLang === 'kk') {
                        alert("Қате орын алды. Кейінірек қайталап көріңіз.");
                    } else {
                        alert("Произошла ошибка. Попробуйте позже.");
                    }
                }
            } catch (error) {
                const currentLang = localStorage.getItem('selectedLang') || 'kk';
                if (currentLang === 'kk') {
                    alert("Байланыс қатесі. Интернет қосылымын тексеріңіз (Live Server арқылы ашылғанын тексеріңіз).");
                } else {
                    alert("Ошибка связи. Проверьте интернет-соединение.");
                }
            }
        });
    
    }

});