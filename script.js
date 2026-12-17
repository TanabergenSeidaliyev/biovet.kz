document.addEventListener("DOMContentLoaded", async () => {

    const WHATSAPP_PHONE = "77012184040";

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

    let activeNewsId = null;
    const newsModal = document.getElementById("newsModal");
    const aboutModal = document.getElementById("aboutModal");
    const lightboxModal = document.getElementById("lightboxModal");
    const orderModal = document.getElementById("orderModal");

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

    // Тілді ауыстыру функциясы
    window.changeLanguage = function (lang) {
        const elements = document.querySelectorAll('[data-i18n]');

        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });

        // placeholder мәтіндерін тілге сай ауыстыру
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            if (translations[lang] && translations[lang][key]) {
                element.setAttribute('placeholder', translations[lang][key]);
            }
        });

        // meta content атрибуттарын тілге сай ауыстыру
        document.querySelectorAll('[data-i18n-content]').forEach(metaEl => {
            const key = metaEl.getAttribute('data-i18n-content');
            if (translations[lang] && translations[lang][key]) {
                metaEl.setAttribute('content', translations[lang][key]);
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

        // Ашық тұрған жаңалық модалкасының мәтінін де жаңарту
        if (activeNewsId && newsModal && newsModal.classList.contains("active")) {
            renderNewsModalContent(activeNewsId);
        }
    };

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
                cb.checked = true;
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
    const openAboutBtns = document.querySelectorAll('.js-open-about-modal');
    const closeAboutBtn = document.getElementById('closeAboutModal');
    const closeAboutOverlay = document.getElementById('closeAboutOverlay');

    function closeAboutModal() {
        if (!aboutModal) return;
        aboutModal.classList.remove('active');
        aboutModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    if (aboutModal && openAboutBtns.length > 0) {
        openAboutBtns.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                aboutModal.classList.add('active');
                aboutModal.setAttribute('aria-hidden', 'false');
                document.body.style.overflow = 'hidden';
            });
        });

        closeAboutBtn?.addEventListener('click', closeAboutModal);
        closeAboutOverlay?.addEventListener('click', closeAboutModal);
    }

    /* =====================================================
       NEWS MODAL (Жаңалықтар модальды терезесі — бірнеше суретпен)
    ===================================================== */
    const newsData = {
        news_1: {
            date: "20.09.2026",
            images: [
                "images/news-5.jpg",
                "images/news-4.jpg"
            ],
            titleKey: "news_1_title",
            bodyKey: "news_1_body"
        },
        news_2: {
            date: "10.09.2026",
            images: [
                "images/news-3.jpg",
                "images/news-2.jpg",
                "images/news-1.jpg"
            ],
            titleKey: "news_2_title",
            bodyKey: "news_2_body"
        },
        news_3: {
            date: "01.09.2026",
            images: [
                "images/oxytetravet.jpg",
                "images/biovet-logo-1.jpg"
            ],
            titleKey: "news_3_title",
            bodyKey: "news_3_body"
        }
    };

    function renderNewsCardThumbnails() {
        const newsCards = document.querySelectorAll("#news .news-card");

        newsCards.forEach((card, index) => {
            const newsId = `news_${index + 1}`;
            const item = newsData[newsId];
            if (!item || !Array.isArray(item.images) || item.images.length === 0) return;

            const existingImg = card.querySelector(":scope > img");
            const existingThumbs = card.querySelector(".news-card__thumbs");
            if (existingThumbs) existingThumbs.remove();

            const thumbsContainer = document.createElement("div");
            thumbsContainer.className = "news-card__thumbs";
            thumbsContainer.setAttribute("data-count", item.images.length);

            item.images.forEach((src, imgIdx) => {
                const thumbImg = document.createElement("img");
                thumbImg.src = src;
                thumbImg.alt = `Жаңалық ${index + 1} — сурет ${imgIdx + 1}`;
                thumbImg.loading = "lazy";
                thumbsContainer.appendChild(thumbImg);
            });

            if (existingImg) {
                existingImg.replaceWith(thumbsContainer);
            } else {
                card.prepend(thumbsContainer);
            }
        });
    }

    renderNewsCardThumbnails();

    const closeNewsBtn = document.getElementById("closeNewsModal");
    const closeNewsOverlay = document.getElementById("closeNewsOverlay");
    const newsModalContactBtn = document.getElementById("newsModalContactBtn");

    function renderNewsModalContent(newsId) {
        const item = newsData[newsId];
        if (!item || !translations) return;

        const lang = localStorage.getItem("selectedLang") || "kk";
        const dict = translations[lang] || translations["kk"] || translations["ru"] || {};

        const titleEl = document.getElementById("newsModalTitle");
        const dateEl = document.getElementById("newsModalDate");
        const bodyEl = document.getElementById("newsModalBody");
        const imgElements = document.querySelectorAll("#newsModalGallery .news-modal-img");

        const titleText = dict[item.titleKey] || "";

        if (titleEl) titleEl.textContent = titleText;
        if (dateEl) dateEl.textContent = item.date;
        if (bodyEl) bodyEl.textContent = dict[item.bodyKey] || "";

        imgElements.forEach((imgEl, index) => {
            const imgSrc = item.images && item.images[index];
            if (imgSrc) {
                imgEl.src = imgSrc;
                imgEl.alt = `${titleText} — ${index + 1}`;
                imgEl.style.display = "block";
            } else {
                imgEl.removeAttribute("src");
                imgEl.style.display = "none";
            }
        });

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

    /* =====================================================
       LIGHTBOX (Модалкадағы суретті үлкейтіп көрсету)
    ===================================================== */
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const closeLightboxBtn = document.getElementById("closeLightboxModal");
    const closeLightboxOverlay = document.getElementById("closeLightboxOverlay");

    function openLightbox(src, altText) {
        if (!lightboxModal || !lightboxImage || !src) return;
        lightboxImage.src = src;
        lightboxImage.alt = altText || "";
        if (lightboxCaption) {
            lightboxCaption.textContent = altText || "";
        }
        lightboxModal.classList.add("active");
        lightboxModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
        if (!lightboxModal) return;
        lightboxModal.classList.remove("active");
        lightboxModal.setAttribute("aria-hidden", "true");
        if (lightboxImage) {
            lightboxImage.removeAttribute("src");
        }
        const isAnyModalOpen =
            (newsModal && newsModal.classList.contains("active")) ||
            (aboutModal && aboutModal.classList.contains("active")) ||
            (orderModal && orderModal.classList.contains("active"));
        if (!isAnyModalOpen) {
            document.body.style.overflow = "";
        }
    }

    document.querySelectorAll("#newsModalGallery .news-modal-img").forEach((imgEl) => {
        imgEl.style.cursor = "zoom-in";
        imgEl.addEventListener("click", (e) => {
            e.stopPropagation();
            const src = imgEl.getAttribute("src");
            if (src) {
                openLightbox(src, imgEl.getAttribute("alt"));
            }
        });
    });

    closeLightboxBtn?.addEventListener("click", closeLightbox);
    closeLightboxOverlay?.addEventListener("click", closeLightbox);

    /* =====================================================
       ORDER MODAL (Тапсырыс беру модальды терезесі)
    ===================================================== */
    const closeOrderBtn = document.getElementById("closeOrderModal");
    const closeOrderOverlay = document.getElementById("closeOrderOverlay");

    window.openOrderModal = function (productValue = "") {
        if (!orderModal) return;

        orderModal.querySelectorAll('input[name="products"]').forEach((cb) => {
            cb.checked = productValue ? cb.value === productValue : false;
        });

        orderModal.classList.add("active");
        orderModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

        const firstInput = orderModal.querySelector('input[name="name"]');
        if (firstInput) {
            setTimeout(() => firstInput.focus(), 50);
        }
    };

    function closeOrderModal() {
        if (!orderModal) return;
        orderModal.classList.remove("active");
        orderModal.setAttribute("aria-hidden", "true");

        const isAnyOtherModalOpen =
            (lightboxModal && lightboxModal.classList.contains("active")) ||
            (newsModal && newsModal.classList.contains("active")) ||
            (aboutModal && aboutModal.classList.contains("active"));

        if (!isAnyOtherModalOpen) {
            document.body.style.overflow = "";
        }
    }

    closeOrderBtn?.addEventListener("click", closeOrderModal);
    closeOrderOverlay?.addEventListener("click", closeOrderModal);

    // Escape басқанда ретімен жабу: лайтбокс -> тапсырыс модалкасы -> жаңалық модалкасы -> компания модалкасы -> мобильді мәзір
    document.addEventListener("keydown", (e) => {
        if (e.key !== "Escape") return;

        if (lightboxModal && lightboxModal.classList.contains("active")) {
            closeLightbox();
            return;
        }
        if (orderModal && orderModal.classList.contains("active")) {
            closeOrderModal();
            return;
        }
        if (newsModal && newsModal.classList.contains("active")) {
            closeNewsModal();
            return;
        }
        if (aboutModal && aboutModal.classList.contains("active")) {
            closeAboutModal();
            return;
        }
        if (mobileMenu && mobileMenu.classList.contains("active")) {
            mobileMenu.classList.remove("active");
            mobileMenuButton.textContent = "☰";
            mobileMenuButton.setAttribute("aria-expanded", "false");
        }
    });

    /* =====================================================
       REQUEST FORM  WhatsApp
    ===================================================== */
    function normalizePhone(rawPhone) {
        return String(rawPhone || "").trim();
    }

    function bindLeadForm(formEl, { closeOnSuccess = false } = {}) {
        if (!formEl) return;

        formEl.querySelectorAll('input[name="name"], input[name="phone"]').forEach((field) => {
            field.addEventListener("invalid", () => {
                const lang = localStorage.getItem("selectedLang") || "kk";
                field.setCustomValidity(
                    lang === "kk" ? "Бұл өрісті толтырыңыз." : "Заполните это поле."
                );
            });
            field.addEventListener("input", () => {
                field.setCustomValidity("");
            });
        });

        formEl.addEventListener("submit", (event) => {
            event.preventDefault();

            const currentLang = localStorage.getItem("selectedLang") || "kk";

            const formData = new FormData(formEl);
            const name = String(formData.get("name") || "").trim();
            const phone = normalizePhone(formData.get("phone"));
            const message = String(formData.get("message") || "").trim();

            const selectedProducts = Array.from(
                formEl.querySelectorAll('input[name="products"]:checked')
            ).map((cb) => {
                const labelText = cb.closest("label")?.textContent?.trim();
                return labelText || cb.value;
            });

            if (!name || !phone) {
                alert(
                    currentLang === "kk"
                        ? "Атыңыз бен телефон нөміріңізді толтырыңыз."
                        : "Пожалуйста, укажите ваше имя и номер телефона."
                );
                return;
            }

            const noneText = currentLang === "kk" ? "Көрсетілмеген" : "Не указано";
            const noMsgText = currentLang === "kk" ? "Жоқ" : "Нет";
            const productsStr = selectedProducts.length > 0 ? selectedProducts.join(", ") : noneText;

            const text = currentLang === "kk"
                ? `Сәлеметсіз бе! Сайттан жаңа өтінім (БиоВет):\n\n` +
                `Аты-жөні: ${name}\n` +
                `Телефон: ${phone}\n` +
                `Таңдаған өнім(дер): ${productsStr}\n` +
                `Хабарлама: ${message || noMsgText}`
                : `Здравствуйте! Новая заявка с сайта (БиоВет):\n\n` +
                `Имя: ${name}\n` +
                `Телефон: ${phone}\n` +
                `Выбранный продукт(ы): ${productsStr}\n` +
                `Сообщение: ${message || noMsgText}`;

            const waUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
            window.open(waUrl, "_blank", "noopener,noreferrer");

            formEl.reset();
            formEl.querySelectorAll('input[name="products"]').forEach((cb) => (cb.checked = false));
            if (closeOnSuccess) closeOrderModal();
        });
    }

    bindLeadForm(document.getElementById("requestForm"), { closeOnSuccess: false });
    bindLeadForm(document.getElementById("modalRequestForm"), { closeOnSuccess: true });

    /* =====================================================
       БАҒАЛАРДЫ БІРЫҢҒАЙ БАСҚАРУ
    ===================================================== */
    const productPrices = {
        ivomek: "1 000 ₸",
        ivergel: "1 200 ₸",
        ketozol: "1 500 ₸",
        levotetrin: "1 500 ₸",
        fenazol: "700 ₸",
        glac: "3 000 ₸",
        oftalmovet: "700 ₸",
        tuberkulin: "5 000 ₸",
        myt_loshadei: "3 000 ₸"
    };

        document.querySelectorAll('[data-price]').forEach((el) => {
            const productKey = el.getAttribute('data-price');
            if (productPrices[productKey]) {
                el.textContent = productPrices[productKey];
            }
        });
    

});

document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('carouselTrack');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    const dotsContainer = document.getElementById('carouselDots');
    const carousel = document.getElementById('miniCarousel');

    if (!track || !prevBtn || !nextBtn || !dotsContainer) return;

    const originalSlides = Array.from(track.querySelectorAll('.mini-carousel__slide'));
    const totalSlides = originalSlides.length;

    if (totalSlides === 0) return;

    // Шексіз цикл үшін бірінші және соңғы слайдтың көшірмесін жасау
    const firstClone = originalSlides[0].cloneNode(true);
    const lastClone = originalSlides[totalSlides - 1].cloneNode(true);

    track.appendChild(firstClone);
    track.insertBefore(lastClone, originalSlides[0]);

    let currentIndex = 1; // Клоннан кейінгі нақты 1-слайдтан бастаймыз
    let isTransitioning = false;
    let autoPlayTimer;

    // Нүктелерді тек нақты слайдтар санына қарай жасау
    originalSlides.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'mini-carousel__dot' + (idx === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Слайд ${idx + 1}`);
        dot.addEventListener('click', () => {
            if (isTransitioning) return;
            currentIndex = idx + 1;
            moveToSlide();
            resetAutoPlay();
        });
        dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.mini-carousel__dot');

    // Бастапқы қалыпқа келтіру (анимациясыз)
    track.style.transition = 'none';
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    function updateDots() {
        let dotIndex = currentIndex - 1;
        if (currentIndex === 0) dotIndex = totalSlides - 1;
        if (currentIndex === totalSlides + 1) dotIndex = 0;

        dots.forEach((dot, idx) => {
            dot.classList.toggle('active', idx === dotIndex);
        });
    }

    function moveToSlide() {
        isTransitioning = true;
        track.style.transition = 'transform 0.45s ease-in-out';
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        updateDots();
    }

    // Анимация біткенде клоннан нақты слайдқа білдірмей ауысу
    track.addEventListener('transitionend', () => {
        isTransitioning = false;
        if (currentIndex === totalSlides + 1) {
            track.style.transition = 'none';
            currentIndex = 1;
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
        } else if (currentIndex === 0) {
            track.style.transition = 'none';
            currentIndex = totalSlides;
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
        }
    });

    nextBtn.addEventListener('click', () => {
        if (isTransitioning) return;
        currentIndex++;
        moveToSlide();
        resetAutoPlay();
    });

    prevBtn.addEventListener('click', () => {
        if (isTransitioning) return;
        currentIndex--;
        moveToSlide();
        resetAutoPlay();
    });

    function startAutoPlay() {
        autoPlayTimer = setInterval(() => {
            if (isTransitioning) return;
            currentIndex++;
            moveToSlide();
        }, 10000); // 10 секунд сайын ауысады
    }

    function resetAutoPlay() {
        clearInterval(autoPlayTimer);
        startAutoPlay();
    }

    carousel.addEventListener('mouseenter', () => clearInterval(autoPlayTimer));
    carousel.addEventListener('mouseleave', startAutoPlay);

    startAutoPlay();

    // =========================
    // LIGHTBOX (суретті үлкейтіп ашу)
    // =========================
    const lightbox = document.getElementById('galleryLightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    if (lightbox && lightboxImg) {
        const allImages = originalSlides.map((slide) => slide.querySelector('img'));
        let lightboxIndex = 0;

        function openLightbox(index) {
            lightboxIndex = (index + allImages.length) % allImages.length;
            const img = allImages[lightboxIndex];
            if (!img) return;
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt || '';
            lightbox.classList.add('is-open');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden'; // Артқы бет жылжымай тұруы үшін
            clearInterval(autoPlayTimer);
        }

        function closeLightbox() {
            lightbox.classList.remove('is-open');
            lightbox.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            startAutoPlay();
        }

        // Клондалған суреттерді қосқанда барлық слайдтарға click қосу
        track.addEventListener('click', (e) => {
            const clickedImg = e.target.closest('.mini-carousel__slide img');
            if (!clickedImg) return;
            const src = clickedImg.getAttribute('src');
            const foundIndex = allImages.findIndex((img) => img && img.getAttribute('src') === src);
            if (foundIndex !== -1) {
                openLightbox(foundIndex);
            }
        });

        lightboxClose?.addEventListener('click', closeLightbox);
        lightboxPrev?.addEventListener('click', () => openLightbox(lightboxIndex - 1));
        lightboxNext?.addEventListener('click', () => openLightbox(lightboxIndex + 1));

        // Сыртқы қара фонды басқанда жабу
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        // Пернетақта арқылы басқару
        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('is-open')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') openLightbox(lightboxIndex + 1);
            if (e.key === 'ArrowLeft') openLightbox(lightboxIndex - 1);
        });
    }
    // =========================
    // ТЕЛЕФОНМЕН СЫРҒЫТУ (TOUCH SWIPE)
    // =========================
    let touchStartX = 0;
    let touchStartY = 0;
    let isSwiping = false;
    const swipeThreshold = 45; // Сырғыту сезімталдығы (px)

    track.addEventListener(
        'touchstart',
        (e) => {
            if (isTransitioning || e.touches.length !== 1) return;
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
            isSwiping = true;
            clearInterval(autoPlayTimer);
        },
        { passive: true }
    );

    track.addEventListener(
        'touchend',
        (e) => {
            if (!isSwiping || e.changedTouches.length !== 1) return;
            isSwiping = false;

            const deltaX = e.changedTouches[0].clientX - touchStartX;
            const deltaY = e.changedTouches[0].clientY - touchStartY;

            // Тік скроллдан ажырату үшін көлденең қозғалыс басым болуы керек
            if (Math.abs(deltaX) > swipeThreshold && Math.abs(deltaX) > Math.abs(deltaY)) {
                if (deltaX < 0) {
                    currentIndex++;
                } else {
                    currentIndex--;
                }
                moveToSlide();
            }

            resetAutoPlay();
        },
        { passive: true }
    );
});

