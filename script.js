document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal Animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to reveal as you scroll
    const revealSelector = '.sticky-note, .bridge-card, .journey-step, .transform-pane, .day-card, .human-presence, .human-cutout-container';
    const elements = document.querySelectorAll(revealSelector);
    
    elements.forEach(el => {
        el.classList.add('reveal-hidden');
        observer.observe(el);
    });

    // Handle visible class in CSS
    const style = document.createElement('style');
    style.textContent = `
        .reveal-hidden {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.8s ease-out, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal-visible {
            opacity: 1 !important;
            transform: translateY(0) rotate(var(--initial-rotation, 0deg)) !important;
        }
    `;
    document.head.appendChild(style);

    // Store initial rotation for reveal to respect it
    elements.forEach(el => {
        const style = window.getComputedStyle(el);
        const matrix = new WebKitCSSMatrix(style.transform);
        const angle = Math.round(Math.atan2(matrix.b, matrix.a) * (180/Math.PI));
        el.style.setProperty('--initial-rotation', angle + 'deg');
    });

    // Subtle 3D Tilt for cards and notes
    const tiltElements = document.querySelectorAll('.sticky-note, .bridge-card, .day-card');
    tiltElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        el.addEventListener('mouseleave', () => {
            el.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
        });
    });
});
