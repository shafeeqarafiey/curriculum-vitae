document.addEventListener('DOMContentLoaded', () => {
    // 1. Falling Petals Animation
    const petalContainer = document.getElementById('petal-container');
    const petalCount = 25;

    function createPetal() {
        if (!petalContainer) return;
        const petal = document.createElement('div');
        petal.classList.add('petal');
        
        // Random properties
        const size = Math.random() * 15 + 10;
        const startX = Math.random() * window.innerWidth;
        const delay = Math.random() * 10;
        const duration = Math.random() * 10 + 10;
        
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        petal.style.left = `${startX}px`;
        petal.style.top = `-20px`;
        petal.style.transition = `transform ${duration}s linear, top ${duration}s linear`;
        
        petalContainer.appendChild(petal);

        // Animate
        setTimeout(() => {
            petal.style.top = `${window.innerHeight + 20}px`;
            petal.style.transform = `translateX(${Math.random() * 200 - 100}px) rotate(${Math.random() * 360}deg)`;
        }, 100);

        // Remove and recreate
        setTimeout(() => {
            petal.remove();
            createPetal();
        }, duration * 1000);
    }

    for (let i = 0; i < petalCount; i++) {
        setTimeout(createPetal, i * 300);
    }

    // 2. 3D Tilt Effect for Cards
    const tiltCards = document.querySelectorAll('.skill-category-box, .project-card, .ref-card');
    
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
    });

    // 3. Magnetic Button Effect
    const magneticBtns = document.querySelectorAll('.btn-primary');
    
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0px, 0px)`;
        });
    });

    // 4. Hero Image Parallax (Refined)
    const heroImage = document.querySelector('.profile-image-frame img');
    if (heroImage) {
        window.addEventListener('mousemove', (e) => {
            const moveX = (e.clientX - window.innerWidth / 2) / 50;
            const moveY = (e.clientY - window.innerHeight / 2) / 50;
            heroImage.style.transform = `scale(1.1) translate(${moveX}px, ${moveY}px)`;
        });
    }

    // 5. Scroll Reveals
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

    // 6. Navigation Logic
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        // Sticky Navbar state
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Link highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active-link');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active-link');
            }
        });
    });
});
