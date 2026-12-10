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

    // Тілді ауыстыру функциясы
    window.changeLanguage = function (lang) {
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
    window.selectProduct = function (productValue) {
        const checkboxes = document.querySelectorAll('input[name="products"]');
        checkboxes.forEach(cb => {
            if (cb.value === productValue) {
                cb.checked = true; // Сәйкес келген өнімді белгілеу
            }
        });
    };

    // Басқа беттен "Заказать" басып келгенде өнімді автоматты таңдау
    const savedProduct = localStorage.getItem('selectedProduct');
    if (savedProduct) {
        const checkbox = document.querySelector(`input[name="products"][value="${savedProduct}"]`);
        if (checkbox) {
            checkbox.checked = true;
        }
        localStorage.removeItem('selectedProduct');
    }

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
        openAboutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            aboutModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        const closeModal = () => {
            aboutModal.classList.remove('active');
            document.body.style.overflow = '';
        };

        closeAboutBtn?.addEventListener('click', closeModal);
        closeAboutOverlay?.addEventListener('click', closeModal);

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

            const selectedProducts = [];
            document.querySelectorAll('input[name="products"]:checked').forEach(cb => {
                selectedProducts.push(cb.value);
            });

            const product = selectedProducts.length > 0 ? selectedProducts.join(", ") : "Көрсетілмеген";

            const text = `Жаңа өтінім (БиоВет):\n\n` +
                `Аты: ${name}\n` +
                `Телефон: ${phone}\n` +
                `Өнім(дер): ${product}\n` +
                `Хабарлама: ${message || 'Жоқ'}`;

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
                    alert("Байланыс қатесі. Интернет қосылымын тексеріңіз.");
                } else {
                    alert("Ошибка связи. Проверьте интернет-соединение.");
                }
            }
        });
    }

    /* =====================================================
       DİNAMİK BACAQLAR (БАРЛЫҚ БЕТТЕРДЕГІ БАҒАНЫ ӨЗГЕРТУ)
    ===================================================== */
    const productPrices = {
        ivomek: "1 000 ₸",
        ivergel: "1 200 ₸",
        ketozol: "1 500 ₸",
        levotetrin: "1 500 ₸",
        fenazol: "700 ₸",
        glac: "5 000 ₸",
        oftalmovet: "700 ₸",
        tuberkulin: "5 000 ₸",
        myt_loshadei: "3 000 ₸"
    };

    // Беттегі барлық [data-price] элементтеріне бағаларды автоматты түрде салу
    document.querySelectorAll('[data-price]').forEach(el => {
        const productKey = el.getAttribute('data-price');
        if (productPrices[productKey]) {
            el.textContent = productPrices[productKey];
        }
    });
    /* =====================================================
   NEWS MODAL (Жаңалықтар модальды терезесі)
===================================================== */
    const newsData = {
        news_1: {
            date: "20.09.2026",
            image: "images/news-1.jpg",
            titleKey: "news_1_title",
            bodyKey: "news_1_body"
        },
        news_2: {
            date: "10.09.2026",
            image: "images/newapparates.png",
            titleKey: "news_2_title",
            bodyKey: "news_2_body"
        },
        news_3: {
            date: "01.09.2026",
            image: "images/oxytetravet.jpg",
            titleKey: "news_3_title",
            bodyKey: "news_3_body"
        }
    };

    const newsModal = document.getElementById("newsModal");
    const closeNewsBtn = document.getElementById("closeNewsModal");
    const closeNewsOverlay = document.getElementById("closeNewsOverlay");
    const newsModalContactBtn = document.getElementById("newsModalContactBtn");
    let activeNewsId = null;

    function renderNewsModalContent(newsId) {
        const item = newsData[newsId];
        if (!item || !translations) return;

        const lang = localStorage.getItem("selectedLang") || "kk";
        const dict = translations[lang] || translations["kk"] || translations["ru"] || {};

        const titleEl = document.getElementById("newsModalTitle");
        const dateEl = document.getElementById("newsModalDate");
        const imgEl = document.getElementById("newsModalImage");
        const bodyEl = document.getElementById("newsModalBody");

        if (titleEl) titleEl.textContent = dict[item.titleKey] || "";
        if (dateEl) dateEl.textContent = item.date;
        if (imgEl) {
            imgEl.src = item.image;
            imgEl.alt = dict[item.titleKey] || "";
        }
        if (bodyEl) bodyEl.textContent = dict[item.bodyKey] || "";
        if (newsModalContactBtn) {
            newsModalContactBtn.textContent = dict["news_modal_contact_btn"] || (lang === "kk" ? "Байланысу" : "Связаться");
        }
    }

    window.openNewsModal = function (newsId) {
        if (!newsModal || !newsData[newsId]) return;
        activeNewsId = newsId;
        renderNewsModalContent(newsId);
        newsModal.classList.add("active");
        newsModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    };

    function closeNewsModal() {
        if (!newsModal) return;
        newsModal.classList.remove("active");
        newsModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        activeNewsId = null;
    }

    closeNewsBtn?.addEventListener("click", closeNewsModal);
    closeNewsOverlay?.addEventListener("click", closeNewsModal);
    newsModalContactBtn?.addEventListener("click", closeNewsModal);

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && newsModal && newsModal.classList.contains("active")) {
            closeNewsModal();
        }
    });

    // Тіл ауысқанда ашық тұрған жаңалық модалкасының мәтінін де жаңарту
    const originalChangeLanguage = window.changeLanguage;
    window.changeLanguage = function (lang) {
        if (typeof originalChangeLanguage === "function") {
            originalChangeLanguage(lang);
        }
        if (activeNewsId && newsModal && newsModal.classList.contains("active")) {
            renderNewsModalContent(activeNewsId);
        }
    };

});