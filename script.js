/* ==========================================================================
   GAME ZONE - CORE INTERACTIVE JAVASCRIPT (script.js)
   Features:
   1. Contact Form Validation (Required, Email, Mobile Number, Length)
   2. Light Mode / Dark Mode Switcher (with localStorage persistence)
   3. Interactive Responsive Navigation Menu
   4. Gallery Image Slider & Lightbox Preview Modal
   5. Site-Wide Search Functionality
   ========================================================================== */

(function () {
    'use strict';

    /* ----------------------------------------------------------------------
       1. LIGHT MODE / DARK MODE THEME TOGGLE
       ---------------------------------------------------------------------- */
    const THEME_KEY = 'gz-theme';

    function applyTheme(theme) {
        const isLight = theme === 'light';
        document.documentElement.setAttribute('data-theme', isLight ? 'light' : 'dark');

        const toggleBtns = document.querySelectorAll('#theme-toggle, .js-theme-toggle');
        toggleBtns.forEach(function (btn) {
            btn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
            btn.setAttribute('title', isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode');
            const iconSpan = btn.querySelector('.theme-icon');
            const labelSpan = btn.querySelector('.nav-util-label');
            if (iconSpan) iconSpan.textContent = isLight ? '🌙' : '☀️';
            if (labelSpan) labelSpan.textContent = isLight ? 'Dark' : 'Light';
        });
    }

    function initThemeToggle() {
        let saved = 'dark';
        try {
            saved = localStorage.getItem(THEME_KEY) || 'dark';
        } catch (err) {
            saved = 'dark';
        }
        applyTheme(saved);

        document.addEventListener('click', function (e) {
            const btn = e.target.closest('#theme-toggle, .js-theme-toggle');
            if (!btn) return;
            const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
            const next = current === 'light' ? 'dark' : 'light';
            applyTheme(next);
            try {
                localStorage.setItem(THEME_KEY, next);
            } catch (err) {
                // Ignore storage restriction in private browsing
            }
        });
    }

    /* ----------------------------------------------------------------------
       2. INTERACTIVE RESPONSIVE NAVIGATION MENU
       ---------------------------------------------------------------------- */
    function initMobileNav() {
        const toggleBtn = document.getElementById('nav-toggle-btn');
        const navbar = document.getElementById('primary-navbar');
        if (!toggleBtn || !navbar) return;

        function setMenuOpen(open) {
            navbar.classList.toggle('is-open', open);
            toggleBtn.classList.toggle('is-active', open);
            toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        }

        toggleBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            const isOpen = navbar.classList.contains('is-open');
            setMenuOpen(!isOpen);
        });

        // Close menu when clicking any navigation link
        navbar.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                setMenuOpen(false);
            });
        });

        // Close menu when clicking outside header
        document.addEventListener('click', function (e) {
            if (!navbar.classList.contains('is-open')) return;
            if (!e.target.closest('.header')) {
                setMenuOpen(false);
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && navbar.classList.contains('is-open')) {
                setMenuOpen(false);
            }
        });

        // Reset on desktop width
        window.addEventListener('resize', function () {
            if (window.innerWidth > 768 && navbar.classList.contains('is-open')) {
                setMenuOpen(false);
            }
        });
    }

    /* ----------------------------------------------------------------------
       3. CONTACT FORM VALIDATION
       ---------------------------------------------------------------------- */
    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const NAME_REGEX = /^[a-zA-Z\s'-]{2,50}$/;

    function normalizePhoneDigits(value) {
        return value.replace(/[\s\-().+]/g, '');
    }

    function setContactFieldState(group, isValid, message) {
        if (!group) return;
        const errorEl = group.querySelector('.field-error');
        group.classList.remove('is-invalid', 'is-valid', 'shake-field');

        if (isValid) {
            group.classList.add('is-valid');
            if (errorEl) errorEl.textContent = '';
        } else {
            group.classList.add('is-invalid');
            void group.offsetWidth;
            group.classList.add('shake-field');
            if (errorEl) errorEl.textContent = '⚠ ' + message;
        }
    }

    function initContactForm() {
        const form = document.getElementById('contact-form');
        if (!form) return;

        const nameInput = document.getElementById('contact-name');
        const emailInput = document.getElementById('contact-email');
        const mobileInput = document.getElementById('contact-mobile');
        const subjectInput = document.getElementById('contact-subject');
        const messageInput = document.getElementById('contact-message');
        const banner = document.getElementById('contact-status');

        function validateName() {
            const val = nameInput.value.trim();
            const group = nameInput.closest('.form-group');
            if (!val) {
                setContactFieldState(group, false, 'Full name is required.');
                return false;
            }
            if (!NAME_REGEX.test(val)) {
                setContactFieldState(group, false, 'Enter 2–50 letters only (spaces, hyphens, apostrophes allowed).');
                return false;
            }
            setContactFieldState(group, true, '');
            return true;
        }

        function validateEmail() {
            const val = emailInput.value.trim();
            const group = emailInput.closest('.form-group');
            if (!val) {
                setContactFieldState(group, false, 'Email address is required.');
                return false;
            }
            if (!EMAIL_REGEX.test(val)) {
                setContactFieldState(group, false, 'Please enter a valid email address.');
                return false;
            }
            setContactFieldState(group, true, '');
            return true;
        }

        function validateMobile() {
            const raw = mobileInput.value.trim();
            const digits = normalizePhoneDigits(raw);
            const group = mobileInput.closest('.form-group');
            if (!raw) {
                setContactFieldState(group, false, 'Mobile number is required.');
                return false;
            }
            if (!/^[0-9]{10,15}$/.test(digits)) {
                setContactFieldState(group, false, 'Enter a valid mobile number (10–15 digits).');
                return false;
            }
            setContactFieldState(group, true, '');
            return true;
        }

        function validateSubject() {
            const val = subjectInput.value.trim();
            const group = subjectInput.closest('.form-group');
            if (!val) {
                setContactFieldState(group, false, 'Subject is required.');
                return false;
            }
            if (val.length < 3) {
                setContactFieldState(group, false, 'Subject must be at least 3 characters.');
                return false;
            }
            setContactFieldState(group, true, '');
            return true;
        }

        function validateMessage() {
            const val = messageInput.value.trim();
            const group = messageInput.closest('.form-group');
            if (!val) {
                setContactFieldState(group, false, 'Message is required.');
                return false;
            }
            if (val.length < 10) {
                setContactFieldState(group, false, 'Please write at least 10 characters in your message.');
                return false;
            }
            setContactFieldState(group, true, '');
            return true;
        }

        nameInput.addEventListener('blur', validateName);
        emailInput.addEventListener('blur', validateEmail);
        mobileInput.addEventListener('blur', validateMobile);
        subjectInput.addEventListener('blur', validateSubject);
        messageInput.addEventListener('blur', validateMessage);

        [
            [nameInput, validateName],
            [emailInput, validateEmail],
            [mobileInput, validateMobile],
            [subjectInput, validateSubject],
            [messageInput, validateMessage]
        ].forEach(function (pair) {
            pair[0].addEventListener('input', function () {
                if (pair[0].closest('.form-group').classList.contains('is-invalid')) {
                    pair[1]();
                }
            });
        });

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const checks = [
                validateName(),
                validateEmail(),
                validateMobile(),
                validateSubject(),
                validateMessage()
            ];

            banner.classList.remove('show-success', 'show-error');
            if (checks.includes(false)) {
                banner.innerHTML = '<span>⚠ Please fix the highlighted fields before sending your message.</span>';
                void banner.offsetWidth;
                banner.classList.add('show-error');
                const firstInvalid = form.querySelector('.is-invalid input, .is-invalid textarea');
                if (firstInvalid) firstInvalid.focus();
                return;
            }

            const sender = nameInput.value.trim();
            banner.innerHTML = '<span>✔ Message sent! Thanks, <strong>' + escapeHtml(sender) + '</strong>. Our support team will reply within 24 hours.</span>';
            void banner.offsetWidth;
            banner.classList.add('show-success');
            form.reset();
            form.querySelectorAll('.form-group').forEach(function (g) {
                g.classList.remove('is-valid', 'is-invalid');
            });
        });
    }

    /* ----------------------------------------------------------------------
       4. IMAGE SLIDER & GALLERY LIGHTBOX PREVIEW
       ---------------------------------------------------------------------- */
    function initGallerySliderAndLightbox() {
        const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
        const sliderTrack = document.getElementById('slider-track');
        if (!galleryItems.length && !sliderTrack) return;

        const items = galleryItems.map(function (el) {
            const img = el.querySelector('img');
            const titleEl = el.querySelector('.gallery-title');
            const tagEl = el.querySelector('.gallery-tag');
            return {
                src: img ? img.getAttribute('src') : '',
                alt: img ? img.getAttribute('alt') : 'Gallery Image',
                title: titleEl ? titleEl.textContent.trim() : 'Gallery Image',
                tag: tagEl ? tagEl.textContent.trim() : 'Showcase'
            };
        });

        // Build slider slides from gallery items if slider exists
        let currentSlide = 0;
        let autoPlayId = null;
        let isPlaying = true;

        const dotsWrap = document.getElementById('slider-dots');
        const counterEl = document.getElementById('slider-counter');
        const prevBtn = document.getElementById('slider-prev');
        const nextBtn = document.getElementById('slider-next');
        const autoBtn = document.getElementById('slider-autoplay');

        function renderSlide(index) {
            if (!sliderTrack || !items.length) return;
            currentSlide = (index + items.length) % items.length;
            sliderTrack.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';

            if (dotsWrap) {
                dotsWrap.querySelectorAll('.slider-dot').forEach(function (dot, i) {
                    dot.classList.toggle('active', i === currentSlide);
                });
            }
            if (counterEl) {
                counterEl.textContent = (currentSlide + 1) + ' / ' + items.length;
            }
        }

        function startAutoPlay() {
            stopAutoPlay();
            if (!isPlaying || !sliderTrack || items.length < 2) return;
            autoPlayId = setInterval(function () {
                renderSlide(currentSlide + 1);
            }, 4500);
        }

        function stopAutoPlay() {
            if (autoPlayId) {
                clearInterval(autoPlayId);
                autoPlayId = null;
            }
        }

        if (sliderTrack && items.length) {
            items.forEach(function (item, idx) {
                const slide = document.createElement('div');
                slide.className = 'slider-slide';
                slide.innerHTML =
                    '<img src="' + escapeAttr(item.src) + '" alt="' + escapeAttr(item.alt) + '"/>' +
                    '<div class="slider-caption">' +
                    '<div><h3>' + escapeHtml(item.title) + '</h3><p>' + escapeHtml(item.tag) + '</p></div>' +
                    '<span class="slider-hint">Click to Enlarge 🔍</span>' +
                    '</div>';
                slide.addEventListener('click', function () {
                    openLightbox(idx);
                });
                sliderTrack.appendChild(slide);

                if (dotsWrap) {
                    const dot = document.createElement('button');
                    dot.type = 'button';
                    dot.className = 'slider-dot' + (idx === 0 ? ' active' : '');
                    dot.setAttribute('aria-label', 'Go to slide ' + (idx + 1));
                    dot.addEventListener('click', function () {
                        renderSlide(idx);
                        startAutoPlay();
                    });
                    dotsWrap.appendChild(dot);
                }
            });

            if (prevBtn) {
                prevBtn.addEventListener('click', function () {
                    renderSlide(currentSlide - 1);
                    startAutoPlay();
                });
            }
            if (nextBtn) {
                nextBtn.addEventListener('click', function () {
                    renderSlide(currentSlide + 1);
                    startAutoPlay();
                });
            }
            if (autoBtn) {
                autoBtn.addEventListener('click', function () {
                    isPlaying = !isPlaying;
                    autoBtn.textContent = isPlaying ? '⏸ Pause' : '▶ Play';
                    if (isPlaying) {
                        startAutoPlay();
                    } else {
                        stopAutoPlay();
                    }
                });
            }

            renderSlide(0);
            startAutoPlay();
        }

        // Gallery Lightbox Preview Modal
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox-modal';
        lightbox.id = 'gallery-lightbox';
        lightbox.setAttribute('role', 'dialog');
        lightbox.setAttribute('aria-modal', 'true');
        lightbox.setAttribute('aria-label', 'Image Preview');
        lightbox.innerHTML =
            '<div class="lightbox-dialog">' +
            '<button type="button" class="lightbox-close" aria-label="Close Preview">✕</button>' +
            '<div class="lightbox-img-wrap"><img id="lightbox-img" src="" alt=""/></div>' +
            '<div class="lightbox-footer">' +
            '<div><h3 class="lightbox-title" id="lightbox-title"></h3><span class="lightbox-tag" id="lightbox-tag"></span></div>' +
            '<div class="lightbox-nav">' +
            '<button type="button" class="btn btn-sm btn-explore" id="lightbox-prev">‹ Prev</button>' +
            '<span class="slider-counter" id="lightbox-counter">1 / 1</span>' +
            '<button type="button" class="btn btn-sm btn-explore" id="lightbox-next">Next ›</button>' +
            '</div></div></div>';
        document.body.appendChild(lightbox);

        const lbImg = document.getElementById('lightbox-img');
        const lbTitle = document.getElementById('lightbox-title');
        const lbTag = document.getElementById('lightbox-tag');
        const lbCounter = document.getElementById('lightbox-counter');
        const lbPrev = document.getElementById('lightbox-prev');
        const lbNext = document.getElementById('lightbox-next');
        const lbClose = lightbox.querySelector('.lightbox-close');
        let lbIndex = 0;

        function showLightboxItem(index) {
            if (!items.length) return;
            lbIndex = (index + items.length) % items.length;
            const item = items[lbIndex];
            lbImg.src = item.src;
            lbImg.alt = item.alt;
            lbTitle.textContent = item.title;
            lbTag.textContent = item.tag;
            lbCounter.textContent = (lbIndex + 1) + ' / ' + items.length;
        }

        function openLightbox(index) {
            showLightboxItem(index);
            lightbox.classList.add('is-open');
            document.body.style.overflow = 'hidden';
        }

        function closeLightbox() {
            lightbox.classList.remove('is-open');
            document.body.style.overflow = '';
        }

        galleryItems.forEach(function (card, idx) {
            card.setAttribute('tabindex', '0');
            card.setAttribute('role', 'button');
            card.setAttribute('aria-label', 'Preview ' + items[idx].title);
            card.addEventListener('click', function () {
                openLightbox(idx);
            });
            card.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(idx);
                }
            });
        });

        lbPrev.addEventListener('click', function () { showLightboxItem(lbIndex - 1); });
        lbNext.addEventListener('click', function () { showLightboxItem(lbIndex + 1); });
        lbClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', function (e) {
            if (e.target === lightbox) closeLightbox();
        });

        document.addEventListener('keydown', function (e) {
            if (!lightbox.classList.contains('is-open')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') showLightboxItem(lbIndex - 1);
            if (e.key === 'ArrowRight') showLightboxItem(lbIndex + 1);
        });
    }

    /* ----------------------------------------------------------------------
       5. SITE-WIDE SEARCH FUNCTIONALITY
       ---------------------------------------------------------------------- */
    const SEARCH_CATALOG = [
        // Featured Games
        { title: 'Grand Theft Auto (GTA)', category: 'Games', desc: 'Open-world crime thriller in Action division (4.9/5).', url: 'games.html', keywords: 'gta grand theft auto action open world' },
        { title: 'Minecraft', category: 'Games', desc: 'Blocky voxel world building & adventure exploration (4.8/5).', url: 'games.html', keywords: 'minecraft adventure sandbox blocks' },
        { title: 'PUBG: Battlegrounds', category: 'Games', desc: 'Military tactical battle royale combat (4.7/5).', url: 'games.html', keywords: 'pubg battlegrounds action shooter battle royale' },
        { title: 'Need for Speed', category: 'Games', desc: 'Custom supercars and neon street racing (4.6/5).', url: 'games.html', keywords: 'need for speed nfs racing supercars' },
        { title: 'EA Sports FC / FIFA', category: 'Games', desc: 'Authentic soccer leagues and tournaments (4.8/5).', url: 'games.html', keywords: 'fifa ea sports fc soccer football' },
        { title: 'Call of Duty', category: 'Games', desc: 'First-person military firepower & multiplayer (4.9/5).', url: 'games.html', keywords: 'call of duty cod fps action' },

        // Game Divisions
        { title: 'Action Division', category: 'Divisions', desc: 'Fast-paced combat: GTA, PUBG, Call of Duty, Free Fire.', url: 'divisions.html', keywords: 'action combat free fire gta pubg cod' },
        { title: 'Racing Division', category: 'Divisions', desc: 'High-speed supercars: Need for Speed, Forza Horizon, Asphalt.', url: 'divisions.html', keywords: 'racing speed forza horizon asphalt nfs' },
        { title: 'Sports Division', category: 'Divisions', desc: 'Championship leagues: FIFA, Cricket, WWE, NBA.', url: 'divisions.html', keywords: 'sports athletics cricket wwe nba fifa' },
        { title: 'Adventure Division', category: 'Divisions', desc: 'Exploration & quests: Minecraft, Zelda, Tomb Raider.', url: 'divisions.html', keywords: 'adventure journey zelda tomb raider minecraft' },
        { title: 'Strategy Division', category: 'Divisions', desc: 'Tactical empires: Clash of Clans, Age of Empires, Civilization.', url: 'divisions.html', keywords: 'strategy tactics clash of clans age of empires civilization' },

        // Gallery Items
        { title: 'RGB Battlestation', category: 'Gallery', desc: 'PC Gaming dual monitors & mechanical keyboard setup.', url: 'gallery.html', keywords: 'rgb battlestation pc gaming setup monitor' },
        { title: 'Next-Gen Controller', category: 'Gallery', desc: 'Wireless game controller hardware showcase.', url: 'gallery.html', keywords: 'controller hardware wireless gamepad' },
        { title: 'Esports Arena', category: 'Gallery', desc: 'Competitive tournaments and neon arena lighting.', url: 'gallery.html', keywords: 'esports arena tournaments competition' },
        { title: 'Sim Racing Cockpit', category: 'Gallery', desc: 'Simulation steering wheel racing rig.', url: 'gallery.html', keywords: 'sim racing cockpit steering wheel' },
        { title: 'Cyber Warrior', category: 'Gallery', desc: 'Futuristic neon cyber character game art.', url: 'gallery.html', keywords: 'cyber warrior art character neon' },
        { title: 'Console Lounge', category: 'Gallery', desc: 'Living room console gaming gear & accessories.', url: 'gallery.html', keywords: 'console lounge living room gear' },

        // Pages & Services
        { title: 'Home & Weekly Tournaments', category: 'Pages', desc: '500+ top titles, 5 divisions, zero-lag updates & weekly tournaments.', url: 'home.html', keywords: 'home hero tournaments top titles zero lag' },
        { title: 'About Game Zone', category: 'Pages', desc: 'Our mission, gaming community, categories, and platform overview.', url: 'about.html', keywords: 'about community mission who we are' },
        { title: 'Contact & Support (support@gamezone.gg)', category: 'Pages', desc: 'Cyber City Zone 404, 24h response time & Discord support.', url: 'contact.html', keywords: 'contact support email discord help headquarters' },
        { title: 'Gamer Login', category: 'Pages', desc: 'Sign in to your Game Zone gamer account.', url: 'login.html', keywords: 'login sign in account password' },
        { title: 'Gamer Registration', category: 'Pages', desc: 'Create your free gamer profile and join the league.', url: 'register.html', keywords: 'register sign up join profile' }
    ];

    function initSiteSearch() {
        const openBtn = document.getElementById('search-open-btn');
        if (!openBtn) return;

        const modal = document.createElement('div');
        modal.className = 'search-modal';
        modal.id = 'search-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-label', 'Search Game Zone');
        modal.innerHTML =
            '<div class="search-dialog">' +
            '<div class="search-header">' +
            '<span aria-hidden="true">🔍</span>' +
            '<input type="search" id="site-search-input" class="search-input-field" placeholder="Search games, divisions, gallery, support..."/>' +
            '<button type="button" class="search-close" aria-label="Close Search">✕</button>' +
            '</div>' +
            '<div class="search-chips" id="search-chips">' +
            '<button type="button" class="search-chip active" data-cat="All">All</button>' +
            '<button type="button" class="search-chip" data-cat="Games">Games</button>' +
            '<button type="button" class="search-chip" data-cat="Divisions">Divisions</button>' +
            '<button type="button" class="search-chip" data-cat="Gallery">Gallery</button>' +
            '<button type="button" class="search-chip" data-cat="Pages">Pages &amp; Support</button>' +
            '</div>' +
            '<div class="search-results" id="search-results"></div>' +
            '</div>';
        document.body.appendChild(modal);

        const input = document.getElementById('site-search-input');
        const resultsEl = document.getElementById('search-results');
        const closeBtn = modal.querySelector('.search-close');
        const chips = modal.querySelectorAll('.search-chip');
        let activeCategory = 'All';

        function renderResults() {
            const q = input.value.trim().toLowerCase();
            const matches = SEARCH_CATALOG.filter(function (item) {
                const catMatch = activeCategory === 'All' || item.category === activeCategory;
                if (!catMatch) return false;
                if (!q) return true;
                return (
                    item.title.toLowerCase().includes(q) ||
                    item.desc.toLowerCase().includes(q) ||
                    item.category.toLowerCase().includes(q) ||
                    item.keywords.toLowerCase().includes(q)
                );
            });

            if (!matches.length) {
                resultsEl.innerHTML = '<div class="search-empty">No results found for "<strong>' + escapeHtml(input.value.trim()) + '</strong>". Try "GTA", "Racing", "Gallery", or "Contact".</div>';
                return;
            }

            resultsEl.innerHTML = matches.map(function (item) {
                return (
                    '<a class="search-result-item" href="' + escapeAttr(item.url) + '">' +
                    '<div>' +
                    '<div class="search-result-title">' + escapeHtml(item.title) + '</div>' +
                    '<div class="search-result-desc">' + escapeHtml(item.desc) + '</div>' +
                    '</div>' +
                    '<span class="search-result-badge">' + escapeHtml(item.category) + '</span>' +
                    '</a>'
                );
            }).join('');
        }

        function openSearch() {
            modal.classList.add('is-open');
            document.body.style.overflow = 'hidden';
            renderResults();
            setTimeout(function () { input.focus(); }, 30);
        }

        function closeSearch() {
            modal.classList.remove('is-open');
            document.body.style.overflow = '';
        }

        openBtn.addEventListener('click', openSearch);
        closeBtn.addEventListener('click', closeSearch);
        modal.addEventListener('click', function (e) {
            if (e.target === modal) closeSearch();
        });

        input.addEventListener('input', renderResults);

        chips.forEach(function (chip) {
            chip.addEventListener('click', function () {
                chips.forEach(function (c) { c.classList.remove('active'); });
                chip.classList.add('active');
                activeCategory = chip.getAttribute('data-cat') || 'All';
                renderResults();
            });
        });

        document.addEventListener('keydown', function (e) {
            const tag = document.activeElement ? document.activeElement.tagName : '';
            const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                openSearch();
            } else if (e.key === '/' && !isTyping && !modal.classList.contains('is-open')) {
                e.preventDefault();
                openSearch();
            } else if (e.key === 'Escape' && modal.classList.contains('is-open')) {
                closeSearch();
            }
        });
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function escapeAttr(str) {
        return escapeHtml(str);
    }

    document.addEventListener('DOMContentLoaded', function () {
        initThemeToggle();
        initMobileNav();
        initContactForm();
        initGallerySliderAndLightbox();
        initSiteSearch();
    });
})();
