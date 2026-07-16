// ===========================
// JAYSHUAZ POSTER — ANIMATIONS v2
// Full interactivity: Modal, WhatsApp, Nav, Particles
// ===========================

document.addEventListener('DOMContentLoaded', () => {

    // ==============================
    // 0. PRELOADER
    // ==============================
    const preloader = document.getElementById('preloader');
    if (preloader) {
        // Prevent scroll during load
        document.body.style.overflow = 'hidden';
        
        setTimeout(() => {
            preloader.classList.add('hidden');
            document.body.style.overflow = '';
            
            // Remove from DOM after transition
            setTimeout(() => preloader.remove(), 700);
        }, 2000);
    }

    // ==============================
    // 1. NAVBAR — Scroll & Mobile
    // ==============================
    const navbar = document.getElementById('navbar');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileNav = document.getElementById('mobileNav');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            mobileMenu.classList.toggle('open');
            mobileNav.classList.toggle('open');
        });
    }

    // Close mobile menu on link click
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            mobileNav.classList.remove('open');
        });
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const position = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top: position, behavior: 'smooth' });
            }
        });
    });

    // ==============================
    // 2. SERVICE REQUEST MODAL
    // ==============================
    const modal = document.getElementById('serviceModal');
    const modalForm = document.getElementById('serviceForm');
    const modalSuccess = document.getElementById('modalSuccess');
    const modalClose = document.getElementById('modalClose');
    const successClose = document.getElementById('successClose');

    function openModal(preselectedService) {
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';

        // Reset to form state
        modalForm.style.display = '';
        modalSuccess.classList.remove('show');

        // Pre-select service if provided
        if (preselectedService) {
            document.querySelectorAll('.checkbox-card input').forEach(cb => {
                const label = cb.closest('.checkbox-card').querySelector('.cb-text').textContent.trim();
                if (label === preselectedService || preselectedService === 'Full Package') {
                    cb.checked = true;
                }
            });
        }
    }

    function closeModal() {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    }

    // Open modal buttons
    const modalTriggers = [
        'navRequestBtn', 'mobileRequestBtn',
        'heroRequestBtn', 'ctaRequestBtn'
    ];

    modalTriggers.forEach(id => {
        const btn = document.getElementById(id);
        if (btn) {
            btn.addEventListener('click', () => openModal());
        }
    });

    // Service card buttons
    document.querySelectorAll('.card-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            openModal(btn.dataset.service);
        });
    });

    // Close modal
    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (successClose) successClose.addEventListener('click', closeModal);

    // Close on overlay click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // Form submission
    if (modalForm) {
        modalForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const submitBtn = document.getElementById('submitBtn');
            submitBtn.querySelector('.submit-text').textContent = 'Sending...';
            submitBtn.disabled = true;

            // Collect form data
            const formData = new FormData(modalForm);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                properties: formData.get('properties'),
                services: formData.getAll('services'),
                message: formData.get('message')
            };

            // Build WhatsApp message
            const waMessage = [
                `🏠 *New Service Request*`,
                ``,
                `*Name:* ${data.name}`,
                `*Email:* ${data.email}`,
                data.phone ? `*Phone:* ${data.phone}` : '',
                data.properties ? `*Properties:* ${data.properties}` : '',
                data.services.length ? `*Services:* ${data.services.join(', ')}` : '',
                data.message ? `*Details:* ${data.message}` : ''
            ].filter(Boolean).join('\n');

            // Simulate sending (in production, this would be an API call)
            setTimeout(() => {
                // Show success state
                modalForm.style.display = 'none';
                modalSuccess.classList.add('show');

                // Update WhatsApp link with form data
                const waLink = modalSuccess.querySelector('.success-wa-btn');
                if (waLink) {
                    waLink.href = `https://wa.me/254718612803?text=${encodeURIComponent(waMessage)}`;
                }

                // Reset form
                modalForm.reset();
                submitBtn.querySelector('.submit-text').textContent = 'Send Request';
                submitBtn.disabled = false;
            }, 1200);
        });
    }

    // ==============================
    // 3. SCROLL ANIMATIONS
    // ==============================
    const observerOptions = {
        threshold: 0.12,
        rootMargin: '0px 0px -30px 0px'
    };

    const animateOnScroll = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger sibling elements
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                animateOnScroll.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply initial hidden state and observe
    const animElements = document.querySelectorAll('.service-card, .step, .platforms-inner, .cta-content, .section-header');
    animElements.forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.7s ease-out, transform 0.7s ease-out`;

        // Stagger cards
        if (el.classList.contains('service-card')) {
            el.dataset.delay = i * 120;
        } else if (el.classList.contains('step')) {
            el.dataset.delay = i * 100;
        }

        animateOnScroll.observe(el);
    });

    // Inject visible class
    const style = document.createElement('style');
    style.textContent = `.visible { opacity: 1 !important; transform: translateY(0) !important; }`;
    document.head.appendChild(style);

    // ==============================
    // 4. ANIMATED COUNTERS
    // ==============================
    function animateCounter(element, target, duration = 2000) {
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(target * eased);
            element.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = target;
            }
        }

        requestAnimationFrame(update);
    }

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.stat-number[data-count]').forEach((num, i) => {
                    setTimeout(() => {
                        animateCounter(num, parseInt(num.dataset.count));
                    }, i * 200);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) statsObserver.observe(heroStats);

    // ==============================
    // 5. CARD 3D TILT
    // ==============================
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            card.style.transform = `translateY(-6px) perspective(800px) rotateX(${y * -5}deg) rotateY(${x * 5}deg)`;

            // Move glow
            const glow = card.querySelector('.card-glow');
            if (glow) {
                glow.style.top = `${e.clientY - rect.top - 90}px`;
                glow.style.left = `${e.clientX - rect.left - 90}px`;
            }
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // ==============================
    // 6. FLOATING PARTICLES
    // ==============================
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer) {
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.animationDuration = `${6 + Math.random() * 8}s`;
            particle.style.animationDelay = `${Math.random() * 6}s`;
            particle.style.width = `${2 + Math.random() * 3}px`;
            particle.style.height = particle.style.width;
            particle.style.opacity = `${0.2 + Math.random() * 0.4}`;

            // Randomize color
            if (Math.random() > 0.5) {
                particle.style.background = 'rgba(0, 212, 170, 0.5)';
            } else {
                particle.style.background = 'rgba(0, 102, 255, 0.4)';
            }

            particlesContainer.appendChild(particle);
        }
    }

    // ==============================
    // 7. PARALLAX HERO
    // ==============================
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                const heroBg = document.querySelector('.hero-bg');
                if (heroBg && scrollY < 900) {
                    heroBg.style.transform = `translateY(${scrollY * 0.25}px) scale(1.05)`;
                }
                ticking = false;
            });
            ticking = true;
        }
    });

    // ==============================
    // 8. WHATSAPP BUTTON ENTRANCE
    // ==============================
    const waBtn = document.getElementById('whatsappBtn');
    if (waBtn) {
        waBtn.style.opacity = '0';
        waBtn.style.transform = 'scale(0.5) translateY(20px)';
        waBtn.style.transition = 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';

        setTimeout(() => {
            waBtn.style.opacity = '1';
            waBtn.style.transform = 'scale(1) translateY(0)';
        }, 1500);
    }

    // ==============================
    // 9. TYPING EFFECT FOR HERO
    // ==============================
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        const text = heroSubtitle.textContent;
        heroSubtitle.textContent = '';
        heroSubtitle.style.borderRight = '2px solid rgba(0,212,170,0.6)';

        let i = 0;
        function typeChar() {
            if (i < text.length) {
                heroSubtitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeChar, 25);
            } else {
                // Remove cursor after typing
                setTimeout(() => {
                    heroSubtitle.style.borderRight = 'none';
                }, 800);
            }
        }

        // Start after hero fades in
        setTimeout(typeChar, 800);
    }

    console.log('✨ Jayshuaz Poster v2 loaded — all systems go!');
});
