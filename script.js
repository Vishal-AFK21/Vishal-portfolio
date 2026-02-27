/* ===== Vishal's Portfolio – script.js ===== */

// ─── Utility ──────────────────────────────────────────────
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

// ─── Current Year ─────────────────────────────────────────
$('#year').textContent = new Date().getFullYear();

// ─── Navbar scroll effect ─────────────────────────────────
const navbar = $('#navbar');
const scrollTopBtn = $('#scrollTop');

function onScroll() {
    const y = window.scrollY;

    // Navbar glass
    navbar.classList.toggle('scrolled', y > 60);

    // Scroll-to-top button
    scrollTopBtn.classList.toggle('visible', y > 400);

    // Active nav link
    $$('.section').forEach(sec => {
        const top = sec.offsetTop - 90;
        const bottom = top + sec.offsetHeight;
        if (y >= top && y < bottom) {
            $$('.nav-link').forEach(l => l.classList.remove('active'));
            const link = $(`a[href="#${sec.id}"]`);
            if (link) link.classList.add('active');
        }
    });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

scrollTopBtn.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
);

// ─── Hamburger menu ───────────────────────────────────────
const hamburger = $('#hamburger');
const navLinks = $('#navLinks');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
});
$$('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
    });
});
// Close if clicking outside
document.addEventListener('click', e => {
    if (!navbar.contains(e.target)) {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
    }
});

// ─── Typed Text Effect ────────────────────────────────────
const phrases = [
    'Full-Stack Developer',
    'Java Enthusiast',
    'Python Programmer',
    'Problem Solver',
    'UI/UX Curious',
    'Open to Opportunities 🚀'
];
let pIdx = 0, cIdx = 0, isDeleting = false;
const typedEl = $('#typedText');

function type() {
    const phrase = phrases[pIdx];
    if (isDeleting) {
        typedEl.textContent = phrase.slice(0, --cIdx);
    } else {
        typedEl.textContent = phrase.slice(0, ++cIdx);
    }

    let delay = isDeleting ? 55 : 90;

    if (!isDeleting && cIdx === phrase.length) {
        delay = 1800;
        isDeleting = true;
    } else if (isDeleting && cIdx === 0) {
        isDeleting = false;
        pIdx = (pIdx + 1) % phrases.length;
        delay = 400;
    }
    setTimeout(type, delay);
}
type();

// ─── Scroll Reveal ────────────────────────────────────────
const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, i * 80);
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.12 }
);
$$('.reveal').forEach(el => revealObserver.observe(el));

// ─── Skill Tab Filter ────────────────────────────────────
$$('.skill-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        // Update active tab
        $$('.skill-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const filter = tab.dataset.filter;
        $$('.sk-card').forEach(card => {
            const match = filter === 'all' || card.dataset.cat === filter;
            if (match) {
                card.classList.remove('hidden');
                // Bounce-in animation
                card.style.animation = 'none';
                card.offsetHeight; // reflow
                card.style.animation = 'fadeUp .4s ease forwards';
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// ─── Particle Canvas ──────────────────────────────────────
(function initParticles() {
    const canvas = $('#particles');
    const ctx = canvas.getContext('2d');
    let W, H, particles;

    function resize() {
        W = canvas.width = canvas.offsetWidth;
        H = canvas.height = canvas.offsetHeight;
        make();
    }

    function make() {
        const count = Math.floor((W * H) / 15000);
        particles = Array.from({ length: count }, () => ({
            x: Math.random() * W,
            y: Math.random() * H,
            r: Math.random() * 1.8 + 0.4,
            vx: (Math.random() - .5) * 0.35,
            vy: (Math.random() - .5) * 0.35,
            a: Math.random() * 0.5 + 0.1
        }));
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(96,165,250,${p.a})`;
            ctx.fill();

            // Move
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0) p.x = W;
            if (p.x > W) p.x = 0;
            if (p.y < 0) p.y = H;
            if (p.y > H) p.y = 0;
        });

        // Lines between close particles
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 110) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(59,130,246,${0.18 * (1 - dist / 110)})`;
                    ctx.lineWidth = 0.6;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    resize();
    draw();
})();

// ─── Stats Counter Animation ──────────────────────────────
function animateCounter(el, target) {
    let start = 0;
    const step = target / 50;
    const timer = setInterval(() => {
        start += step;
        if (start >= target) {
            el.textContent = target + '+';
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(start) + '+';
        }
    }, 25);
}
const statObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            $$('.stat-num', entry.target.closest('.about-grid')).forEach(el => {
                const val = parseInt(el.textContent);
                animateCounter(el, val);
            });
            statObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });
const aboutStats = $('.about-stats');
if (aboutStats) statObserver.observe(aboutStats);

// ─── Contact Form ─────────────────────────────────────────
const form = $('#contactForm');
if (form) {
    form.addEventListener('submit', async e => {
        e.preventDefault();
        const btnText = $('.btn-text', form);
        const btnSending = $('.btn-sending', form);
        const successMsg = $('#formSuccess');

        btnText.style.display = 'none';
        btnSending.style.display = 'inline-flex';

        // Simulate async send (replace with actual fetch to your backend)
        await new Promise(r => setTimeout(r, 1800));

        btnText.style.display = 'inline-flex';
        btnSending.style.display = 'none';
        successMsg.style.display = 'block';
        form.reset();

        setTimeout(() => (successMsg.style.display = 'none'), 5000);
    });
}

// ─── Smooth section hover tilt on project cards ───────────
$$('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * -12;
        card.style.transform = `translateY(-8px) rotateX(${y}deg) rotateY(${x}deg)`;
        card.style.transition = 'transform .1s ease';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = '';
    });
});

// ─── Certificate Modal ────────────────────────────────────
const certModal = $('#certModal');
const certModalImg = $('#certModalImg');
const certModalTitle = $('#certModalTitle');
const certModalClose = $('#certModalClose');
const certModalOverlay = $('#certModalOverlay');

function openCertModal(imgSrc, title) {
    certModalImg.src = imgSrc;
    certModalTitle.textContent = title;
    certModal.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeCertModal() {
    certModal.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { certModalImg.src = ''; }, 300);
}

$$('.cert-card').forEach(card => {
    card.addEventListener('click', e => {
        const img = card.dataset.certHref;
        const title = card.dataset.certTitle;
        if (img) openCertModal(img, title);
    });
});

certModalClose.addEventListener('click', closeCertModal);
certModalOverlay.addEventListener('click', closeCertModal);
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeCertModal();
});
