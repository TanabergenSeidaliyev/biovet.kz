
```[cite: 8]

---

### 3. `style.css`

```css
/* =========================================================
   RESET
========================================================= */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: Arial, Helvetica, sans-serif;
    color: #102a43;
    background: #ffffff;
    line-height: 1.6;
}

a {
    color: inherit;
    text-decoration: none;
}

img {
    display: block;
    width: 100%;
    height: auto;
}

button,
input,
textarea,
select {
    font: inherit;
}


/* =========================================================
   VARIABLES
========================================================= */

:root {
    --primary: #0785d1;
    --primary-dark: #056aa8;

    --success: #16a34a;
    --success-dark: #15803d;

    --dark: #102a43;
    --dark-2: #173b57;

    --text: #526575;
    --light-text: #7b8a97;

    --white: #ffffff;
    --light: #f5f8fa;
    --border: #e3e9ee;

    --container: 1350px;

    --radius: 8px;
    --transition: 0.25s ease;
}


/* =========================================================
   GENERAL
========================================================= */

.container {
    width: min(100% - 80px, var(--container));
    margin: 0 auto;
}

.section {
    padding: 100px 0;
}

.section-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 40px;
    margin-bottom: 50px;
}

.section-header--center {
    display: block;
    text-align: center;
    max-width: 800px;
    margin-left: auto;
    margin-right: auto;
}

.section-header__subtitle {
    display: block;
    margin-bottom: 10px;

    color: var(--primary);

    font-size: 13px;
    font-weight: 700;
    letter-spacing: 1.5px;
    text-transform: uppercase;
}

.section-header h2 {
    margin-bottom: 15px;

    color: var(--dark);

    font-size: 42px;
    line-height: 1.15;
}

.section-header p {
    max-width: 650px;

    color: var(--text);
    font-size: 17px;
}

.section-header__link {
    flex-shrink: 0;

    color: var(--primary);
    font-weight: 700;

    transition: var(--transition);
}

.section-header__link:hover {
    color: var(--primary-dark);
}


/* =========================================================
   BUTTONS
========================================================= */

.button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 12px;

    min-height: 52px;
    padding: 0 28px;

    border-radius: 30px;

    font-size: 15px;
    font-weight: 700;

    cursor: pointer;

    transition:
        background var(--transition),
        color var(--transition),
        border-color var(--transition),
        transform var(--transition);
}

.button:hover {
    transform: translateY(-2px);
}

.button--primary {
    color: var(--white);
    background: var(--primary);
}

.button--primary:hover {
    background: var(--primary-dark);
}

.button--whatsapp {
    color: var(--white);
    background: var(--success);
}

.button--whatsapp:hover {
    background: var(--success-dark);
}

.button--outline {
    color: var(--white);
    border: 1px solid rgba(255, 255, 255, 0.7);
    background: transparent;
}

.button--outline:hover {
    background: rgba(255, 255, 255, 0.1);
}


/* =========================================================
   HEADER
========================================================= */

.header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    width: 100%;
    z-index: 1000;

    height: 78px;

    background: var(--white);
    border-bottom: 1px solid var(--border);
}

.header__inner {
    height: 100%;

    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 30px;
}

.header__controls {
    display: flex;
    align-items: center;
    gap: 15px;
}


/* Logo */

.logo {
    display: flex;
    align-items: center;
    gap: 14px;

    flex-shrink: 0;
}

.logo__icon {
    width: 80px;
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.logo__text {
    display: flex;
    flex-direction: column;
}

.logo__text strong {
    color: var(--dark);

    font-size: 19px;
    line-height: 1.1;
}

.logo__text span {
    margin-top: 4px;

    color: var(--light-text);

    font-size: 10px;
}


/* Navigation */

.navigation {
    display: flex;
    align-items: center;
    gap: 28px;

    height: 100%;
}

.navigation__link {
    position: relative;

    display: flex;
    align-items: center;

    height: 100%;

    color: var(--dark);

    font-size: 14px;
    font-weight: 500;

    transition: var(--transition);
}

.navigation__link:hover {
    color: var(--primary);
}

.navigation__link.active {
    color: var(--primary);
}

.navigation__link.active::after {
    content: "";

    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;

    height: 3px;

    background: var(--primary);
}


/* Header button */

.header__button {
    display: flex;
    align-items: center;
    justify-content: center;

    min-width: 178px;
    height: 44px;

    padding: 0 24px;

    color: var(--white);
    background: var(--primary);

    border-radius: 25px;

    font-size: 14px;
    font-weight: 700;

    transition: var(--transition);
}

.header__button:hover {
    background: var(--primary-dark);
}


/* Mobile button */

.mobile-menu-button {
    display: none;

    border: 0;
    background: none;

    color: var(--dark);

    font-size: 28px;

    cursor: pointer;
}


/* =========================================================
   MOBILE MENU
========================================================= */

.mobile-menu {
    display: none;

    position: fixed;
    z-index: 1001;

    top: 78px;
    left: 0;
    width: 100%;
    right: 0;

    max-height: calc(100vh - 78px);
    overflow-y: auto;

    padding: 20px;

    background: var(--white);

    border-bottom: 1px solid var(--border);

    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

.mobile-menu a {
    display: block;

    padding: 13px 5px;

    color: var(--dark);

    border-bottom: 1px solid var(--border);

    font-size: 15px;
}

.mobile-menu__button {
    margin-top: 15px;

    text-align: center;

    color: var(--white) !important;
    background: var(--primary);

    border-radius: 25px;
}

.mobile-menu.active {
    display: block;
}

/* Тіл ауыстырғыш батырмалар стилі */
.lang-switcher {
    display: flex;
    gap: 4px;
    background: var(--light);
    padding: 3px;
    border-radius: 20px;
    border: 1px solid var(--border);
}

.lang-switcher button {
    background: transparent;
    border: none;
    padding: 5px 10px;
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
    border-radius: 15px;
    color: var(--text);
    transition: var(--transition);
}

.lang-switcher button.active {
    background: var(--primary);
    color: var(--white);
}


/* =========================================================
   HERO
========================================================= */

.hero {
    position: relative;

    min-height: 570px;

    display: flex;
    align-items: center;
    background-size: cover;
    background-position: center;
}

.hero__background {
    position: absolute;
    inset: 0;

    width: 100%;
    height: 100%;

    object-fit: cover;
    object-position: center;

    z-index: 0;
}

.hero__overlay {
    position: absolute;
    inset: 0;
    z-index: 1;
    background:
        linear-gradient(90deg,
            rgba(5, 24, 39, 0.75) 0%,
            rgba(5, 24, 39, 0.55) 42%,
            rgba(5, 24, 39, 0.10) 100%);
}

.hero__content {
    position: relative;
    z-index: 2;
}

.hero__text {
    max-width: 650px;
}

.hero__subtitle {
    display: block;

    margin-bottom: 18px;

    color: #8ed5ff;

    font-size: 13px;
    font-weight: 700;
    letter-spacing: 2px;
}

.hero h1 {
    margin-bottom: 24px;

    color: var(--white);

    font-size: clamp(44px, 5vw, 70px);
    line-height: 1.05;
    font-weight: 700;
}

.hero p {
    max-width: 590px;

    margin-bottom: 35px;

    color: rgba(255, 255, 255, 0.88);

    font-size: 18px;
    line-height: 1.7;
}

.hero__buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
}


/* =========================================================
   ADVANTAGES
========================================================= */

.advantages {
    background: var(--white);
    border-bottom: 1px solid var(--border);
}

.advantages__grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
}

.advantage {
    display: flex;
    gap: 18px;

    min-height: 145px;

    padding: 38px 30px;

    border-right: 1px solid var(--border);
}

.advantage:first-child {
    padding-left: 0;
}

.advantage:last-child {
    border-right: 0;
}

.advantage__icon {
    flex-shrink: 0;

    width: 48px;
    height: 48px;

    display: flex;
    align-items: center;
    justify-content: center;

    color: var(--primary);

    font-size: 27px;
}

.advantage h3 {
    margin-bottom: 8px;

    color: var(--dark);

    font-size: 16px;
}

.advantage p {
    color: var(--text);

    font-size: 14px;
    line-height: 1.6;
}


/* =========================================================
   PRODUCTS
========================================================= */

.products {
    background: var(--light);
}

.products__grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 25px;
}

.product-card {
    display: flex;
    flex-direction: column;
    background: var(--white);
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
    border: 1px solid #edf2f7;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    height: 100%;
}

.product-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.1);
}

.product-card__image {
    position: relative;
    width: 100%;
    height: 220px;
    background-color: #f8fafc;
    overflow: hidden;
}

.product-card__image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
}

.product-card:hover .product-card__image img {
    transform: scale(1.05);
}

.product-card__badge {
    position: absolute;
    top: 12px;
    left: 12px;
    background: rgba(16, 185, 129, 0.9);
    color: var(--white);
    font-size: 11px;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 20px;
    backdrop-filter: blur(4px);
    z-index: 2;
}

.product-card__content {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    padding: 20px;
}

.product-card__title {
    font-size: 18px;
    font-weight: 700;
    color: #1e293b;
    margin: 0 0 8px 0;
    line-height: 1.3;
}

.product-card__desc {
    font-size: 14px;
    color: #64748b;
    line-height: 1.5;
    margin: 0 0 12px 0;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.product-card__link {
    font-size: 14px;
    font-weight: 600;
    color: #0284c7;
    text-decoration: none;
    margin-bottom: 16px;
    display: inline-block;
    transition: color 0.2s;
}

.product-card__link:hover {
    color: #0369a1;
    text-decoration: underline;
}

.product-card__footer {
    margin-top: auto;
    padding-top: 14px;
    border-top: 1px solid #f1f5f9;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
}

.product-card__price {
    display: flex;
    flex-direction: column;
}

.price-header {
    display: flex;
    align-items: baseline;
    gap: 4px;
    margin-bottom: 2px;
}

.price-info {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
}

.price-label {
    font-size: 11px;
    color: #94a3b8;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    font-weight: 700;
}

.price-unit {
    font-size: 11px;
    color: #64748b;
    font-weight: 500;
}

.price-value {
    font-size: 18px;
    font-weight: 800;
    color: #0f172a;
    display: block;
}

.product-card__btn {
    padding: 10px 18px;
    border-radius: 10px;
    font-weight: 600;
    font-size: 14px;
    text-align: center;
    text-decoration: none;
    background-color: var(--success);
    color: var(--white);
    transition: background-color 0.2s ease, transform 0.1s ease;
    border: none;
    cursor: pointer;
}

.product-card__btn:hover {
    background-color: var(--success-dark);
}

.product-card__btn:active {
    transform: scale(0.97);
}


/* =========================================================
   PRODUCT DETAIL PAGE (ivomek.html)
========================================================= */

.product-page {
    padding-top: 120px;
    padding-bottom: 80px;
    background: var(--light);
}

.breadcrumbs {
    margin-bottom: 25px;
    font-size: 14px;
    color: var(--light-text);
}

.breadcrumbs a {
    color: var(--primary);
    font-weight: 600;
}

.breadcrumbs a:hover {
    color: var(--primary-dark);
    text-decoration: underline;
}

.breadcrumbs span {
    margin: 0 8px;
}

.product-single {
    background: var(--white);
    padding: 36px;
    border-radius: var(--radius);
    box-shadow: 0 10px 30px rgba(16, 42, 67, 0.06);
    border: 1px solid var(--border);
}

.product-single__top {
    display: grid;
    grid-template-columns: minmax(280px, 420px) 1fr;
    gap: 40px;
    align-items: start;
}

.product-single__media {
    display: flex;
    flex-direction: column;
    gap: 18px;
}

.product-single__image {
    position: relative;
    border-radius: var(--radius);
    overflow: hidden;
    background: var(--light);
    border: 1px solid var(--border);
    max-height: 360px;
}

.product-single__image .product-card__badge {
    position: absolute;
    top: 14px;
    left: 14px;
}

.product-single__image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.product-price-box {
    background: var(--light);
    padding: 16px 20px;
    border-radius: var(--radius);
    border: 1px solid var(--border);
    width: 100%;
}

.product-price-box__header {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 4px;
}

.product-price-box__label {
    font-size: 12px;
    color: var(--light-text);
    text-transform: uppercase;
    font-weight: 700;
    letter-spacing: 0.6px;
}

.product-price-box__unit {
    font-size: 12px;
    color: var(--text);
}

.product-price-box__value {
    font-size: 28px;
    font-weight: 800;
    color: var(--dark);
}

.product-single__summary {
    display: flex;
    flex-direction: column;
}

.product-single__category {
    margin-bottom: 8px;
}

.product-single__title {
    font-size: 36px;
    line-height: 1.15;
    margin-bottom: 22px;
    color: var(--dark);
}

.product-benefits {
    margin-bottom: 28px;
}

.product-benefits__title {
    font-size: 17px;
    margin-bottom: 10px;
    color: var(--dark);
}

.product-benefits__list {
    color: var(--text);
    padding-left: 20px;
    line-height: 1.8;
    font-size: 15px;
    list-style-type: disc;
}

.product-single__actions {
    display: flex;
    gap: 15px;
    flex-wrap: wrap;
}

.product-single__btn-order {
    background-color: var(--success);
    color: var(--white);
}

.product-single__btn-order:hover {
    background-color: var(--success-dark);
    color: var(--white);
}

.product-page .button--outline {
    color: var(--dark);
    border-color: var(--border);
    background: var(--white);
}

.product-page .button--outline:hover {
    background: var(--light);
}

.product-single__full-desc {
    width: 100%;
    margin-top: 32px;
    padding-top: 28px;
    border-top: 1px solid var(--border);
}

.product-single__desc-title {
    font-size: 20px;
    margin-bottom: 12px;
    color: var(--dark);
}

.product-single__desc {
    width: 100%;
    max-width: none;
    color: var(--text);
    line-height: 1.75;
    font-size: 15px;
    white-space: pre-line;
}


/* =========================================================
   ABOUT
========================================================= */

.about {
    background: var(--white);
}

.about__grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 70px;

    align-items: center;
}

.about__image {
    overflow: hidden;

    border-radius: 8px;
}

.about__image img {
    height: 100%;
    width: 100%;
    object-fit: contain;
    display: block;
}

.about__content h2 {
    margin-bottom: 25px;

    color: var(--dark);

    font-size: 44px;
    line-height: 1.15;
}

.about__content>p {
    margin-bottom: 15px;

    color: var(--text);

    font-size: 16px;
}

.about__stats {
    display: flex;

    margin: 35px 0;

    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
}

.stat {
    flex: 1;

    padding: 22px 15px;

    border-right: 1px solid var(--border);
}

.stat:last-child {
    border-right: 0;
}

.stat strong {
    display: block;

    margin-bottom: 3px;

    color: var(--primary);

    font-size: 32px;
}

.stat span {
    color: var(--text);

    font-size: 13px;
}


/* =========================================================
   PRODUCTION
========================================================= */

.production {
    background: var(--light);
}

.production__grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
}

.production-card {
    overflow: hidden;

    background: var(--white);

    border-radius: var(--radius);
}

.production-card img {
    height: 280px;

    object-fit: cover;
}

.production-card h3 {
    padding: 22px 25px;

    color: var(--dark);

    font-size: 19px;
}

.product-card__btn,
.product-single__btn-order {
    border: none;
    outline: none;
}

.product-card__btn:focus-visible,
.product-single__btn-order:focus-visible {
    outline: 2px solid var(--primary);
    outline-offset: 2px;
}

/* =========================================================
   CERTIFICATES
========================================================= */

.certificates {
    background: var(--white);
}

.certificates__grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}

.certificate {
    display: flex;
    align-items: center;
    gap: 18px;

    padding: 25px;

    border: 1px solid var(--border);
    border-radius: var(--radius);

    transition: var(--transition);
}

.certificate:hover {
    border-color: var(--primary);

    box-shadow: 0 10px 30px rgba(16, 42, 67, 0.08);
}

.certificate__icon {
    width: 50px;
    height: 50px;

    display: flex;
    align-items: center;
    justify-content: center;

    flex-shrink: 0;

    background: #eaf6fd;

    border-radius: 8px;

    font-size: 23px;
}

.certificate span {
    color: var(--dark);

    font-size: 15px;
    font-weight: 600;
}


/* =========================================================
   NEWS
========================================================= */

.news {
    background: var(--light);
}

.news__grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
}

.news-card {
    overflow: hidden;

    background: var(--white);

    border-radius: var(--radius);

    border: 1px solid var(--border);
}

.news-card>img {
    height: 230px;

    object-fit: cover;
}

.news-card__content {
    padding: 25px;
}

.news-card time {
    color: var(--primary);

    font-size: 13px;
}

.news-card h3 {
    margin: 10px 0 18px;

    color: var(--dark);

    font-size: 20px;
    line-height: 1.3;
}

.news-card a {
    color: var(--primary);

    font-size: 14px;
    font-weight: 700;
}

.news-card__thumbs {
    display: grid;
    gap: 4px;
    height: 230px;
    width: 100%;
    overflow: hidden;
    background: var(--light);
    padding: 4px;
}

.news-card__thumbs[data-count="1"] {
    grid-template-columns: 1fr;
}

.news-card__thumbs[data-count="2"] {
    grid-template-columns: repeat(2, 1fr);
}

.news-card__thumbs[data-count="3"] {
    grid-template-columns: repeat(3, 1fr);
}

.news-card__thumbs img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 6px;
}


/* =========================================================
   REQUEST CTA
========================================================= */

.request {
    position: relative;

    padding: 70px 0;

    background:
        linear-gradient(100deg,
            #0b304b,
            #126b9d);
}

.request__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 40px;
}

.request .section-header__subtitle {
    color: #83d1ff;
}

.request h2 {
    margin-bottom: 10px;

    color: var(--white);

    font-size: 40px;
}

.request p {
    color: rgba(255, 255, 255, 0.8);
}


/* =========================================================
   CONTACTS
========================================================= */

.contacts {
    background: var(--white);
}

.contacts__grid {
    display: grid;
    grid-template-columns: 0.8fr 1.2fr;
    gap: 80px;
}

.contacts__info h2 {
    margin-bottom: 40px;

    color: var(--dark);

    font-size: 42px;
}

.contact-item {
    display: flex;
    flex-direction: column;

    margin-bottom: 25px;
}

.contact-item strong {
    margin-bottom: 5px;

    color: var(--dark);

    font-size: 14px;
}

.contact-item a,
.contact-item address {
    color: var(--text);

    font-size: 17px;

    font-style: normal;
}

.contact-item a:hover {
    color: var(--primary);
}

.contact-item a.contact-whatsapp-btn {
    margin-top: 10px;
    min-height: 44px;
    padding: 0 20px;
    font-size: 14px;
    color: var(--white);
    align-self: flex-start;
}

.contact-item a.contact-whatsapp-btn:hover {
    color: var(--white);
}


/* =========================================================
   FORM
========================================================= */

.request-form {
    padding: 40px;

    background: var(--light);

    border: 1px solid var(--border);
    border-radius: var(--radius);
}

.modal-request-form {
    padding: 0;
    background: transparent;
    border: 0;
}

.form-group {
    margin-bottom: 20px;
}

.form-group label {
    display: block;

    margin-bottom: 8px;

    color: var(--dark);

    font-size: 14px;
    font-weight: 600;
}

.form-group input,
.form-group textarea,
.form-group select {
    width: 100%;

    padding: 14px 16px;

    color: var(--dark);
    background: var(--white);

    border: 1px solid var(--border);
    border-radius: 6px;

    outline: none;

    transition: var(--transition);
}

.form-group input,
.form-group select {
    height: 50px;
}

.form-group textarea {
    resize: vertical;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
    border-color: var(--primary);

    box-shadow: 0 0 0 3px rgba(7, 133, 209, 0.10);
}

.request-form .button {
    border: 0;
}

.product-checkboxes {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 8px;
    max-height: 180px;
    overflow-y: auto;
    padding: 10px 12px;
    border: 1px solid var(--border);
    border-radius: 6px;
    background: var(--white);
}

.product-checkboxes--modal {
    max-height: 160px;
}

.product-checkboxes label {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 0;
    font-weight: 400;
    color: var(--dark);
    cursor: pointer;
}

.product-checkboxes input[type="checkbox"] {
    width: 18px;
    height: 18px;
    min-width: 18px;
    flex-shrink: 0;
    margin: 0;
    accent-color: var(--primary);
    cursor: pointer;
}

/* =========================================================
   FOOTER
========================================================= */

.footer {
    color: rgba(255, 255, 255, 0.7);

    background: #0b2438;
}

.footer__top {
    display: grid;
    grid-template-columns: 1.6fr 1fr 1fr 1fr;
    gap: 50px;

    padding-top: 70px;
    padding-bottom: 60px;
}

.logo--footer .logo__text strong {
    color: var(--white);
}

.logo--footer .logo__text span {
    color: rgba(255, 255, 255, 0.5);
}

.footer__company p {
    max-width: 300px;

    margin-top: 20px;

    font-size: 14px;
    line-height: 1.7;
}

.footer__column {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.footer__column h3 {
    margin-bottom: 12px;

    color: var(--white);

    font-size: 16px;
}

.footer__column a,
.footer__column span {
    color: rgba(255, 255, 255, 0.65);

    font-size: 14px;

    transition: var(--transition);
}

.footer__column a:hover {
    color: var(--white);
}

.footer__bottom {
    border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.footer__bottom .container {
    min-height: 70px;

    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
}

.footer__bottom p,
.footer__bottom a {
    font-size: 13px;
}

.footer__bottom a:hover {
    color: var(--white);
}


/* =========================================================
   MODAL & LIGHTBOX (Қақтығыссыз бірыңғай стиль)
========================================================= */

.modal {
    position: fixed;
    inset: 0;
    z-index: 9999;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.25s ease, visibility 0.25s ease;
    padding: 20px;
}

.modal.active {
    opacity: 1;
    visibility: visible;
}

.modal__overlay {
    position: fixed;
    inset: 0;
    background: rgba(16, 42, 67, 0.65);
    backdrop-filter: blur(3px);
    z-index: 1;
}

.modal__content {
    position: relative;
    z-index: 2;
    background: var(--white);
    max-width: 650px;
    width: 100%;
    max-height: 85vh;
    overflow-y: auto;
    padding: 35px;
    border-radius: 12px;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
    transform: translateY(16px);
    transition: transform 0.25s ease;
}

.modal.active .modal__content {
    transform: translateY(0);
}

.modal__close {
    position: absolute;
    top: 15px;
    right: 20px;
    width: 34px;
    height: 34px;
    border: none;
    border-radius: 50%;
    background: #f1f5f9;
    font-size: 24px;
    line-height: 1;
    color: var(--dark);
    cursor: pointer;
    transition: background 0.2s ease, color 0.2s ease;
}

.modal__close:hover {
    background: #e2e8f0;
    color: var(--primary);
}

.modal__content h2 {
    margin-bottom: 18px;
    color: var(--dark);
    font-size: 24px;
    padding-right: 32px;
}

.modal__body p {
    margin-bottom: 14px;
    color: var(--text);
    font-size: 15px;
    line-height: 1.6;
}

.modal__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
}

.news-modal__gallery {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 12px;
    margin-bottom: 18px;
}

.news-modal-img {
    width: 100%;
    height: 150px;
    object-fit: cover;
    border-radius: 10px;
    cursor: zoom-in;
    border: 1px solid var(--border);
    transition: transform 0.2s ease;
}

.news-modal-img:hover {
    transform: scale(1.02);
}

/* Лайтбокс әрқашан жаңалық модалкасының үстінде */
#lightboxModal.modal {
    z-index: 30000;
}

#lightboxModal .modal__overlay {
    background: rgba(5, 16, 28, 0.88);
    backdrop-filter: none;
}

#lightboxModal .modal__content,
#lightboxModal.modal.active .modal__content {
    max-width: 860px;
    padding: 18px;
    background: #0f172a;
    text-align: center;
    transform: none;
}

#lightboxModal .modal__close {
    top: 12px;
    right: 12px;
    background: rgba(255, 255, 255, 0.92);
    color: #0f172a;
}

#lightboxImage {
    max-width: 100%;
    max-height: 75vh;
    width: auto;
    height: auto;
    object-fit: contain;
    border-radius: 10px;
    margin: 0 auto;
}

#lightboxCaption {
    color: #e2e8f0;
    font-size: 14px;
    margin-top: 12px;
}


/* =========================================================
   TABLET & PRODUCT PAGE BREAKPOINT
========================================================= */

@media (max-width: 1100px) {

    .container {
        width: min(100% - 50px, var(--container));
    }

    .navigation {
        gap: 16px;
    }

    .navigation__link {
        font-size: 12px;
    }

    .header__button {
        min-width: 150px;
        padding: 0 15px;

        font-size: 12px;
    }

    .advantages__grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .advantage {
        border-bottom: 1px solid var(--border);
    }

    .advantage:nth-child(2) {
        border-right: 0;
    }

    .advantage:nth-child(3),
    .advantage:nth-child(4) {
        border-bottom: 0;
    }

    .products__grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .product-card__image {
        height: 250px;
    }

    .about__grid {
        gap: 40px;
    }

    .about__image img {
        height: 450px;
    }

    .production__grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .production-card:last-child {
        grid-column: 1 / -1;
    }

    .certificates__grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .news__grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .news-card:last-child {
        grid-column: 1 / -1;
    }

    .footer__top {
        grid-template-columns: 1fr 1fr;
    }
}

@media (max-width: 900px) {
    .product-single__top {
        grid-template-columns: 1fr;
        gap: 25px;
    }

    .product-single__image {
        max-height: 320px;
    }
}


/* =========================================================
   MOBILE
========================================================= */

@media (max-width: 768px) {

    .container {
        width: min(100% - 32px, var(--container));
    }

    .section {
        padding: 70px 0;
    }

    /* Product page mobile */
    .product-page {
        padding-top: 100px;
        padding-bottom: 60px;
    }

    .product-single {
        padding: 20px;
    }

    .product-single__title {
        font-size: 28px;
    }

    .product-single__actions .button {
        width: 100%;
    }

    /* Header */

    .header {
        height: 70px;
    }

    .header__inner {
        gap: 10px;
    }

    .navigation,
    .header__button {
        display: none;
    }

    .mobile-menu-button {
        display: block;
    }

    .mobile-menu {
        top: 70px;
        max-height: calc(100vh - 70px);
    }

    /* Logo */

    .logo__icon {
        width: 48px;
        height: 48px;

        font-size: 21px;
    }

    .logo__text strong {
        font-size: 14px;
    }

    .logo__text span {
        display: none;
    }

    /* Hero */

    .hero {
        position: relative;
        min-height: 570px;
        display: flex;
        align-items: center;

        margin-top: 78px;

        background-image: url("../images/banner.webp");
        background-size: cover;
        background-position: center;
    }

    .hero__overlay {
        background:
            linear-gradient(90deg,
                rgba(5, 24, 39, 0.94),
                rgba(5, 24, 39, 0.70));
    }

    .hero__text {
        max-width: 100%;
    }

    .hero h1 {
        font-size: 42px;
    }

    .hero p {
        font-size: 16px;
    }

    .hero__buttons {
        flex-direction: column;
        align-items: stretch;
    }

    .hero__buttons .button {
        width: 100%;
    }

    /* Advantages */

    .advantages__grid {
        grid-template-columns: 1fr;
    }

    .advantage,
    .advantage:first-child {
        min-height: auto;

        padding: 25px 0;

        border-right: 0;
        border-bottom: 1px solid var(--border);
    }

    .advantage:last-child {
        border-bottom: 0;
    }

    /* Section heading */

    .section-header {
        display: block;

        margin-bottom: 35px;
    }

    .section-header h2 {
        font-size: 34px;
    }

    .section-header__link {
        display: inline-block;

        margin-top: 15px;
    }

    /* Products */

    .products__grid {
        grid-template-columns: 1fr;
    }

    .product-card__image {
        height: 230px;
    }

    /* About */

    .about__grid {
        grid-template-columns: 1fr;
        gap: 40px;
    }

    .about__image img {
        height: 320px;
    }

    .about__content h2 {
        font-size: 34px;
    }

    .about__stats {
        flex-direction: column;
    }

    .stat {
        border-right: 0;
        border-bottom: 1px solid var(--border);
    }

    .stat:last-child {
        border-bottom: 0;
    }

    /* Production */

    .production__grid {
        grid-template-columns: 1fr;
    }

    .production-card:last-child {
        grid-column: auto;
    }

    /* Certificates */

    .certificates__grid {
        grid-template-columns: 1fr;
    }

    /* News */

    .news__grid {
        grid-template-columns: 1fr;
    }

    .news-card:last-child {
        grid-column: auto;
    }

    /* CTA */

    .request {
        padding: 55px 0;
    }

    .request__inner {
        display: block;
    }

    .request h2 {
        font-size: 34px;
    }

    .request .button {
        margin-top: 25px;
    }

    /* Contacts */

    .contacts__grid {
        grid-template-columns: 1fr;
        gap: 45px;
    }

    .contacts__info h2 {
        font-size: 34px;
    }

    .request-form {
        padding: 25px;
    }

    /* Footer */

    .footer__top {
        grid-template-columns: 1fr;
        gap: 35px;

        padding-top: 50px;
        padding-bottom: 45px;
    }

    .footer__bottom .container {
        min-height: auto;

        flex-direction: column;
        align-items: flex-start;

        padding-top: 20px;
        padding-bottom: 20px;
    }
}


/* =========================================================
   SMALL MOBILE
========================================================= */

@media (max-width: 480px) {

    .container {
        width: min(100% - 24px, var(--container));
    }

    .hero {
        min-height: 600px;
    }

    .hero h1 {
        font-size: 35px;
    }

    .hero p {
        font-size: 15px;
    }

    .button {
        min-height: 48px;

        padding: 0 20px;

        font-size: 14px;
    }

    .section-header h2 {
        font-size: 30px;
    }

    .product-card__content {
        padding: 20px;
    }

    .product-card__image {
        height: 210px;
    }

    .about__content h2 {
        font-size: 30px;
    }

    .about__image img {
        height: 260px;
    }

    .request-form {
        padding: 20px;
    }
}
```[cite: 7]

---

### 4. `translations.json`

```json
{
    "kk": {
        "meta_title": "ЖШС ҒӨО «БиоВет»",
        "meta_desc": "ЖШС ҒӨО «БиоВет» — ветеринарлық препараттарды өндіру және көтерме-бөлшек сату. Алматы қ. Жоғары сапа, тиімді бағалар.",
        "meta_title_p": "ЖШС ҒӨО «БиоВет» — Қазақстанда ветеринарлық препараттар көтерме және бөлшек саудада",
        "logo_subtitle": "Сапа. Сенімділік. Даму.",
        "nav_home": "Басты бет",
        "nav_about": "Компания туралы",
        "nav_products": "Өнімдер",
        "nav_production": "Өндіріс",
        "nav_certificates": "Сертификаттар",
        "nav_news": "Жаңалықтар",
        "nav_contacts": "Байланыс",
        "header_btn": "Өтінім қалдыру",
        "hero_subtitle": "ӨНДІРІСТІК КОМПАНИЯ",
        "hero_title": "Жануарлардың денсаулығына арналған заманауи өндіріс",
        "hero_desc": "Біз жоғары стандарттарға сай келетін және клиенттерімізге өз ісін дамытуға көмектесетін сапалы өнімдер шығарамыз.",
        "hero_btn_prod": "Өнімдермен танысу",
        "hero_btn_about": "Компания туралы көбірек білу",
        "adv_1_title": "Жоғары сапа",
        "adv_1_desc": "Өндірістің барлық кезеңінде қатаң бақылау.",
        "adv_2_title": "Заманауи жабдықтар",
        "adv_2_desc": "Озық технологиялар мен тексерілген шешімдерді қолданамыз.",
        "adv_3_title": "Уақтылы жеткізу",
        "adv_3_desc": "Тапсырыстарды жедел өңдеу және сенімді логистика.",
        "adv_4_title": "Жеке көзқарас",
        "adv_4_desc": "Әрбір клиентті бағалап, тиімді шешімдер ұсынамыз.",
        "prod_section_sub": "БІЗДІҢ ӨНІМДЕР",
        "prod_section_title": "Өнім түрлері",
        "prod_section_desc": "Ветеринария саласына арналған өнімдердің кең ассортиментін ұсынамыз.",
        "see_all": "Барлығын көру →",
        "details": "Толығырақ →",
        "in_stock": "Қолда бар",
        "order": "Тапсырыс беру",
        "price_label": "Бағасы",
        "per_vial": "(1 флаконға)",
        "per_vial_2": "(1 шприц-тубқа)",
        "per_vial_3": "(1 пластинкаға)",
        "per_vial_4": "(1 литрге)",
        "ivomek_meta_desc": "Ивомек — ЖШС ҒӨО «БиоВет» ветеринарлық препараты. Қолданылуы, сипаттамасы, бағасы және тапсырыс беру.",
        "ivomek_meta_title": "Ивомек — ЖШС ҒӨО «БиоВет»",
        "ivomek_p1_meta_desc":"Ивомек — ветеринарлық паразиттерге қарсы препарат. Сипаттамасы, бағасы және тапсырыс беру.",
        "p1_title": "Ивомек",
        "p1_desc": "Ивомек — түссіз, иісі жоқ, дәмі тәтті, құрамында ивермектин бар мөлдір тұтқыр сұйықтық. Препарат ірі және ұсақ мүйізді малдың, бұғылардың, түйелердің және шошқалардың нематод құрттарын, асқазан жолдары мен өкпе, тері асты құрттарын, сондай-ақ асқазан бөгелектің, биттердің, қансорғыш және саркоптоидты кенелердің паразиттік ауруларын емдеу және алдын алу үшін қолданылады. Препаратты қолдану экономикалық тұрғыдан өте тиімді, жануарларда стресс тудырмайды және қоршаған орта үшін қауіпсіз.",
        "ivergel_meta_desc": "Ивергель — ЖШС ҒӨО «БиоВет» ветеринарлық препараты. Қолданылуы, сипаттамасы, бағасы және тапсырыс беру.",
        "ivergel_meta_title": "Ивергель — ЖШС ҒӨО «БиоВет»",
        "ivergel_p1_meta_desc": "Ивергель — жылқы іш құрттарына қарсыветеринарлық препараты. Қолданылуы, сипаттамасы, бағасы және тапсырыс беру.",
        "p2_title": "Ивергель",
        "p2_desc": "Ивергель — жылқыларға арналған ақ түсті, иіссіз жартылай мөлдір жабысқақ гель түріндегі паразиттерге қарсы препарат. Құрамында ивермектин бар. Препарат асқазан-ішек пен өкпе нематодтарының, сондай-ақ бөгелек личинкалары тудыратын ауруларды емдеу және алдын алу үшін қолданылады. Шприц-туба форматында шығарылады, қолдануға ыңғайлы",
        "ketozol_meta_desc": "Кетозол — ЖШС ҒӨО «БиоВет» ветеринарлық препараты. Қолданылуы, сипаттамасы, бағасы және тапсырыс беру.",
        "ketozol_meta_title": "Кетозол — ЖШС ҒӨО «БиоВет»",
        "ketozol_p1_meta_desc": "Кетозол — ветеринарлық препараты. Қолданылуы, сипаттамасы, бағасы және тапсырыс беру.",
        "p3_title": "Кетозол",
        "p3_desc": "Кетозол — түссіз немесе ашық қызғылт түсті мөлдір сұйықтық. Құрамында бутафосфан мен цианкобаламин бар. Препарат жануарлардың (ауыл шаруашылығы жануарлары, құстар, сондай-ақ иттер, мысықтар мен түкті аңдардың) зат алмасу процестерін ынталандыру, ағзаның ауруларға қарсы тұру қабілетін арттыру, жұмыс қабілетін қалпына келтіру және төлдеу кезіндегі асқынулардың алдын алу үшін қолданылады. Сондай-ақ мал мен құсты бордақылау кезінде салмақ қосуды жақсартып, өнімділікті арттырады.",
        "levotetrin_meta_desc": "Левотетрин — ЖШС ҒӨО «БиоВет» ветеринарлық препараты. Қолданылуы, сипаттамасы, бағасы және тапсырыс беру.",
        "levotetrin_meta_title": "Левотетрин — ЖШС ҒӨО «БиоВет»",
        "levotetrin_p1_meta_desc": "Левотетрин — кешенді антимикробтық ветеринарлық препараты. Қолданылуы, сипаттамасы, бағасы және тапсырыс беру.",
        "p4_title": "Левотетрин",
        "p4_desc": "Левотетрин — құрамында окситетрациклин гидроблориді, сульфадимезин, новокаин және аскорбин қышқылы бар, сарыдан ақшыл қоңыр түске дейінгі мөлдір тұтқыр сұйықтық. Препарат бактериялық инфекцияларды (әсіресе бұзаулар, қозылар, торайлардағы бронхопневмонияны), микоплазмалар мен хламидиоздарды емдеуге арналған кешенді антимикробтық дәрі.",
        "fenazol_meta_desc": "Феназол — ЖШС ҒӨО «БиоВет» ветеринарлық препараты. Қолданылуы, сипаттамасы, бағасы және тапсырыс беру.",
        "fenazol_meta_title": "Феназол — ЖШС ҒӨО «БиоВет»",
        "fenazol_p1_meta_desc": "Феназол — үй жануарларына арналған паразиттерге қарсы препарат. Сипаттамасы, бағасы және тапсырыс беру.",
        "p5_title": "Феназол",
        "p5_desc": "Феназол — иттерге арналған, құрамында празиквантел мен фебандазолы бар, ет дәмі келетін бозғылт сары түсті таблетка түріндегі антипаразитарлық препарат. Препарат круглы және таспа құрттардың барлық даму сатыларына қарсы кең спектрлі әсер етеді. Ет дәмінің арқасында жануарлар оны өздігінен қуана жейді. Профилактикалық және емдік мақсатта тоқсан сайын қолданылады. Жарамдылық мерзімі — 5 жыл.",
        "glac_meta_desc": "Глак — ЖШС ҒӨО «БиоВет» ветеринарлық препараты. Қолданылуы, сипаттамасы, бағасы және тапсырыс беру.",
        "glac_meta_title": "Глак — ЖШС ҒӨО «БиоВет»",
        "glac_p1_meta_desc": "Глак — Препарат бактерицидтік, спорицидтік және вирулицидтік қасиеттерге ие дезинфекциялық ерітінді.", 
        "p6_title": "Глак",
        "p6_desc": "Глак — глутар альдегиді, глиоксаль және дезинфекциялық әсерді күшейтетін катамин қоспасынан тұратын заманауи дезинфекциялық ерітінді. Препарат бактерицидтік, спорицидтік және вирулицидтік қасиеттерге ие. Металл бұйымдарының коррозиясын тудырмайды, тері қабатын зақымдамайды және жануарлар мен құстарға қауіпсіз. Мал шаруашылығы мен құс фабрикаларындағы үй-жайларды, жабдықтар мен құрал-саймандарды профилактикалық дезинфекциялау үшін қолданылады. Жануарлардың қатысуымен дезинфекция жасауға жарамды.",
        "oftalmovet_meta_desc": "Офтальмовет — ЖШС ҒӨО «БиоВет» ветеринарлық препараты. Қолданылуы, сипаттамасы, бағасы және тапсырыс беру.",
        "oftalmovet_meta_title": "Офтальмовет — ЖШС ҒӨО «БиоВет»",
        "oftalmovet_p1_meta_desc": "Офтальмовет — Паразиттік және микробтық этиологиялы көз ауруларын емдеуге арналған. Қолданылуы, сипаттамасы, бағасы және тапсырыс беру.",
        "p7_title": "Офтальмовет",
        "p7_desc": "Офтальмовет — құрамында окситетрациклин гидрохлориды мен ивермектин бар, сарыдан қоңыр түске дейінгі біртектес гель түріндегі сыртқы және конъюнктивалық қолдануға арналған препарат. Ірі қара малда, иттерде және қояндарда кездесетін паразиттік және микробтық этиологиялы көз ауруларын (телязиоз, блефарит, конъюнктивит, кератит), сондай-ақ отиттер мен дерматиттерді емдеуге және миаздардың алдын алуға арналған. Шприц-тубаларда шығарылады.",
        "tuberkulin_meta_desc": "Туберкулин — ЖШС ҒӨО «БиоВет» ветеринарлық препараты. Қолданылуы, сипаттамасы, бағасы және тапсырыс беру.",
        "tuberkulin_meta_title": "Туберкулин — ЖШС ҒӨО «БиоВет»",
        "tuberkulin_p1_meta_desc": "Туберкулин — сүтқоректілердегі туберкулезді диагностикалауға арналған ветеринариялық иммунобиологиялық аллерген-препарат. Қолданылуы, сипаттамасы, бағасы және тапсырыс беру.",
        "p8_title": "Туберкулин",
        "p8_desc": "Туберкулин — сүтқоректілердегі туберкулезді диагностикалауға арналған ветеринариялық иммунобиологиялық аллерген-препарат. Инфекция жұқтырған жануарларда аллергиялық реакция тудырады (зиянсыз, емдік қасиеті жоқ). Барлық ауыл шаруашылығы жануарларына, иттерге, мысықтарға, терісі бағалы аңдарға және экзотикалық жануарларға (жасына байланысты 2 айдан 1 жылға дейін) қолданылады. Тері ішіне (внутрикожно) немесе офтальмопроба (көз арқылы) әдісімен енгізіліп, реакция 48 немесе 72 сағат өткен соң бағаланады.",
        "vaccine_meta_desc": "Жылқы сақауына қарсы вакцина — ЖШС ҒӨО «БиоВет» ветеринарлық препараты. Қолданылуы, сипаттамасы, бағасы және тапсырыс беру.",
        "vaccine_meta_title": "Жылқы сақауына қарсы вакцина — ЖШС ҒӨО «БиоВет»",
        "vaccine_p1_meta_desc": "Жылқы сақауына қарсы вакцина — ЖШС ҒӨО «БиоВет» ветеринарлық препараты. Қолданылуы, сипаттамасы, бағасы және тапсырыс беру.",
        "p9_title": "Жылқы сақауына қарсы вакцина",
        "p9_desc": "Жылқы сақауына қарсы вакцина — Сақауға қарсы вакцина жылқыларды аурудан қорғау және емдеу үшін қолданылады. Оны дұрыс сақтау, нұсқаулыққа сәйкес дайындау және енгізу, сондай-ақ вакцинадан кейін жануарларды бақылау маңызды.",
        "about_sub": "КОМПАНИЯ ТУРАЛЫ",
        "about_title": "Сенім артылған өндіріс",
        "about_text1": "ЖШС ҒӨО «БиоВет» — сапалы өнім шығаруға маманданған заманауи өндірістік кәсіпорын.",
        "about_text2": "Біз клиенттерімізге тиімді шешімдер ұсыну үшін өндірісті үнемі дамытып, жаңа технологияларды енгізуге тырысамыз.",
        "stat_1": "нарықтағы жыл",
        "stat_2": "риза болған клиенттер",
        "stat_3": "өнім аталымдары",
        "about_btn": "Компания туралы толығырақ",
        "cert_sub": "ҚҰЖАТТАМА",
        "cert_title": "Сертификаттар",
        "cert_desc": "Өнімдеріміздің сапасын растайтын құжаттар.",
        "cert_1": "№1 Сапа сертификаты",
        "cert_2": "№2 Сәйкестік сертификаты",
        "cert_3": "Сәйкестік декларациясы",
        "news_sub": "ЖАҢАЛЫҚТАР",
        "news_title": "Компания жаңалықтары",
        "all_news": "Барлық жаңалықтар →",
        "news_1_title": "Өндірістік қуаттылықты кеңейту",
        "news_1_body": "«БиоВет» ҒӨО ЖШС ветеринарлық препараттар мен иммунобиологиялық құралдарды шығару көлемін арттыру мақсатында Алматыдағы өндірістік және зертханалық базасын кеңейтті.",
        "news_2_title": "Өндірістегі жаңа жабдықтар",
        "news_2_body": "Өндіріске заманауи құю, мөлшерлеу және қаптау жабдықтары енгізілді. Бұл препараттардың сапасын жоғары деңгейде сақтап, өнімділікті арттыруға мүмкіндік береді.",
        "news_3_title": "Каталогтағы жаңа өнімдер",
        "news_3_body": "Біздің ассортимент мал шаруашылығы мен ветеринарияға арналған жаңа тиімді шешімдермен толықты. Толық ақпарат алу үшін бізбен байланысыңыз.",
        "news_modal_contact_btn": "Байланысу",
        "whatsapp_call_btn": "WhatsApp: +7 (701) 218-40-40",
        "read_more": "Толығырақ оқу →",
        "req_sub": "БІЗБЕН БАЙЛАНЫСЫҢЫЗ",
        "req_title": "Сұрақтарыңыз қалды ма?",
        "req_desc": "Өтінім қалдырыңыз, біздің маман кеңес беру үшін сізбен хабарласады.",
        "req_btn": "Өтінім қалдыру →",
        "cont_sub": "БАЙЛАНЫС",
        "cont_title": "Бізбен хабарласыңыз",
        "cont_phone": "Телефон",
        "cont_address_label": "Мекенжай",
        "cont_address_val": "Қазақстан, Алматы қ., Алмалы ауд., Қарасай батыр көшесі 191, «А» литері",
        "order_modal_title": "Тапсырыс беру",
        "form_name": "Сіздің атыңыз",
        "form_name_ph": "Атыңызды енгізіңіз",
        "form_phone": "Телефон",
        "form_prod": "Қызықтырған өнім",
        "form_prod_def": "Өнімді таңдаңыз",
        "form_msg": "Хабарлама",
        "form_msg_ph": "Сұранысыңызды жазыңыз",
        "form_submit": "Өтінімді жіберу",
        "footer_about": "Сапа деңгейі жоғары заманауи өндірістік кәсіпорын.",
        "footer_col1_title": "Компания",
        "footer_col2_title": "Өнімдер",
        "footer_col3_title": "Байланыс",
        "footer_rights": "Барлық құқықтар қорғалған.",
        "footer_policy": "Құпиялылық саясаты",
        "about_modal_title": "«БиоВет» ҒӨО ЖШС компаниясы туралы",
        "about_modal_p1": "«БиоВет» ғылыми-өндірістік орталығы» ЖШС — Қазақстан Республикасында заманауи ветеринариялық препараттарды, иммунобиологиялық және дезинфекциялық құралдарды өндіретін отандық кәсіпорын.",
        "about_modal_p2": "Біздің басты мақсатымыз — мал шаруашылығы мен құс шаруашылығы кешендерін өңірдің климаттық-географиялық ерекшеліктерін ескере отырып әзірленген сапалы, тиімді және қолжетімді препараттармен қамтамасыз ету.",
        "about_modal_p3": "«БиоВет» ғылыми-өндірістік орталығы» ЖШС 1997 жылы құрылған. Кәсіпорынның негізгі қызмет бағыты – ветеринариялық мақсаттағы биологиялық препараттарды өндіру және өткізу. «БиоВет» ғылыми-өндірістік орталығы» ЖШС төмендегі қызмет түрлерін жүзеге асырады: - ветеринарияға арналған дәрілік препараттарды өндіру; - ветеринариялық емдеу және алдын алу қызметтерін көрсету; - нысандарда дезинфекциялау, дезинсекциялау және дератизациялау жұмыстарын жүргізу; - ветеринариялық препараттарды көтерме және бөлшек саудада өткізу; - микробиологиялық, вирусологиялық, биохимиялық және биотехнологиялық үдерістер негізінде ветеринариялық биологиялық препараттар өндіру; - ғылыми-зерттеу, тәжірибелік-конструкторлық және тәжірибелік жұмыстар жүргізу; - белгіленген тәртіппен ғылыми-техникалық бағдарламаларды, нормативтер мен әдістемелік ұсынымдарды әзірлеу және бекіту; - ғылыми білімді, зерттеу нәтижелері мен ғылыми жетістіктерді насихаттау; - қолданыстағы заңнамада тыйым салынбаған өзге де қызмет түрлерін жүзеге асыру.  Тапсырыс рәсімдеу үшін бізбен дәл қазір хабарласыңыз! Әрбір клиентімізге қуана қызмет көрсетеміз!",
        "product_category": "ВЕТЕРИНАРИЯЛЫҚ ПРЕПАРАТ",
        "benefits_title": "Негізгі артықшылықтары:",
        "back_to_catalog": "← Каталогқа оралу",
        "description_title": "Сипаттама және қолдану:",
        "benefit_1_ivomek": "Паразиттерге қарсы әсер ету спектрінің кеңдігі;",
        "benefit_2_ivomek": "Мал басын өңдеудегі экономикалық тиімділік;",
        "benefit_3_ivomek": "Енгізу кезінде жануарларға стресс тудырмайды;",
        "benefit_4_ivomek": "Қоршаған орта үшін қауіпсіз.",
        "p1_desc_ivomek": "Ветеринариялық препарат «ИВОМЕК». Ивомек - түссіз, иісі жоқ, дәмі тәтті, құрамында ивермектин бар мөлдір тұтқыр сұйықтық. Ивомек - қойдың, ешкілер, бұғылар, түйе және шошқаның, ірі қара малдың нематод құрттарының асқазан жолдары мен өкпе, тері асты құрттарына, асқазан бөгелектің, биттердің, қансорғыш және саркоптоидты кенелер тудыратын паразиттік ауруларын емдеу және алдын-алу үшін қолданылатын дәрі. Ивомекті стронгилятоз, трихоцефалез, гиподерматоз, стронгилоидоз, телязиоз, сифункулятоз, псороптоз, саркоптоз, хориоптоз, диктиокаулез, протостронгилез, мюллериоз, гемонхоз, остертагиоз, нематодироз, маршаллагиоз, коопериоз, хабертиоз, эзофагостомоз, буностомоз, трихоцефалез, малофагоз, эстроз, псороптоз, остертагиоз, аскаридоз, метастронгилез, эзофагостамоз, стефануроз, гематопиноз ауруларын емдеу үшін қолданады. Ивомекті терең теріастына ірі және ұсақ мүйізді малға, бұғыларға, түйелерге – 50 кг малдың салмағына 1,0 см3 (1 кг салмағына 200 мкг ивермектин), шошқаларға – 33 кг малдың салмағына 1,0 см3 (1 кг салмағына 300 мкг ивермектин) енгізеді. Нематодоздар кезінде жануарларды өңдеуді күзде қорада ұстауға қою алдында және көктемде жайылымға шығару алдында, овод инвазиясына қарсы - овод ұшуы аяқталғаннан кейін бірден, арахно-энтомоз қоздырғыштарына қарсы - көрсеткіштер бойынша жүргізеді. Ірі қара малдағы гиподерматоздың алдын алу үшін препарат мойынның төменгі бөлігінде тері астына енгізіледі. 150 кг немесе одан да көп салмағы бар жануарлар 0,3-0,5 см3 дозада, салмағы 150 кг-ға дейін - 0,2 см3-де қолданылады. Қолайсыз пункттерде барлық мал басы қыркүйек пен қараша аралығында өңделеді. Гиподерматоздың (жыланкөз капсулаларының қатысуымен) клиникалық симптомдары бар жануарларды емдеу үшін наурыз айынан қыркүйекке дейінгі кезеңде дәрі 50 кг дене салмағының 1 см3 мөлшерінде енгізіледі. Ивомекті нұсқаулыққа сәйкес қолданғанда, малдарда жанама құбылыстар мен асқынулар тудырмайды. Малдардың Ивомекпен артық дозалану белгілері анықталған жоқ. Препаратты сауыттарда 100 және 50 мл-ден шығарады, жарамдылық мерзімі 3 жыл. СТ 11943-1910-ЖШС-02-2017. Ескертпе: Ивомекті қолдану басқа препараттармен салыстырғанда экономикалық тиімді. Мысалы, псораптозға қарсы қойларды шомылдыру заттармен (диазинон, неоцидол және т. б.) өңдеу құны 40 теңгеден астам (8 000 тг тұратын 1 л препарат 150-200 бас қойды өңдеу үшін жұмсалады), ал Ивомекпен бір бас қойды өңдеу құны 10 теңгеден аспайды. Сонымен қатар, қойдың псороптозына қарсы Ивомекті қолдану көп еңбекті қажет етпейді, жануарларда стресс тудырмайды және табиғи орта үшін қауіпсіз. Дайындаушы: ЖШС ҒӨО «БиоВет», 050008, ҚР, Алматы қ., Қарасай Батыр көшесі, 191 литер «А», тел/факс 8-701-218-40-40, e-mail: biovet.kaz@mail.ru.",
        "benefit_1_ivergel": "Жылқылардағы нематодтар мен бөгелек личинкаларына қарсы жоғары тиімділік;",
        "benefit_2_ivergel": "Қолдануға ыңғайлы — ауыз арқылы қолдануға арналған дозаланған шприц-туба;",
        "benefit_3_ivergel": "Енгізу кезінде жануарларға стресс тудырмайды;",
        "benefit_4_ivergel": "Жануардың дене салмағына сәйкес дәл дозалау.",
        "p1_desc_ivergel": "Ивергель — жылқыларға арналған ақ түсті, иіссіз жартылай мөлдір жабысқақ гель түріндегі паразиттерге қарсы препарат. Құрамында ивермектин бар. Препарат асқазан-ішек пен өкпе нематодтарының, сондай-ақ бөгелек личинкалары тудыратын ауруларды емдеу және алдын алу үшін қолданылады. Шприц-туба форматында шығарылады, қолдануға ыңғайлы.",
        "benefit_1_ketozol": "Жануарлардың зат алмасу процестерін ынталандырады;",
        "benefit_2_ketozol": "Жануарлардың ауруларға қарсы тұру қабілетін арттырады;",
        "benefit_3_ketozol": "Жануарлардың иммунитетін күшейтеді;",
        "benefit_4_ketozol": "Қолдануға ыңғайлы — ауыз арқылы қолдануға арналған дозаланған шприц-туба;",
        "p1_desc_ketozol": "Кетозол — түссіз немесе ашық қызғылт түсті мөлдір сұйықтық. Құрамында бутафосфан мен цианкобаламин бар. Препарат жануарлардың (ауыл шаруашылығы жануарлары, құстар, сондай-ақ иттер, мысықтар мен түкті аңдардың) зат алмасу процестерін ынталандыру, ағзаның ауруларға қарсы тұру қабілетін арттыру, жұмыс қабілетін қалпына келтіру және төлдеу кезіндегі асқынулардың алдын алу үшін қолданылады. Сондай-ақ мал мен құсты бордақылау кезінде салмақ қосуды жақсартып, өнімділікті арттырады.",
        "benefit_1_levotetrin": "Бактериялық инфекцияларды емдеуге арналған кешенді антимикробтық дәрі;",
        "benefit_2_levotetrin": "Бұзаулар, қозылар, торайлардағы бронхопневмонияны емдеуге арналған;",
        "benefit_3_levotetrin": "Микоплазмалар мен хламидиоздарды емдеуге арналған;",
        "benefit_4_levotetrin": "Сарыдан ақшыл қоңыр түске дейінгі мөлдір тұтқыр сұйықтық.",
        "p1_desc_levotetrin": "Левотетрин — құрамында окситетрациклин гидроблориді, сульфадимезин, новокаин және аскорбин қышқылы бар, сарыдан ақшыл қоңыр түске дейінгі мөлдір тұтқыр сұйықтық. Препарат бактериялық инфекцияларды (әсіресе бұзаулар, қозылар, торайлардағы бронхопневмонияны), микоплазмалар мен хламидиоздарды емдеуге арналған кешенді антимикробтық дәрі.",
        "benefit_1_fenazol": "Домалақ және таспа құрттардың барлық даму сатыларына қарсы кең спектрлі әсер;",
        "benefit_2_fenazol": "Ет дәмінің арқасында иттер өздігінен қуана жейді;",
        "benefit_3_fenazol": "Алдын алу және емдеу мақсатында тоқсан сайын қолданылады;",
        "benefit_4_fenazol": "Жарамдылық мерзімі — 5 жыл.",
        "p1_desc_fenazol": "Феназол — кең спектрлі антигельминттік дәрі. Ол жануарлардың (ауыл шаруашылығы жануарлары, құстар, сондай-ақ иттер, мысықтар мен түкті аңдардың) круглы және таспа құрттарына қарсы әсер етеді. Препарат жануарлардың ауруларға