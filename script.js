document.addEventListener('DOMContentLoaded', () => {

    /* ===================================================
1. SCROLL PROGRESS BAR, STICKY HEADER & SCROLLSPY
    =================================================== */
    const header = document.getElementById('header');
    const scrollProgress = document.getElementById('scroll-progress');
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-menu .nav-link');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;

        if (header) {
            if (scrollTop > 50) header.classList.add('scrolled');
            else header.classList.remove('scrolled');
        }

        if (scrollProgress) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            scrollProgress.style.width = `${scrollPercent}%`;
        }

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 140;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
                navItems.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { passive: true });

    /* ===================================================
2. MOBILE MENU & OVERLAY
    =================================================== */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navOverlay = document.getElementById('nav-overlay');
    const navLinks = document.querySelectorAll('.nav-link, .nav-link-btn');

    if (hamburger && navMenu && navOverlay) {
        function toggleMenu() {
            navMenu.classList.toggle('active');
            navOverlay.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-xmark');
            }
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        }

        hamburger.addEventListener('click', toggleMenu);
        navOverlay.addEventListener('click', toggleMenu);

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navMenu.classList.contains('active')) toggleMenu();
            });
        });
    }

    /* ===================================================
3. DARK/LIGHT MODE TOGGLE (LocalStorage)
    =================================================== */
    const themeToggle = document.getElementById('theme-toggle');

    if (themeToggle) {
        const currentTheme = localStorage.getItem('theme');

        const updateIcon = (theme) => {
            themeToggle.innerHTML = theme === 'dark'
                ? '<i class="fas fa-sun" style="color: #fbbf24;"></i>'
                : '<i class="fas fa-moon"></i>';
        };

        if (currentTheme) {
            document.documentElement.setAttribute('data-theme', currentTheme);
            updateIcon(currentTheme);
        } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.documentElement.setAttribute('data-theme', 'dark');
            updateIcon('dark');
        }

        themeToggle.addEventListener('click', () => {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            const nextTheme = isDark ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', nextTheme);
            localStorage.setItem('theme', nextTheme);
            updateIcon(nextTheme);
        });
    }

    /* ===================================================
4. TYPEWRITER EFFECT
    =================================================== */
    const words = ["Obra Civil.", "Remodelaciones.", "Mantenimiento.", "Modelado 3D.", "Soluciones Integrales."];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typewriterElement = document.getElementById('typewriter');

    function typeEffect() {
        if (!typewriterElement) return;
        const currentWord = words[wordIndex];

        if (isDeleting) {
            typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 40 : 120;

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2500;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 600;
        }

        setTimeout(typeEffect, typeSpeed);
    }

    if (typewriterElement) {
        setTimeout(typeEffect, 1000);
    }

    /* ===================================================
5. CARRUSEL INFINITO Y CONTADORES (STATS BAR)
    =================================================== */
    const marqueeContent = document.getElementById('marquee-content');

    if (marqueeContent) {
        const clone = marqueeContent.innerHTML;
        marqueeContent.innerHTML += clone;
    }

    let countersStarted = false;

    function startCounters() {
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const increment = target / 80;

            function updateCount() {
                const count = +counter.innerText;
                if (count < target) {
                    counter.innerText = Math.ceil(count + increment);
                    setTimeout(updateCount, 25);
                } else {
                    counter.innerText = target < 50 ? `${target}+` : `${target}`;
                }
            }
            updateCount();
        });
    }

    /* ===================================================
6. SCROLL REVEAL (Con disparador del Carrusel)
    =================================================== */
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');

                if (entry.target.id === 'stats' && !countersStarted) {
                    startCounters();
                    countersStarted = true;
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => revealObserver.observe(el));

    /* ===================================================
7. PORTAFOLIO POR PROYECTOS (FILTRO + LIGHTBOX)
    =================================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 40);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(15px)';
                    setTimeout(() => { card.style.display = 'none'; }, 350);
                }
            });
        });
    });

    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxCounter = document.getElementById('lightbox-counter');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');

    let currentProjectPhotos = [];
    let currentPhotoIndex = 0;
    let currentProjectTitle = '';

    function renderLightboxPhoto() {
        if (!currentProjectPhotos.length) return;
        const item = currentProjectPhotos[currentPhotoIndex];
        lightboxImg.src = item.src;
        lightboxImg.alt = item.alt;
        lightboxTitle.textContent = currentProjectTitle;
        lightboxCaption.textContent = item.caption;
        lightboxCounter.textContent = `Imagen ${currentPhotoIndex + 1} de ${currentProjectPhotos.length}`;
    }

    function openLightbox(photos, index, title) {
        currentProjectPhotos = photos;
        currentPhotoIndex = index;
        currentProjectTitle = title;
        renderLightboxPhoto();
        lightboxModal.classList.add('active');
        lightboxModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightboxModal.classList.remove('active');
        lightboxModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    projectCards.forEach(card => {
        const titleEl = card.querySelector('.project-info h3');
        const projectTitle = titleEl ? titleEl.textContent : 'Proyecto Grupo CGR';
        const thumbs = Array.from(card.querySelectorAll('.media-thumb'));

        const photosData = thumbs.map(thumb => {
            const img = thumb.querySelector('img');
            return {
                src: img.getAttribute('src'),
                alt: img.getAttribute('alt') || projectTitle,
                caption: thumb.getAttribute('data-caption') || ''
            };
        });

        thumbs.forEach((thumb, idx) => {
            thumb.addEventListener('click', () => {
                openLightbox(photosData, idx, projectTitle);
            });
        });
    });

    if (lightboxClose && lightboxPrev && lightboxNext && lightboxModal) {
        lightboxClose.addEventListener('click', closeLightbox);

        lightboxPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            currentPhotoIndex = (currentPhotoIndex - 1 + currentProjectPhotos.length) % currentProjectPhotos.length;
            renderLightboxPhoto();
        });

        lightboxNext.addEventListener('click', (e) => {
            e.stopPropagation();
            currentPhotoIndex = (currentPhotoIndex + 1) % currentProjectPhotos.length;
            renderLightboxPhoto();
        });

        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) closeLightbox();
        });

        document.addEventListener('keydown', (e) => {
            if (!lightboxModal.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') {
                currentPhotoIndex = (currentPhotoIndex - 1 + currentProjectPhotos.length) % currentProjectPhotos.length;
                renderLightboxPhoto();
            }
            if (e.key === 'ArrowRight') {
                currentPhotoIndex = (currentPhotoIndex + 1) % currentProjectPhotos.length;
                renderLightboxPhoto();
            }
        });
    }

    /* ===================================================
8. TESTIMONIALS SLIDER
    =================================================== */
    const track = document.getElementById('testimonial-track');
    const slides = Array.from(document.querySelectorAll('.testimonial-slide'));
    const dotsContainer = document.getElementById('slider-dots');
    let currentSlide = 0;
    let slideInterval;

    if (track && dotsContainer && slides.length > 0) {
        slides.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.dot');

        function goToSlide(index) {
            track.style.transform = `translateX(-${index * 100}%)`;
            slides.forEach(s => s.classList.remove('active'));
            dots.forEach(d => d.classList.remove('active'));

            slides[index].classList.add('active');
            dots[index].classList.add('active');
            currentSlide = index;
            resetInterval();
        }

        function nextSlide() {
            const next = (currentSlide + 1) % slides.length;
            goToSlide(next);
        }

        function resetInterval() {
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 6000);
        }

        resetInterval();
    }

    /* ===================================================
9. FAQ ACORDEÓN
    =================================================== */
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const activeQuestion = document.querySelector('.faq-question.active');
            const answer = question.nextElementSibling;

            if (activeQuestion && activeQuestion !== question) {
                activeQuestion.classList.remove('active');
                activeQuestion.nextElementSibling.style.maxHeight = null;
            }

            question.classList.toggle('active');
            answer.style.maxHeight = question.classList.contains('active')
                ? `${answer.scrollHeight}px`
                : null;
        });
    });

    /* ===================================================
10. BOTÓN GIGANTE WHATSAPP (Interacción Magnética)
    =================================================== */
    const btnWhatsappCta = document.getElementById('btn-whatsapp-cta');
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    if (btnWhatsappCta && isFinePointer) {
        btnWhatsappCta.addEventListener('mousemove', (e) => {
            const rect = btnWhatsappCta.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btnWhatsappCta.style.transform = `translate(${x * 0.18}px, ${y * 0.3}px) scale(1.03)`;
        });

        btnWhatsappCta.addEventListener('mouseleave', () => {
            btnWhatsappCta.style.transform = 'translate(0px, 0px) scale(1)';
        });
    }

    /* ===================================================
11. TARJETAS BENTO BOX (Click + Glow Tracking)
    =================================================== */
    const bentoCards = document.querySelectorAll('.bento-card');

    bentoCards.forEach(card => {
        card.addEventListener('click', function () {
            bentoCards.forEach(c => {
                if (c !== this) c.classList.remove('expanded');
            });
            this.classList.toggle('expanded');
        });

        if (isFinePointer) {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
            });
        }
    });

    /* ===================================================
12. ACORDEÓN DE MISIÓN, VISIÓN Y VALORES
    =================================================== */
    const mvvItems = document.querySelectorAll('.mvv-item');

    mvvItems.forEach(item => {
        const mvvHeader = item.querySelector('.mvv-header');
        const content = item.querySelector('.mvv-content');

        if (!mvvHeader || !content) return;

        mvvHeader.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            mvvItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                const otherContent = otherItem.querySelector('.mvv-content');
                if (otherContent) otherContent.style.maxHeight = null;
            });

            if (!isActive) {
                item.classList.add('active');
                content.style.maxHeight = `${content.scrollHeight}px`;
            }
        });
    });

    /* ===================================================
13. HERO BACKGROUND SLIDER (Efecto Cinemático)
    =================================================== */
    const heroSlides = document.querySelectorAll('.hero-slide');
    let currentHeroSlide = 0;
    const heroSlideInterval = 5000;

    if (heroSlides.length > 1) {
        setInterval(() => {
            heroSlides[currentHeroSlide].classList.remove('active');
            currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
            heroSlides[currentHeroSlide].classList.add('active');
        }, heroSlideInterval);
    }

    /* ===================================================
14. GESTIÓN DE COOKIES, AVISO DE PRIVACIDAD Y ANALÍTICA (GA4 / ADS)
    =================================================== */
    const COOKIE_KEY = 'cgr_cookie_consent';
    // Reemplaza estos IDs cuando actives Google Analytics 4 y Google Ads en tu dominio .com.mx
    const GA4_MEASUREMENT_ID = 'G-XXXXXXXXXX';
    const GOOGLE_ADS_ID = 'AW-XXXXXXXXXX';

    const cookieBanner = document.getElementById('cookie-banner');
    const cookieAcceptBtn = document.getElementById('cookie-accept');
    const cookieRejectBtn = document.getElementById('cookie-reject');
    const openCookiesFooter = document.getElementById('open-cookies-footer');

    const privacyModal = document.getElementById('privacy-modal');
    const openPrivacyCookie = document.getElementById('open-privacy-cookie');
    const openPrivacyFooter = document.getElementById('open-privacy-footer');
    const closePrivacyModal = document.getElementById('close-privacy-modal');
    const acceptPrivacyBtn = document.getElementById('accept-privacy-btn');

    let analyticsLoaded = false;

    function initAnalytics() {
        if (analyticsLoaded) return;
        if (!GA4_MEASUREMENT_ID || GA4_MEASUREMENT_ID === 'G-XXXXXXXXXX') return;

        analyticsLoaded = true;
        const gtagScript = document.createElement('script');
        gtagScript.async = true;
        gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
        document.head.appendChild(gtagScript);

        window.dataLayer = window.dataLayer || [];
        function gtag() { window.dataLayer.push(arguments); }
        window.gtag = gtag;

        gtag('js', new Date());
        gtag('config', GA4_MEASUREMENT_ID, { anonymize_ip: true });

        if (GOOGLE_ADS_ID && GOOGLE_ADS_ID !== 'AW-XXXXXXXXXX') {
            gtag('config', GOOGLE_ADS_ID);
        }
    }

    // Rastreo de conversiones en botones de WhatsApp (para medir leads orgánicos vs Ads)
    const whatsappButtons = document.querySelectorAll('.track-whatsapp');
    whatsappButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const source = btn.getAttribute('data-source') || 'general';
            if (typeof window.gtag === 'function') {
                window.gtag('event', 'generate_lead', {
                    event_category: 'Contacto',
                    event_label: `WhatsApp_${source}`,
                    value: 1
                });
            }
        });
    });

    const savedConsent = localStorage.getItem(COOKIE_KEY);
    if (!savedConsent && cookieBanner) {
        setTimeout(() => {
            cookieBanner.hidden = false;
        }, 800);
    } else if (savedConsent === 'accepted') {
        initAnalytics();
    }

    if (cookieAcceptBtn) {
        cookieAcceptBtn.addEventListener('click', () => {
            localStorage.setItem(COOKIE_KEY, 'accepted');
            if (cookieBanner) cookieBanner.hidden = true;
            initAnalytics();
        });
    }

    if (cookieRejectBtn) {
        cookieRejectBtn.addEventListener('click', () => {
            localStorage.setItem(COOKIE_KEY, 'necessary');
            if (cookieBanner) cookieBanner.hidden = true;
        });
    }

    if (openCookiesFooter && cookieBanner) {
        openCookiesFooter.addEventListener('click', () => {
            cookieBanner.hidden = false;
        });
    }

    // Control del Modal de Aviso de Privacidad
    function openPrivacy() {
        if (!privacyModal) return;
        privacyModal.classList.add('active');
        privacyModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closePrivacy() {
        if (!privacyModal) return;
        privacyModal.classList.remove('active');
        privacyModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    if (openPrivacyCookie) openPrivacyCookie.addEventListener('click', openPrivacy);
    if (openPrivacyFooter) openPrivacyFooter.addEventListener('click', openPrivacy);
    if (closePrivacyModal) closePrivacyModal.addEventListener('click', closePrivacy);
    if (acceptPrivacyBtn) acceptPrivacyBtn.addEventListener('click', closePrivacy);

    if (privacyModal) {
        privacyModal.addEventListener('click', (e) => {
            if (e.target === privacyModal) closePrivacy();
        });
    }
});