// --- Navigation Scroll Effect ---
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Intersection Observer for Scroll Animations ---
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            
            // Check if it's a stagger container (like skills or projects)
            if (entry.target.classList.contains('stagger-container')) {
                const items = entry.target.querySelectorAll('.hidden');
                items.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('animate');
                        item.classList.remove('hidden');
                    }, index * 150); // Stagger delay
                });
            } else {
                // Normal reveal
                entry.target.classList.add('animate');
            }
            // Optional: Unobserve after animating so it only happens once
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Elements to observe
document.addEventListener('DOMContentLoaded', () => {
    // Single animated elements
    const animatables = document.querySelectorAll('.fade-in-up, .reveal-left, .reveal-right, .reveal-up');
    animatables.forEach(el => observer.observe(el));
    
    // Stagger containers
    const staggerContainers = document.querySelectorAll('.stagger-container');
    staggerContainers.forEach(container => observer.observe(container));

    // Particle.js Init with new Cyber Theme colors
    if(typeof particlesJS !== 'undefined') {
        particlesJS("particles-js", {
            "particles": {
                "number": { "value": 60, "density": { "enable": true, "value_area": 800 } },
                "color": { "value": ["#00f2fe", "#8e2de2", "#4facfe"] },
                "shape": { "type": "circle" },
                "opacity": { "value": 0.4, "random": true },
                "size": { "value": 3, "random": true },
                "line_linked": { "enable": true, "distance": 150, "color": "#00f2fe", "opacity": 0.15, "width": 1 },
                "move": { "enable": true, "speed": 1.5, "direction": "none", "out_mode": "out" }
            },
            "interactivity": {
                "events": {
                    "onhover": { "enable": true, "mode": "grab" },
                    "onclick": { "enable": true, "mode": "push" }
                },
                "modes": {
                    "grab": { "distance": 180, "line_linked": { "opacity": 0.4 } },
                    "push": { "particles_nb": 3 }
                }
            },
            "retina_detect": true
        });
    }

    // Typewriter effect simple fallback
    const roleText = document.querySelector('.type-writer');
    if(roleText) {
       // Just a simple CSS based look goes well, no complex JS needed unless requested.
    }
});
