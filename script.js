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

        // Sticky Header
        if (header) {
            if (scrollTop > 50) header.classList.add('scrolled');
            else header.classList.remove('scrolled');
        }

        // Barra de progreso de lectura
        if (scrollProgress) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            scrollProgress.style.width = `${scrollPercent}%`;
        }

        // ScrollSpy: Actualiza el enlace activo en el navbar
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
    const words = ["Obra Civil.", "Remodelaciones.", "Mantenimiento.", "Soluciones Integrales."];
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
                    // Agrega "+" solo a cifras menores a 50 (ej. 25+ años) y deja 100 limpio para porcentajes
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
       7. GALERÍA JS FILTER
    =================================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.9)';
                    setTimeout(() => { item.style.display = 'none'; }, 400);
                }
            });
        });
    });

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
});