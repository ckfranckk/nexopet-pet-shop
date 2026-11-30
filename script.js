document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) {
        lucide.createIcons({ attrs: { width: 18, height: 18, 'stroke-width': 1.5 } });
    }

    const menuToggle = document.querySelector('.menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const header = document.querySelector('.main-header');

    if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', () => {
            const open = mobileNav.hasAttribute('hidden');
            if (open) {
                mobileNav.removeAttribute('hidden');
                menuToggle.setAttribute('aria-expanded', 'true');
            } else {
                mobileNav.setAttribute('hidden', '');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });

        mobileNav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                mobileNav.setAttribute('hidden', '');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Header state on scroll
    const onScroll = () => {
        if (window.scrollY > 24) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // --- Status do Pet Shop (Aberto / Fechado) ---
    const statusBadge = document.getElementById('shop-status');
    const statusText = statusBadge ? statusBadge.querySelector('.status-text') : null;
    const statusDot = statusBadge ? statusBadge.querySelector('.dot') : null;

    // Horários da NEXOPET (Horizontina - RS, UTC-3)
    // Segunda a Sexta: 07:45-12:00, 13:15-18:00
    // Sábado: 07:45-12:00
    // Domingo: Fechado
    const businessHours = {
        0: [], // Domingo
        1: [{ open: '07:45', close: '12:00' }, { open: '13:15', close: '18:00' }], // Segunda
        2: [{ open: '07:45', close: '12:00' }, { open: '13:15', close: '18:00' }], // Terça
        3: [{ open: '07:45', close: '12:00' }, { open: '13:15', close: '18:00' }], // Quarta
        4: [{ open: '07:45', close: '12:00' }, { open: '13:15', close: '18:00' }], // Quinta
        5: [{ open: '07:45', close: '12:00' }, { open: '13:15', close: '18:00' }], // Sexta
        6: [{ open: '07:45', close: '12:00' }]  // Sábado
    };

    function timeToMinutes(timeStr) {
        const [h, m] = timeStr.split(':').map(Number);
        return h * 60 + m;
    }

    function getCurrentTimeInHorizontina() {
        // Horizontina - RS usa UTC-3 (America/Sao_Paulo)
        const now = new Date();
        const options = { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', hour12: false, weekday: 'short' };
        const formatter = new Intl.DateTimeFormat('pt-BR', options);
        const parts = formatter.formatToParts(now);
        const hour = parseInt(parts.find(p => p.type === 'hour').value);
        const minute = parseInt(parts.find(p => p.type === 'minute').value);
        const weekdayMap = { 'dom': 0, 'seg': 1, 'ter': 2, 'qua': 3, 'qui': 4, 'sex': 5, 'sáb': 6 };
        const weekdayStr = parts.find(p => p.type === 'weekday').value.toLowerCase().slice(0, 3);
        const dayOfWeek = weekdayMap[weekdayStr] !== undefined ? weekdayMap[weekdayStr] : now.getDay();
        return { dayOfWeek, minutes: hour * 60 + minute };
    }

    function updateStatus() {
        if (!statusBadge || !statusText) return;

        const { dayOfWeek, minutes } = getCurrentTimeInHorizontina();
        const todayHours = businessHours[dayOfWeek] || [];
        let isOpen = false;
        let nextOpenTime = null;
        let closesAt = null;

        for (const slot of todayHours) {
            const openMin = timeToMinutes(slot.open);
            const closeMin = timeToMinutes(slot.close);
            if (minutes >= openMin && minutes < closeMin) {
                isOpen = true;
                closesAt = slot.close;
                break;
            }
            if (minutes < openMin && (nextOpenTime === null || openMin < nextOpenTime)) {
                nextOpenTime = slot.open;
            }
        }

        if (isOpen) {
            statusBadge.style.background = 'var(--surface)';
            statusBadge.style.borderColor = 'var(--positive)';
            statusDot.style.background = 'var(--positive)';
            statusText.textContent = 'Aberto agora · fecha às ' + closesAt;
            statusText.style.color = 'var(--positive)';
        } else {
            statusBadge.style.background = 'var(--surface-raised)';
            statusBadge.style.borderColor = 'var(--hairline)';
            statusDot.style.background = 'var(--text-muted)';
            if (nextOpenTime) {
                statusText.textContent = 'Fechado agora · abre às ' + nextOpenTime;
                statusText.style.color = 'var(--text-muted)';
            } else {
                // Find next opening day
                let found = false;
                for (let d = 1; d <= 7 && !found; d++) {
                    const nextDay = (dayOfWeek + d) % 7;
                    const nextDayHours = businessHours[nextDay] || [];
                    if (nextDayHours.length > 0) {
                        const dayNames = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
                        statusText.textContent = 'Fechado · abre ' + dayNames[nextDay] + ' às ' + nextDayHours[0].open;
                        statusText.style.color = 'var(--text-muted)';
                        found = true;
                    }
                }
                if (!found) {
                    statusText.textContent = 'Fechado';
                    statusText.style.color = 'var(--text-muted)';
                }
            }
        }
    }

    // Update status immediately and then every minute
    updateStatus();
    setInterval(updateStatus, 60000);
});

