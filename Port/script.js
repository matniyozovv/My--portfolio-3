// script.js
// Loader
window.addEventListener('load', () => {
    const loader = document.querySelector('.loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 1000);
});

// Custom Cursor
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

if (cursor && cursorFollower) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.transform = `translate(${e.clientX - 5}px, ${e.clientY - 5}px)`;
        cursorFollower.style.transform = `translate(${e.clientX - 15}px, ${e.clientY - 15}px)`;
    });

    document.querySelectorAll('a, button, .btn').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
            cursorFollower.style.transform = 'scale(1.5)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursorFollower.style.transform = 'scale(1)';
        });
    });
}

// Typed.js
var typed = new Typed('.typing-text', {
    strings: ['Frontend Developer', 'UI/UX Designer', '16 yoshli dasturchi'],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true
});

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navLinkItems = document.querySelectorAll('.nav-links a');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Active Link on Scroll
function setActiveLink() {
    let fromTop = window.scrollY + 100;
    navLinkItems.forEach(link => {
        let section = document.querySelector(link.getAttribute('href'));
        if (section) {
            if (section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        }
    });
}

window.addEventListener('scroll', setActiveLink);
window.addEventListener('load', setActiveLink);

// Counter Animation
const counters = document.querySelectorAll('.counter');
const statNumbers = document.querySelectorAll('.stat-number');

function startCounter(entry) {
    const counter = entry.target;
    const target = parseInt(counter.getAttribute('data-target'));
    let count = 0;
    const increment = target / 50;

    const updateCounter = () => {
        count += increment;
        if (count < target) {
            counter.innerText = Math.ceil(count);
            requestAnimationFrame(updateCounter);
        } else {
            counter.innerText = target;
        }
    };
    updateCounter();
}

function startNumberCounter(entry) {
    const numberEl = entry.target;
    const target = parseInt(numberEl.getAttribute('data-target'));
    let count = 0;
    const increment = target / 50;

    const updateCounter = () => {
        count += increment;
        if (count < target) {
            numberEl.innerText = Math.ceil(count);
            requestAnimationFrame(updateCounter);
        } else {
            numberEl.innerText = target;
        }
    };
    updateCounter();
}

// Intersection Observer for counters
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            startCounter(entry);
            counterObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

counters.forEach(counter => {
    counterObserver.observe(counter);
});

const numberObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            startNumberCounter(entry);
            numberObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

statNumbers.forEach(number => {
    numberObserver.observe(number);
});

// Skill Bars Animation
const skillBars = document.querySelectorAll('.skill-progress');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const width = entry.target.getAttribute('data-width');
            entry.target.style.width = width + '%';
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => {
    skillObserver.observe(bar);
});

// Particles Effect
class Particle {
    constructor(canvas, ctx) {
        this.canvas = canvas;
        this.ctx = ctx;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.color = `rgba(108, 99, 255, ${Math.random() * 0.5})`;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > this.canvas.width) this.x = 0;
        if (this.x < 0) this.x = this.canvas.width;
        if (this.y > this.canvas.height) this.y = 0;
        if (this.y < 0) this.y = this.canvas.height;
    }

    draw() {
        this.ctx.fillStyle = this.color;
        this.ctx.fillRect(this.x, this.y, this.size, this.size);
    }
}

function initParticles() {
    const canvas = document.getElementById('particles');
    if (!canvas) return;

    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;

    function resizeCanvas() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }

    function createParticles() {
        particles = [];
        const particleCount = Math.min(100, Math.floor(window.innerWidth / 20));
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle(canvas, ctx));
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        animationId = requestAnimationFrame(animate);
    }

    window.addEventListener('resize', () => {
        resizeCanvas();
        createParticles();
    });

    resizeCanvas();
    createParticles();
    animate();

    return () => {
        if (animationId) cancelAnimationFrame(animationId);
    };
}

initParticles();

// Project Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Contact Form
const contactForm = document.getElementById('contactForm');
const feedbackPara = document.getElementById('formFeedback');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject')?.value.trim() || '';
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            feedbackPara.textContent = "❌ Iltimos, barcha maydonlarni to'ldiring!";
            feedbackPara.style.color = "#ff6b6b";
            setTimeout(() => feedbackPara.textContent = "", 3000);
            return;
        }

        if (!email.includes('@') || !email.includes('.')) {
            feedbackPara.textContent = "❌ Email manzil noto'g'ri formatda!";
            feedbackPara.style.color = "#ff6b6b";
            setTimeout(() => feedbackPara.textContent = "", 3000);
            return;
        }

        // Simulate sending
        console.log(`Xabar: ${name}, ${email}, ${subject}, ${message}`);
        feedbackPara.innerHTML = "✅ Xabaringiz muvaffaqiyatli yuborildi! 📧 Tez orada javob beraman.";
        feedbackPara.style.color = "#6c63ff";
        contactForm.reset();
        setTimeout(() => feedbackPara.innerHTML = "", 4000);
    });
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === "#") return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Newsletter Form
const newsletterBtn = document.querySelector('.newsletter-form button');
const newsletterInput = document.querySelector('.newsletter-form input');

if (newsletterBtn) {
    newsletterBtn.addEventListener('click', () => {
        const email = newsletterInput.value.trim();
        if (email && email.includes('@')) {
            alert("✅ Obuna bo'ldingiz! Yangiliklarni kuting.");
            newsletterInput.value = '';
        } else {
            alert("❌ Iltimos, to'g'ri email kiriting!");
        }
    });
}

// AOS Initialization
AOS.init({
    duration: 800,
    once: true,
    offset: 100
});

// Update Footer Year
const footerYear = document.querySelector('.footer-bottom p');
if (footerYear) {
    const currentYear = new Date().getFullYear();
    footerYear.innerHTML = footerYear.innerHTML.replace('2025', currentYear);
}

// Parallax Effect on Scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const homeImage = document.querySelector('.home-image');
    if (homeImage) {
        homeImage.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Add hover effect to project cards
projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// Console welcome message
console.log("%c🚀 Mansurbek Matniyozov | Frontend Developer Portfolio", "color: #6c63ff; font-size: 16px; font-weight: bold;");
console.log("%c✨ 16 yoshli dasturchi | Zamonaviy va interaktiv veb-saytlar", "color: #ff6584; font-size: 14px;");