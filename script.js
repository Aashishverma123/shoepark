document.addEventListener('DOMContentLoaded', () => {
    // Preloader Logic
    const preloader = document.getElementById('preloader');

    // Minimum loading time for animation to play out (2 seconds)
    const minLoadTime = new Promise(resolve => setTimeout(resolve, 2000));

    // Window load event
    const windowLoaded = new Promise(resolve => {
        window.addEventListener('load', resolve);
    });

    // Wait for both minimum time AND window load
    Promise.all([minLoadTime, windowLoaded]).then(() => {
        if (preloader) {
            preloader.classList.add('preloader-hidden');

            // Remove loading class, add loaded class to trigger entrance animations
            document.body.classList.remove('loading');
            document.body.classList.add('loaded');

            // Remove from DOM after fade out
            setTimeout(() => {
                preloader.remove();
            }, 800);
        }
    });

    // Fallback if load event fires before our script
    if (document.readyState === 'complete') {
        setTimeout(() => {
            if (preloader) {
                preloader.classList.add('preloader-hidden');
                document.body.classList.remove('loading');
                document.body.classList.add('loaded');
                setTimeout(() => preloader.remove(), 800);
            }
        }, 2000);
    }

    // Nav scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '1rem 5%';
            navbar.style.background = 'rgba(5, 5, 8, 0.9)';
        } else {
            navbar.style.padding = '1.5rem 5%';
            navbar.style.background = 'rgba(5, 5, 8, 0.7)';
        }
    });

    // Add entry animations to product cards
    const cards = document.querySelectorAll('.product-card');

    // Remove old inline transition to rely exclusively on new CSS classes
    cards.forEach(card => {
        card.style.opacity = '';
        card.style.transform = '';
        card.style.transition = '';
        card.classList.add('scroll-hidden');
    });

    const staggerObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Determine stagger based on position in row (approximate)
                const rect = entry.target.getBoundingClientRect();
                const staggerDelay = (rect.left / window.innerWidth) * 0.3; // 0 to 0.3s approx

                entry.target.style.transitionDelay = `${staggerDelay}s`;
                entry.target.classList.add('scroll-visible');
                entry.target.classList.remove('scroll-hidden');

                staggerObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    cards.forEach(card => staggerObserver.observe(card));

    // --- Extreme Animations Logic --- //

    // 1. Particle System Generation
    const createParticles = () => {
        const bg = document.createElement('div');
        bg.id = 'particles-bg';
        document.body.prepend(bg);

        const particleCount = 25; // Good balance for impact/performance
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');

            const size = Math.random() * 15 + 5;
            const x = Math.random() * 100; // vw
            const delay = Math.random() * 20;
            const duration = Math.random() * 10 + 10;

            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${x}vw`;
            particle.style.animationDelay = `-${delay}s`;
            particle.style.animationDuration = `${duration}s`;

            bg.appendChild(particle);
        }
    };
    createParticles();

    // 2. Magnetic Buttons
    const magneticWraps = document.querySelectorAll('.magnetic-wrap');

    magneticWraps.forEach(wrap => {
        const btn = wrap.querySelector('.magnetic-btn');
        if (!btn) return;

        wrap.addEventListener('mousemove', (e) => {
            const rect = wrap.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            btn.style.transform = `translate(${x * 0.4}px, ${y * 0.4}px) scale(1.05)`;
            btn.style.boxShadow = `0 20px 50px rgba(0, 255, 102, 0.5)`;
        });

        wrap.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0) scale(1)';
            btn.style.boxShadow = '';
        });
    });

    // Handle add to cart clicks
    const cartButtons = document.querySelectorAll('.add-to-cart');
    cartButtons.forEach(btn => {
        // Wrap the button specifically to not break layout if it wasn't magnetic already
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            const icon = btn.querySelector('i');

            icon.classList.remove('ri-add-line');
            icon.classList.add('ri-check-line');
            btn.style.background = 'var(--accent-1)';
            btn.style.color = '#000';

            setTimeout(() => {
                icon.classList.remove('ri-check-line');
                icon.classList.add('ri-add-line');
                btn.style.background = '';
                btn.style.color = '';
            }, 1500);
        });
    });

    // --- PDP Interactions --- //
    const sizeBtns = document.querySelectorAll('.size-btn:not(.drops)');
    sizeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            sizeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    const colorBtns = document.querySelectorAll('.color-btn');
    const pdpOrb = document.querySelector('.pdp-orb');
    colorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            colorBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // update orb color
            if (pdpOrb) {
                const color = btn.style.getPropertyValue('--c').trim();
                pdpOrb.style.background = `radial-gradient(circle, ${color} 0%, rgba(0, 100, 255, 0.3) 40%, transparent 70%)`;
            }
        });
    });
});
