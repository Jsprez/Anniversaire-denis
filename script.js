// ============================================
// CONFETTIS 🎉
// ============================================
(function confettiEffect() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

    const colors = ['#e2001a', '#ffd700', '#ff6b6b', '#feca57', '#ffffff', '#ff4444', '#ffdd59'];
    const confettiCount = 150;
    const confetti = [];

    class ConfettiPiece {
        constructor() {
            this.reset();
            this.y = Math.random() * canvas.height;
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = -20;
            this.size = Math.random() * 8 + 4;
            this.speedY = Math.random() * 2 + 1;
            this.speedX = Math.random() * 2 - 1;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 6 - 3;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.opacity = Math.random() * 0.7 + 0.3;
            this.shape = Math.random() > 0.5 ? 'rect' : 'circle';
        }

        update() {
            this.y += this.speedY;
            this.x += this.speedX + Math.sin(this.y * 0.01) * 0.5;
            this.rotation += this.rotationSpeed;

            if (this.y > canvas.height + 20) {
                this.reset();
            }
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate((this.rotation * Math.PI) / 180);
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;

            if (this.shape === 'rect') {
                ctx.fillRect(-this.size / 2, -this.size / 4, this.size, this.size / 2);
            } else {
                ctx.beginPath();
                ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.restore();
        }
    }

    for (let i = 0; i < confettiCount; i++) {
        confetti.push(new ConfettiPiece());
    }

    let confettiActive = true;

    setTimeout(() => {
        confettiActive = false;
    }, 10000);

    function animateConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = confetti.length - 1; i >= 0; i--) {
            confetti[i].update();
            confetti[i].draw();

            if (!confettiActive && confetti[i].y > canvas.height + 20) {
                confetti.splice(i, 1);
            }
        }

        if (confetti.length > 0) {
            requestAnimationFrame(animateConfetti);
        }
    }

    animateConfetti();
})();


// ============================================
// SCROLL REVEAL ANIMATIONS 👁️
// ============================================
(function scrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const siblings = Array.from(entry.target.parentNode.children);
                const index = siblings.indexOf(entry.target);
                const delay = index * 100;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const cards = document.querySelectorAll('.stat-card, .world-card, .celeb-card, .anecdote-card, .compare-card');
    cards.forEach(card => observer.observe(card));
})();


// ============================================
// SMOOTH SCROLL 🔗
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


// ============================================
// BURST DE CONFETTIS AU CLIC sur le badge 52 🎊
// ============================================
(function clickBurst() {
    const badge = document.querySelector('.badge-age');
    if (!badge) return;

    badge.addEventListener('click', () => {
        const canvas = document.getElementById('confetti-canvas');
        const ctx = canvas.getContext('2d');
        const colors = ['#e2001a', '#ffd700', '#ff6b6b', '#feca57', '#ffffff'];

        const particles = [];
        const rect = badge.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 60; i++) {
            const angle = (Math.PI * 2 * i) / 60;
            const velocity = Math.random() * 8 + 4;
            particles.push({
                x: centerX,
                y: centerY,
                vx: Math.cos(angle) * velocity,
                vy: Math.sin(angle) * velocity,
                size: Math.random() * 6 + 3,
                color: colors[Math.floor(Math.random() * colors.length)],
                life: 1,
                decay: Math.random() * 0.02 + 0.01
            });
        }

        function animateBurst() {
            particles.forEach((p) => {
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.15;
                p.life -= p.decay;

                if (p.life > 0) {
                    ctx.save();
                    ctx.globalAlpha = p.life;
                    ctx.fillStyle = p.color;
                    ctx.fillRect(p.x, p.y, p.size, p.size);
                    ctx.restore();
                }
            });

            const alive = particles.filter(p => p.life > 0);
            if (alive.length > 0) {
                requestAnimationFrame(animateBurst);
            }
        }

        animateBurst();
    });
})();


// ============================================
// EASTER EGG : Konami Code 🎮
// ============================================
(function konamiCode() {
    const code = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
    let index = 0;

    document.addEventListener('keydown', (e) => {
        if (e.keyCode === code[index]) {
            index++;
            if (index === code.length) {
                const msg = document.createElement('div');
                msg.innerHTML = `
                    <div style="
                        position: fixed;
                        top: 50%;
                        left: 50%;
                        transform: translate(-50%, -50%);
                        background: linear-gradient(135deg, #e2001a, #ffd700);
                        color: white;
                        padding: 3rem;
                        border-radius: 20px;
                        text-align: center;
                        z-index: 99999;
                        font-family: 'Bangers', cursive;
                        font-size: 2rem;
                        box-shadow: 0 0 100px rgba(255, 215, 0, 0.5);
                        cursor: pointer;
                    " onclick="this.parentElement.remove()">
                        🏆 DENIS EST LE GOAT ! 🏆<br>
                        <span style="font-size: 1rem; font-family: 'Poppins', sans-serif;">
                            (Clique pour fermer)
                        </span>
                    </div>
                `;
                document.body.appendChild(msg);
                index = 0;

                setTimeout(() => {
                    if (msg.parentElement) msg.remove();
                }, 5000);
            }
        } else {
            index = 0;
        }
    });
})();


// ============================================
// TITRE DYNAMIQUE 📄
// ============================================
(function dynamicTitle() {
    const originalTitle = document.title;

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            document.title = '🎂 Reviens Denis ! 🔴🟡';
        } else {
            document.title = originalTitle;
        }
    });
})();


// ============================================
// LOG CONSOLE 🎉
// ============================================
console.log('%c 🎂 JOYEUX ANNIVERSAIRE DENIS ! 🎂 ', 'background: #e2001a; color: #ffd700; font-size: 24px; font-weight: bold; padding: 10px; border-radius: 10px;');
console.log('%c 52 ans et toujours Sang et Or ! 🔴🟡 ', 'background: #ffd700; color: #e2001a; font-size: 16px; font-weight: bold; padding: 5px; border-radius: 5px;');
console.log('%c Fait avec ❤️ par son fils ', 'color: #888; font-size: 12px;');
