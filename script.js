/* ============================================
   RESET & BASE
   ============================================ */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    --lens-red: #e2001a;
    --lens-yellow: #ffd700;
    --lens-dark: #1a1a2e;
    --lens-darker: #0f0f1e;
    --gold-light: #fff3c4;
    --red-light: #ffe0e0;
    --text-light: #ffffff;
    --text-muted: #b0b0c0;
    --card-bg: rgba(255, 255, 255, 0.06);
    --card-border: rgba(255, 215, 0, 0.15);
    --gradient-hero: linear-gradient(135deg, #1a1a2e 0%, #2d1b1b 50%, #1a1a2e 100%);
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: 'Poppins', sans-serif;
    background-color: var(--lens-darker);
    color: var(--text-light);
    overflow-x: hidden;
    line-height: 1.6;
}

/* ============================================
   CONFETTI CANVAS
   ============================================ */
#confetti-canvas {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 9999;
}

/* ============================================
   HERO SECTION
   ============================================ */
#hero {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: var(--gradient-hero);
    text-align: center;
    padding: 2rem;
    position: relative;
    overflow: hidden;
}

#hero::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle at 30% 50%, rgba(226, 0, 26, 0.08) 0%, transparent 50%),
                radial-gradient(circle at 70% 50%, rgba(255, 215, 0, 0.08) 0%, transparent 50%);
    animation: heroGlow 8s ease-in-out infinite alternate;
}

@keyframes heroGlow {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(10deg); }
}

.hero-content {
    position: relative;
    z-index: 2;
}

.badge-age {
    width: 160px;
    height: 160px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--lens-red), #ff4444);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Bangers', cursive;
    font-size: 5rem;
    color: var(--lens-yellow);
    margin: 0 auto 2rem;
    box-shadow: 0 0 60px rgba(226, 0, 26, 0.4),
                0 0 120px rgba(255, 215, 0, 0.2);
    animation: badgePulse 2s ease-in-out infinite;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}

@keyframes badgePulse {
    0%, 100% { transform: scale(1); box-shadow: 0 0 60px rgba(226, 0, 26, 0.4), 0 0 120px rgba(255, 215, 0, 0.2); }
    50% { transform: scale(1.05); box-shadow: 0 0 80px rgba(226, 0, 26, 0.6), 0 0 160px rgba(255, 215, 0, 0.3); }
}

#hero h1 {
    font-family: 'Bangers', cursive;
    font-size: clamp(2.5rem, 6vw, 5rem);
    letter-spacing: 2px;
    margin-bottom: 1rem;
    text-shadow: 2px 2px 8px rgba(0,0,0,0.5);
}

.name-highlight {
    color: var(--lens-yellow);
    text-shadow: 0 0 30px rgba(255, 215, 0, 0.5);
}

.subtitle {
    font-size: 1.3rem;
    color: var(--text-muted);
    margin-bottom: 0.5rem;
}

.tagline {
    font-size: 1.4rem;
    font-weight: 600;
    margin-bottom: 2rem;
    color: var(--lens-yellow);
}

.cta-button {
    display: inline-block;
    padding: 1rem 2.5rem;
    background: linear-gradient(135deg, var(--lens-red), #cc0017);
    color: white;
    text-decoration: none;
    border-radius: 50px;
    font-weight: 700;
    font-size: 1.1rem;
    transition: all 0.3s ease;
    box-shadow: 0 4px 20px rgba(226, 0, 26, 0.4);
}

.cta-button:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 30px rgba(226, 0, 26, 0.6);
}

.lens-badge {
    position: absolute;
    bottom: 2rem;
    right: 2rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.3rem;
    font-family: 'Bangers', cursive;
    font-size: 1rem;
    color: var(--lens-yellow);
    opacity: 0.6;
    animation: lensFloat 3s ease-in-out infinite;
}

.lens-badge span:first-child {
    font-size: 2rem;
}

@keyframes lensFloat {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
}

/* ============================================
   SECTIONS COMMUNES
   ============================================ */
section {
    padding: 5rem 2rem;
    max-width: 1200px;
    margin: 0 auto;
}

section:nth-child(odd) {
    background: transparent;
}

h2 {
    font-family: 'Bangers', cursive;
    font-size: clamp(2rem, 4vw, 3rem);
    text-align: center;
    margin-bottom: 0.5rem;
    color: var(--lens-yellow);
    letter-spacing: 1px;
}

.section-intro {
    text-align: center;
    color: var(--text-muted);
    font-size: 1.1rem;
    margin-bottom: 3rem;
}

/* ============================================
   STATS GRID (52 en chiffres)
   ============================================ */
.stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 1.5rem;
    margin-bottom: 3rem;
}

.stat-card {
    background: var(--card-bg);
    border: 1px solid var(--card-border);
    border-radius: 20px;
    padding: 2rem 1.5rem;
    text-align: center;
    transition: all 0.3s ease;
    backdrop-filter: blur(10px);
}

.stat-card:hover {
    transform: translateY(-5px);
    border-color: var(--lens-yellow);
    box-shadow: 0 10px 40px rgba(255, 215, 0, 0.1);
}

.stat-number {
    font-family: 'Bangers', cursive;
    font-size: 2.8rem;
    color: var(--lens-red);
    text-shadow: 0 0 20px rgba(226, 0, 26, 0.3);
}

.stat-label {
    font-weight: 700;
    font-size: 1.1rem;
    margin: 0.5rem 0;
    color: var(--lens-yellow);
}

.stat-comment {
    font-size: 0.85rem;
    color: var(--text-muted);
    font-style: italic;
}

/* ============================================
   LIVE COUNTER
   ============================================ */
.live-counter {
    background: linear-gradient(135deg, rgba(226, 0, 26, 0.1), rgba(255, 215, 0, 0.1));
    border: 2px solid var(--lens-yellow);
    border-radius: 20px;
    padding: 2.5rem;
    text-align: center;
}

.live-counter h3 {
    font-family: 'Bangers', cursive;
    font-size: 1.5rem;
    color: var(--lens-yellow);
    margin-bottom: 1.5rem;
}

.counter-display {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
    flex-wrap: wrap;
}

.counter-unit {
    background: var(--lens-darker);
    border-radius: 15px;
    padding: 1rem 1.5rem;
    min-width: 100px;
}

.counter-unit span {
    display: block;
    font-family: 'Bangers', cursive;
    font-size: 2.5rem;
    color: var(--lens-red);
}

.counter-unit small {
    font-size: 0.8rem;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 2px;
}

.counter-separator {
    font-family: 'Bangers', cursive;
    font-size: 2.5rem;
    color: var(--lens-yellow);
    animation: blink 1s infinite;
}

@keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.2; }
}

.counter-note {
    margin-top: 1rem;
    color: var(--text-muted);
    font-style: italic;
}

/* ============================================
   TIMELINE (Février 1974)
   ============================================ */
#fevrier1974 {
    max-width: 900px;
}

.timeline {
    position: relative;
    padding-left: 3rem;
}

.timeline::before {
    content: '';
    position: absolute;
    left: 15px;
    top: 0;
    bottom: 0;
    width: 3px;
    background: linear-gradient(to bottom, var(--lens-red), var(--lens-yellow), var(--lens-red));
    border-radius: 3px;
}

.timeline-item {
    position: relative;
    margin-bottom: 2rem;
    padding-left: 1.5rem;
    opacity: 0;
    transform: translateX(-20px);
    animation: slideIn 0.6s ease forwards;
}

.timeline-item:nth-child(1) { animation-delay: 0.1s; }
.timeline-item:nth-child(2) { animation-delay: 0.2s; }
.timeline-item:nth-child(3) { animation-delay: 0.3s; }
.timeline-item:nth-child(4) { animation-delay: 0.4s; }
.timeline-item:nth-child(5) { animation-delay: 0.5s; }
.timeline-item:nth-child(6) { animation-delay: 0.6s; }
.timeline-item:nth-child(7) { animation-delay: 0.7s; }

@keyframes slideIn {
    to { opacity: 1; transform: translateX(0); }
}

.timeline-item::before {
    content: '';
    position: absolute;
    left: -2.05rem;
    top: 0.5rem;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: var(--lens-red);
    border: 3px solid var(--lens-yellow);
    z-index: 1;
}

.timeline-item.highlight::before {
    width: 20px;
    height: 20px;
    left: -2.25rem;
    background: var(--lens-yellow);
    box-shadow: 0 0 20px rgba(255, 215, 0, 0.6);
}

.timeline-date {
    font-family: 'Bangers', cursive;
    font-size: 1rem;
    color: var(--lens-yellow);
    margin-bottom: 0.3rem;
    letter-spacing: 1px;
}

.timeline-content {
    background: var(--card-bg);
    border: 1px solid var(--card-border);
    border-radius: 15px;
    padding: 1.5rem;
    backdrop-filter: blur(10px);
}

.timeline-item.highlight .timeline-content {
    background: linear-gradient(135deg, rgba(226, 0, 26, 0.15), rgba(255, 215, 0, 0.15));
    border-color: var(--lens-yellow);
    box-shadow: 0 0 30px rgba(255, 215, 0, 0.1);
}

.timeline-content h3 {
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
    color: var(--text-light);
}

.timeline-item.highlight .timeline-content h3 {
    color: var(--lens-yellow);
    font-size: 1.3rem;
}

.timeline-content p {
    font-size: 0.9rem;
    color: var(--text-muted);
    line-height: 1.5;
}

/* ============================================
   WORLD GRID (1974)
   ============================================ */
.world-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1.5rem;
}

.world-card {
    background: var(--card-bg);
    border: 1px solid var(--card-border);
    border-radius: 20px;
    padding: 1.8rem 1.2rem;
    text-align: center;
    transition: all 0.3s ease;
    backdrop-filter: blur(10px);
}

.world-card:hover {
    transform: translateY(-5px) scale(1.02);
    border-color: var(--lens-red);
    box-shadow: 0 10px 30px rgba(226, 0, 26, 0.15);
}

.world-icon {
    font-size: 2.5rem;
    margin-bottom: 0.8rem;
}

.world-title {
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: var(--text-muted);
    margin-bottom: 0.5rem;
}

.world-value {
    font-family: 'Bangers', cursive;
    font-size: 1.4rem;
    color: var(--lens-yellow);
    margin-bottom: 0.3rem;
}

.world-note {
    font-size: 0.8rem;
    color: var(--text-muted);
    font-style: italic;
}

/* ============================================
   CELEBRITES GRID
   ============================================ */
.celeb-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
}

.celeb-card {
    background: var(--card-bg);
    border: 1px solid var(--card-border);
    border-radius: 20px;
    padding: 2rem 1.5rem;
    text-align: center;
    transition: all 0.3s ease;
    backdrop-filter: blur(10px);
}

.celeb-card:hover {
    transform: translateY(-5px);
    border-color: var(--lens-yellow);
}

.celeb-card.highlight-celeb {
    background: linear-gradient(135deg, rgba(226, 0, 26, 0.2), rgba(255, 215, 0, 0.2));
    border: 2px solid var(--lens-yellow);
    box-shadow: 0 0 40px rgba(255, 215, 0, 0.15);
    transform: scale(1.05);
}

.celeb-card.highlight-celeb:hover {
    transform: scale(1.08);
}

.celeb-emoji {
    font-size: 3rem;
    margin-bottom: 0.8rem;
}

.celeb-name {
    font-family: 'Bangers', cursive;
    font-size: 1.5rem;
    color: var(--lens-yellow);
    margin-bottom: 0.3rem;
}

.celeb-info {
    font-size: 0.85rem;
    color: var(--text-muted);
    margin-bottom: 0.8rem;
}

.celeb-joke {
    font-size: 0.85rem;
    color: var(--lens-red);
    font-style: italic;
    font-weight: 600;
}

/* ============================================
   ANECDOTES GRID
   ============================================ */
.anecdotes-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 1.5rem;
}

.anecdote-card {
    background: var(--card-bg);
    border: 1px solid var(--card-border);
    border-radius: 20px;
    padding: 2rem 1.5rem;
    text-align: center;
    transition: all 0.3s ease;
    backdrop-filter: blur(10px);
}

.anecdote-card:hover {
    transform: translateY(-5px);
    border-color: var(--lens-red);
    box-shadow: 0 8px 30px rgba(226, 0, 26, 0.1);
}

.anecdote-number {
    font-size: 2.5rem;
    margin-bottom: 0.8rem;
}

.anecdote-card h3 {
    font-family: 'Bangers', cursive;
    font-size: 1.3rem;
    color: var(--lens-yellow);
    margin-bottom: 0.8rem;
}

.anecdote-card p {
    font-size: 0.9rem;
    color: var(--text-muted);
    line-height: 1.5;
}

/* ============================================
   COMPARAISON 1974 vs 2026
   ============================================ */
.compare-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 1.5rem;
}

.compare-card {
    background: var(--card-bg);
    border: 1px solid var(--card-border);
    border-radius: 20px;
    padding: 1.5rem;
    display: flex;
    align-items: center;
    gap: 1rem;
    transition: all 0.3s ease;
    backdrop-filter: blur(10px);
}

.compare-card:hover {
    transform: translateY(-3px);
    border-color: var(--lens-yellow);
}

.compare-then, .compare-now {
    flex: 1;
    text-align: center;
}

.compare-year {
    display: block;
    font-family: 'Bangers', cursive;
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
}

.compare-then .compare-year { color: var(--text-muted); }
.compare-now .compare-year { color: var(--lens-yellow); }

.compare-then p { color: var(--text-muted); font-size: 0.85rem; }
.compare-now p { color: var(--text-light); font-size: 0.85rem; }

.compare-vs {
    font-family: 'Bangers', cursive;
    font-size: 1.2rem;
    color: var(--lens-red);
    padding: 0.5rem;
    flex-shrink: 0;
}

/* ============================================
   SECTION FINALE
   ============================================ */
#final {
    text-align: center;
    padding: 6rem 2rem;
    max-width: 800px;
}

.final-content {
    background: linear-gradient(135deg, rgba(226, 0, 26, 0.1), rgba(255, 215, 0, 0.1));
    border: 2px solid var(--lens-yellow);
    border-radius: 30px;
    padding: 4rem 3rem;
    box-shadow: 0 0 60px rgba(255, 215, 0, 0.1);
}

.final-emoji {
    font-size: 5rem;
    margin-bottom: 1rem;
    animation: bounce 2s ease-in-out infinite;
}

@keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-20px); }
}

#final h2 {
    font-size: clamp(1.8rem, 4vw, 2.5rem);
    margin-bottom: 1.5rem;
}

.final-text {
    font-size: 1.1rem;
    line-height: 1.8;
    color: var(--text-muted);
    margin-bottom: 2rem;
}

.final-text strong {
    color: var(--lens-yellow);
    font-size: 1.3rem;
}

.final-decoration {
    display: flex;
    justify-content: center;
    gap: 1.5rem;
    font-size: 2rem;
    margin-bottom: 2rem;
}

.final-decoration span {
    animation: floatEmoji 3s ease-in-out infinite;
}

.final-decoration span:nth-child(1) { animation-delay: 0s; }
.final-decoration span:nth-child(2) { animation-delay: 0.3s; }
.final-decoration span:nth-child(3) { animation-delay: 0.6s; }
.final-decoration span:nth-child(4) { animation-delay: 0.9s; }
.final-decoration span:nth-child(5) { animation-delay: 1.2s; }
.final-decoration span:nth-child(6) { animation-delay: 1.5s; }

@keyframes floatEmoji {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    25% { transform: translateY(-10px) rotate(5deg); }
    75% { transform: translateY(5px) rotate(-5deg); }
}

.made-with {
    font-size: 0.9rem;
    color: var(--text-muted);
    font-style: italic;
}

/* ============================================
   RESPONSIVE
   ============================================ */
@media (max-width: 768px) {
    section {
        padding: 3rem 1rem;
    }

    .badge-age {
        width: 120px;
        height: 120px;
        font-size: 3.5rem;
    }

    .counter-display {
        gap: 0.3rem;
    }

    .counter-unit {
        min-width: 70px;
        padding: 0.8rem;
    }

    .counter-unit span {
        font-size: 1.8rem;
    }

    .counter-separator {
        font-size: 1.8rem;
    }

    .compare-card {
        flex-direction: column;
    }

    .compare-vs {
        transform: rotate(90deg);
    }

    .lens-badge {
        display: none;
    }

    .final-content {
        padding: 2.5rem 1.5rem;
    }

    .timeline {
        padding-left: 2rem;
    }

    .stats-grid,
    .world-grid,
    .celeb-grid,
    .anecdotes-grid,
    .compare-grid {
        grid-template-columns: 1fr;
    }

    @media (min-width: 400px) {
        .stats-grid,
        .world-grid,
        .celeb-grid,
        .anecdotes-grid {
            grid-template-columns: repeat(2, 1fr);
        }
    }
}

@media (max-width: 400px) {
    .counter-display {
        flex-direction: column;
    }

    .counter-separator {
        transform: rotate(90deg);
        font-size: 1.5rem;
    }
}

/* ============================================
   SCROLL ANIMATIONS
   ============================================ */
.stat-card,
.world-card,
.celeb-card,
.anecdote-card,
.compare-card {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease, transform 0.6s ease;
}

.stat-card.visible,
.world-card.visible,
.celeb-card.visible,
.anecdote-card.visible,
.compare-card.visible {
    opacity: 1;
    transform: translateY(0);
}
