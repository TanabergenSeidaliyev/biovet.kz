document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       TRANSLATIONS (Тілдер сөздігі)
    ===================================================== */
    const translations = {
        kk: {
            meta_title: "ЖШС ҒӨО «БиоВет»",
            logo_subtitle: "Сапа. Сенімділік. Даму.",
            nav_home: "Басты бет",
            nav_about: "Компания туралы",
            nav_products: "Өнімдер",
            nav_production: "Өндіріс",
            nav_certificates: "Сертификаттар",
            nav_news: "Жаңалықтар",
            nav_contacts: "Байланыс",
            header_btn: "Өтінім қалдыру",

            hero_subtitle: "ӨНДІРІСТІК КОМПАНИЯ",
            hero_title: "Жануарлардың денсаулығына арналған заманауи өндіріс",
            hero_desc: "Біз жоғары стандарттарға сай келетін және клиенттерімізге өз ісін дамытуға көмектесетін сапалы өнімдер шығарамыз.",
            hero_btn_prod: "Өнімдермен танысу",
            hero_btn_about: "Компания туралы көбірек білу",

            adv_1_title: "Жоғары сапа",
            adv_1_desc: "Өндірістің барлық кезеңінде қатаң бақылау.",
            adv_2_title: "Заманауи жабдықтар",
            adv_2_desc: "Озық технологиялар мен тексерілген шешімдерді қолданамыз.",
            adv_3_title: "Уақтылы жеткізу",
            adv_3_desc: "Тапсырыстарды жедел өңдеу және сенімді логистика.",
            adv_4_title: "Жеке көзқарас",
            adv_4_desc: "Әрбір клиентті бағалап, тиімді шешімдер ұсынамыз.",

            prod_section_sub: "БІЗДІҢ ӨНІМДЕР",
            prod_section_title: "Өнім түрлері",
            prod_section_desc: "Әртүрлі салаларға арналған өнімдердің кең ассортиментін ұсынамыз.",
            see_all: "Барлығын көру →",
            details: "Толығырақ →",

            p1_title: "Ивомек",
            p1_desc: "Паразиттерге қарсы препарат.",
            p2_title: "Ивергель",
            p2_desc: "Жылқыларға арналған ауыз арқылы қабылданатын паразиттерге қарсы препарат.",
            p3_title: "Кетозол",
            p3_desc: "Кетопрофен негізіндегі қабынуға қарсы және ауырсынуды басатын дәрі.",
            p4_title: "Левотетрин",
            p4_desc: "Бактериялық инфекциялар кезінде жануарларды емдеу үшін қолданылады.",
            p5_title: "Феназол",
            p5_desc: "«Феназол» — жануарлардағы құрттарды емдеу және алдын алу үшін ветеринарлық препарат.",
            p6_title: "Глак",
            p6_desc: "«Феназол» — жануарлардағы құрттарды емдеу және алдын алу үшін ветеринарлық препарат.",
            p7_title: "Офтальмовет",
            p7_desc: "«Феназол» — жануарлардағы құрттарды емдеу және алдын алу үшін ветеринарлық препарат.",

            about_sub: "КОМПАНИЯ ТУРАЛЫ",
            about_title: "Сенім артылған өндіріс",
            about_text1: "ЖШС ҒӨО «БиоВет» — сапалы өнім шығаруға маманданған заманауи өндірістік кәсіпорын.",
            about_text2: "Біз клиенттерімізге тиімді шешімдер ұсыну үшін өндірісті үнемі дамытып, жаңа технологияларды енгізуге тырысамыз.",
            stat_1: "нарықтағы жыл",
            stat_2: "риза болған клиенттер",
            stat_3: "өнім аталымдары",
            about_btn: "Компания туралы толығырақ",

            cert_sub: "ҚҰЖАТТАМА",
            cert_title: "Сертификаттар",
            cert_desc: "Өнімдеріміздің сапасын растайтын құжаттар.",
            cert_1: "№1 Сапа сертификаты",
            cert_2: "№2 Сәйкестік сертификаты",
            cert_3: "Сәйкестік декларациясы",

            news_sub: "ЖАҢАЛЫҚТАР",
            news_title: "Компания жаңалықтары",
            all_news: "Барлық жаңалықтар →",
            news_1_title: "Өндірістік қуаттылықты кеңейту",
            news_2_title: "Өндірістегі жаңа жабдықтар",
            news_3_title: "Каталогтағы жаңа өнімдер",
            read_more: "Толығырақ оқу →",

            req_sub: "БІЗБЕН БАЙЛАНЫСЫҢЫЗ",
            req_title: "Сұрақтарыңыз қалды ма?",
            req_desc: "Өтінім қалдырыңыз, біздің маман кеңес беру үшін сізбен хабарласады.",
            req_btn: "Өтінім қалдыру →",

            cont_sub: "БАЙЛАНЫС",
            cont_title: "Бізбен хабарласыңыз",
            cont_phone: "Телефон",
            cont_address_label: "Мекенжай",
            cont_address_val: "Қазақстан, Алматы қ., Алмалы ауд., Қарасай батыр көшесі 191, «А» литері",

            form_name: "Сіздің атыңыз",
            form_phone: "Телефон",
            form_prod: "Қызықтырған өнім",
            form_prod_def: "Өнімді таңдаңыз",
            form_msg: "Хабарлама",
            form_submit: "Өтінімді жіберу",

            footer_about: "Сапа деңгейі жоғары заманауи өндірістік кәсіпорын.",
            footer_col1_title: "Компания",
            footer_col2_title: "Өнімдер",
            footer_col3_title: "Байланыс",
            footer_rights: "Барлық құқықтар қорғалған.",
            footer_policy: "Құпиялылық саясаты"
        },
        ru: {
            meta_title: "ТОО НПЦ «БиоВет»",
            logo_subtitle: "Качество. Надёжность. Развитие.",
            nav_home: "Главная",
            nav_about: "О компании",
            nav_products: "Продукция",
            nav_production: "Производство",
            nav_certificates: "Сертификаты",
            nav_news: "Новости",
            nav_contacts: "Контакты",
            header_btn: "Оставить заявку",

            hero_subtitle: "ПРОИЗВОДСТВЕННАЯ КОМПАНИЯ",
            hero_title: "Современное производство для здоровия животных",
            hero_desc: "Мы производим качественную продукцию, которая отвечает высоким стандартам и помогает нашим клиентам развивать своё дело.",
            hero_btn_prod: "Ознакомиться с продукцией",
            hero_btn_about: "Узнать больше о компании",

            adv_1_title: "Высокое качество",
            adv_1_desc: "Контроль на всех этапах производства.",
            adv_2_title: "Современное оборудование",
            adv_2_desc: "Используем передовые технологии и проверенные решения.",
            adv_3_title: "Своевременные поставки",
            adv_3_desc: "Оперативная обработка заказов и надёжная логистика.",
            adv_4_title: "Индивидуальный подход",
            adv_4_desc: "Мы ценим каждого клиента и предлагаем подходящие решения.",

            prod_section_sub: "НАША ПРОДУКЦИЯ",
            prod_section_title: "Наши продукты",
            prod_section_desc: "Мы предлагаем широкий ассортимент продукции для различных сфер применения.",
            see_all: "Смотреть все →",
            details: "Подробнее →",

            p1_title: "Ивомек",
            p1_desc: "Противопаразитарний препарат.",
            p2_title: "Ивергель",
            p2_desc: "Пероральный противопаразитарный препарат для лошадей.",
            p3_title: "Кетозол",
            p3_desc: "противовоспалительное средство (НПВП) на основе кетопрофена, обладающее выраженным обезболивающим, противовоспалительным и жаропонижающим действием.",
            p4_title: "Левотетрин",
            p4_desc: "Левотетрин применяют для лечения животных при бактериальных инфекциях.",
            p5_title: "Феназол",
            p5_desc: "«Феназол» — это ветеринарный антигельминтный препарат, который применяется для лечения и профилактики круглых и ленточных червей у животных (чаще всего у собак)",
            p6_title: "Глак",
            p6_desc: "«Феназол» — это ветеринарный антигельминтный препарат, который применяется для лечения и профилактики круглых и ленточных червей у животных (чаще всего у собак)",
            p7_title: "Офтальмовет",
            p7_desc: "«Феназол» — это ветеринарный антигельминтный препарат, который применяется для лечения и профилактики круглых и ленточных червей у животных (чаще всего у собак)",

            about_sub: "О КОМПАНИИ",
            about_title: "Производство, которому доверяют",
            about_text1: "ТОО НПЦ «БиоВет» — современное производственное предприятие, специализирующееся на выпуске качественной продукции.",
            about_text2: "Мы стремимся постоянно развивать производство и внедрять новые технологии, чтобы предлагать нашим клиентам эффективные решения.",
            stat_1: "лет на рынке",
            stat_2: "довольных клиентов",
            stat_3: "наименований продукции",
            about_btn: "Подробнее о компании",

            cert_sub: "ДОКУМЕНТАЦИЯ",
            cert_title: "Сертификаты",
            cert_desc: "Документы подтверждающие качество нашей продукции.",
            cert_1: "Сертификат качества №1",
            cert_2: "Сертификат соответствия №2",
            cert_3: "Декларация соответствия",

            news_sub: "НОВОСТИ",
            news_title: "Новости компании",
            all_news: "Все новости →",
            news_1_title: "Расширение производственных мощностей",
            news_2_title: "Новое оборудование на производстве",
            news_3_title: "Новые продукты в каталоге",
            read_more: "Читать далее →",

            req_sub: "СВЯЖИТЕСЬ С НАМИ",
            req_title: "Остались вопросы?",
            req_desc: "Оставьте заявку, и наш специалист свяжется с вами для консультации.",
            req_btn: "Оставить заявку →",

            cont_sub: "КОНТАКТЫ",
            cont_title: "Свяжитесь с нами",
            cont_phone: "Телефон",
            cont_address_label: "Адрес",
            cont_address_val: "Казахстан, г. Алматы, Алмалинский р/н, ул. Карасай Батыра 191 литер «А»",

            form_name: "Ваше имя",
            form_phone: "Телефон",
            form_prod: "Интересующий продукт",
            form_prod_def: "Выберите продукт",
            form_msg: "Сообщение",
            form_submit: "Отправить заявку",

            footer_about: "Современное производственное предприятие с высоким уровнем качества.",
            footer_col1_title: "Компания",
            footer_col2_title: "Продукция",
            footer_col3_title: "Контакты",
            footer_rights: "Все права защищены.",
            footer_policy: "Политика конфиденциальности"
        }
    };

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
       REQUEST FORM
    =====================================================*/ 
    const requestForm = document.getElementById("requestForm");

    if (requestForm) {
        requestForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const formData = new FormData(requestForm);
            const name = formData.get("name");
            const phone = formData.get("phone");
            const product = formData.get("product");
            const message = formData.get("message");

            console.log("Новая заявка:", { name, phone, product, message });

            const currentLang = localStorage.getItem('selectedLang') || 'kk';
            if (currentLang === 'kk') {
                alert("Рахмет! Өтініміңіз сәтті жіберілді.");
            } else {
                alert("Спасибо! Ваша заявка отправлена.");
            }

            requestForm.reset();
        });
    }

});
