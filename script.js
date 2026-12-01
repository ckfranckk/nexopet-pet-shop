document.addEventListener('DOMContentLoaded', () => {
    /* ---------- Menu mobile ---------- */
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileNav = document.getElementById('menu-mobile');
    const header = document.querySelector('.main-header');
    const desktopQuery = window.matchMedia('(min-width: 1025px)');

    const closeMenu = () => {
        if (!menuToggle || !mobileNav) return;
        mobileNav.setAttribute('hidden', '');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menu');
        document.body.classList.remove('menu-open');
    };

    if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', () => {
            const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
            if (isOpen) {
                closeMenu();
                return;
            }
            mobileNav.removeAttribute('hidden');
            menuToggle.setAttribute('aria-expanded', 'true');
            menuToggle.setAttribute('aria-label', 'Fechar menu');
            document.body.classList.add('menu-open');
        });

        mobileNav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
                closeMenu();
                menuToggle.focus();
            }
        });

        document.addEventListener('click', (event) => {
            if (menuToggle.getAttribute('aria-expanded') === 'true' && header && !header.contains(event.target)) {
                closeMenu();
            }
        });

        desktopQuery.addEventListener('change', (event) => {
            if (event.matches) closeMenu();
        });
    }

    /* ---------- Header ao rolar ---------- */
    if (header) {
        const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    /* ---------- Horário de funcionamento ---------- */
    // Segunda a sexta: 07:45–12:00 e 13:15–18:00
    // Sábado: 07:45–12:00 | Domingo: fechado
    const businessHours = {
        0: [], // domingo
        1: [{ open: '07:45', close: '12:00' }, { open: '13:15', close: '18:00' }],
        2: [{ open: '07:45', close: '12:00' }, { open: '13:15', close: '18:00' }],
        3: [{ open: '07:45', close: '12:00' }, { open: '13:15', close: '18:00' }],
        4: [{ open: '07:45', close: '12:00' }, { open: '13:15', close: '18:00' }],
        5: [{ open: '07:45', close: '12:00' }, { open: '13:15', close: '18:00' }],
        6: [{ open: '07:45', close: '12:00' }] // sábado
    };

    const dayNames = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
    const weekdayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

    const toMinutes = (time) => {
        const [hours, minutes] = time.split(':').map(Number);
        return hours * 60 + minutes;
    };

    const getHorizontinaNow = () => {
        const parts = new Intl.DateTimeFormat('en-US', {
            timeZone: 'America/Sao_Paulo',
            weekday: 'short',
            hour: '2-digit',
            minute: '2-digit',
            hourCycle: 'h23'
        }).formatToParts(new Date());

        const weekday = parts.find((part) => part.type === 'weekday').value;
        const hour = parseInt(parts.find((part) => part.type === 'hour').value, 10);
        const minute = parseInt(parts.find((part) => part.type === 'minute').value, 10);

        return {
            day: weekdayMap[weekday] !== undefined ? weekdayMap[weekday] : new Date().getDay(),
            minutes: hour * 60 + minute
        };
    };

    const statusBadge = document.getElementById('shop-status');
    const statusText = statusBadge ? statusBadge.querySelector('.status-text') : null;

    const renderStatus = ({ day, minutes }) => {
        if (!statusBadge || !statusText) return;

        const today = businessHours[day] || [];
        let closesAt = null;
        let nextOpen = null;

        for (const slot of today) {
            const open = toMinutes(slot.open);
            const close = toMinutes(slot.close);
            if (minutes >= open && minutes < close) {
                closesAt = slot.close;
                break;
            }
            if (minutes < open && (nextOpen === null || open < toMinutes(nextOpen))) {
                nextOpen = slot.open;
            }
        }

        let message = 'Fechado agora';
        let isOpen = false;

        if (closesAt) {
            isOpen = true;
            message = `Aberto agora · fecha às ${closesAt}`;
        } else if (nextOpen) {
            message = `Fechado agora · abre às ${nextOpen}`;
        } else {
            for (let offset = 1; offset <= 7; offset += 1) {
                const nextDay = (day + offset) % 7;
                const slots = businessHours[nextDay] || [];
                if (slots.length > 0) {
                    const when = offset === 1 ? 'amanhã' : `na ${dayNames[nextDay]}`;
                    message = `Fechado agora · abre ${when} às ${slots[0].open}`;
                    break;
                }
            }
        }

        statusBadge.classList.toggle('is-open', isOpen);
        statusBadge.classList.toggle('is-closed', !isOpen);
        if (statusText.textContent !== message) {
            statusText.textContent = message;
        }
    };

    const highlightToday = (day) => {
        const rows = document.querySelectorAll('.hours-table tr[data-weekdays]');
        rows.forEach((row) => {
            const days = row.dataset.weekdays.split(',').map(Number);
            const isToday = days.includes(day);
            row.classList.toggle('is-today', isToday);
            row.querySelectorAll('.today-badge').forEach((badge) => badge.remove());

            if (isToday) {
                const label = document.createElement('span');
                label.className = 'today-badge';
                label.textContent = 'hoje';
                const heading = row.querySelector('th');
                if (heading) heading.appendChild(label);
            }
        });
    };

    if (statusBadge) {
        const updateClock = () => {
            const now = getHorizontinaNow();
            renderStatus(now);
            highlightToday(now.day);
        };

        updateClock();
        window.setInterval(updateClock, 60000);
    }

    /* ---------- Ano no rodapé ---------- */
    const year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());

    /* ---------- Entrada dos blocos ---------- */
    const revealItems = document.querySelectorAll('[data-reveal]');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if ('IntersectionObserver' in window && !reduceMotion) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

        revealItems.forEach((item) => revealObserver.observe(item));
    } else {
        revealItems.forEach((item) => item.classList.add('is-visible'));
    }

    /* ---------- Navegação ativa ---------- */
    const navLinks = Array.from(document.querySelectorAll('.desktop-nav a[href^="#"], .mobile-nav a[href^="#"]'));
    const navSections = Array.from(document.querySelectorAll('main section[id]')).filter((section) =>
        section.id === 'inicio' || navLinks.some((link) => link.getAttribute('href') === `#${section.id}`)
    );

    if (navSections.length > 0) {
        const clearActive = () => {
            navLinks.forEach((link) => link.removeAttribute('aria-current'));
        };

        const setActive = (id) => {
            navLinks.forEach((link) => {
                if (link.getAttribute('href') === `#${id}`) {
                    link.setAttribute('aria-current', 'location');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        };

        const updateActiveSection = () => {
            const threshold = 220;
            let current = null;

            for (const section of navSections) {
                if (section.getBoundingClientRect().top <= threshold) {
                    current = section;
                }
            }

            if (!current || current.id === 'inicio') {
                clearActive();
            } else {
                setActive(current.id);
            }
        };

        let scrollFrame = 0;
        const onScroll = () => {
            if (scrollFrame) return;
            scrollFrame = window.requestAnimationFrame(() => {
                scrollFrame = 0;
                updateActiveSection();
            });
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('scrollend', updateActiveSection);
        window.addEventListener('resize', updateActiveSection);
        window.addEventListener('hashchange', updateActiveSection);

        navLinks.forEach((link) => {
            link.addEventListener('click', () => {
                const href = link.getAttribute('href') || '';
                if (!href.startsWith('#')) return;
                const id = href.slice(1);
                if (id === 'inicio') {
                    clearActive();
                } else {
                    setActive(id);
                }
            });
        });

        document.querySelectorAll('a[href="#inicio"]').forEach((link) => {
            link.addEventListener('click', clearActive);
        });

        updateActiveSection();
    }
});
