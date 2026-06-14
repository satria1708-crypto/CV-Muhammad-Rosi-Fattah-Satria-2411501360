document.addEventListener('DOMContentLoaded', function() {
    'use strict';
    
    // ========== PRELOADER ==========
    const preloader = document.getElementById('preloader');
    const mainContent = document.getElementById('main-content');
    
    if (preloader && mainContent) {
        setTimeout(() => {
            preloader.classList.add('hide');
            setTimeout(() => {
                preloader.style.display = 'none';
                mainContent.style.opacity = '1';
                mainContent.style.transition = 'opacity 0.8s ease';
            }, 800);
        }, 1500);
    }
    
    // ========== THREE.JS 3D BACKGROUND ==========
    const canvas3d = document.getElementById('bg-canvas-3d');
    if (canvas3d && typeof THREE !== 'undefined') {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas: canvas3d, alpha: true });
        
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        
        // Create particles
        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCount = 1000;
        const posArray = new Float32Array(particlesCount * 3);
        
        for (let i = 0; i < particlesCount * 3; i += 3) {
            posArray[i] = (Math.random() - 0.5) * 200;
            posArray[i+1] = (Math.random() - 0.5) * 100;
            posArray[i+2] = (Math.random() - 0.5) * 50;
        }
        
        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        
        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.1,
            color: 0xffd700,
            transparent: true,
            opacity: 0.5,
            blending: THREE.AdditiveBlending
        });
        
        const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particlesMesh);
        
        // Create floating gold rings
        const ringGeometry = new THREE.TorusGeometry(2, 0.05, 64, 200);
        const ringMaterial = new THREE.MeshStandardMaterial({ color: 0xffd700, emissive: 0x442200 });
        const ring = new THREE.Mesh(ringGeometry, ringMaterial);
        scene.add(ring);
        
        const ring2Geometry = new THREE.TorusGeometry(3, 0.03, 64, 200);
        const ring2 = new THREE.Mesh(ring2Geometry, ringMaterial);
        scene.add(ring2);
        
        // Add stars
        const starGeometry = new THREE.BufferGeometry();
        const starCount = 600;
        const starPositions = new Float32Array(starCount * 3);
        for (let i = 0; i < starCount * 3; i += 3) {
            starPositions[i] = (Math.random() - 0.5) * 500;
            starPositions[i+1] = (Math.random() - 0.5) * 300;
            starPositions[i+2] = (Math.random() - 0.5) * 100 - 50;
        }
        starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
        const starMaterial = new THREE.PointsMaterial({ color: 0xffd700, size: 0.08, transparent: true, opacity: 0.6 });
        const stars = new THREE.Points(starGeometry, starMaterial);
        scene.add(stars);
        
        // Lights
        const ambientLight = new THREE.AmbientLight(0x404040);
        scene.add(ambientLight);
        const directionalLight = new THREE.DirectionalLight(0xffd700, 0.5);
        directionalLight.position.set(5, 10, 7);
        scene.add(directionalLight);
        const backLight = new THREE.PointLight(0xffaa00, 0.3);
        backLight.position.set(-2, 0, -5);
        scene.add(backLight);
        
        camera.position.z = 15;
        camera.position.y = 2;
        
        let mouseX = 0;
        let mouseY = 0;
        
        document.addEventListener('mousemove', (event) => {
            mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
            mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
        });
        
        function animate3d() {
            requestAnimationFrame(animate3d);
            
            particlesMesh.rotation.y += 0.0005;
            particlesMesh.rotation.x += 0.0003;
            
            ring.rotation.x += 0.005;
            ring.rotation.y += 0.008;
            ring.rotation.z += 0.003;
            
            ring2.rotation.x -= 0.003;
            ring2.rotation.y -= 0.005;
            
            stars.rotation.y += 0.0002;
            
            ring.rotation.x += mouseY * 0.02;
            ring.rotation.y += mouseX * 0.02;
            ring2.rotation.x -= mouseY * 0.01;
            ring2.rotation.y -= mouseX * 0.01;
            
            renderer.render(scene, camera);
        }
        
        animate3d();
        
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }
    
    // ========== PARTICLE SYSTEM ==========
    const particleContainer = document.getElementById('particle-system');
    if (particleContainer) {
        function createParticles() {
            const particleCount = window.innerWidth < 768 ? 50 : 100;
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                const size = Math.random() * 3 + 1;
                particle.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    background: radial-gradient(circle, #ffd700, transparent);
                    border-radius: 50%;
                    left: ${Math.random() * 100}%;
                    top: ${Math.random() * 100}%;
                    opacity: ${Math.random() * 0.5 + 0.2};
                    animation: floatParticle ${Math.random() * 15 + 10}s linear infinite;
                    pointer-events: none;
                `;
                particleContainer.appendChild(particle);
            }
        }
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes floatParticle {
                0% { transform: translateY(0) translateX(0); opacity: 0; }
                10% { opacity: ${Math.random() * 0.5 + 0.3}; }
                90% { opacity: ${Math.random() * 0.5 + 0.3}; }
                100% { transform: translateY(-100vh) translateX(${Math.random() * 200 - 100}px); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        createParticles();
    }
    
    // ========== CUSTOM CURSOR (Hanya di desktop) ==========
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    
    if (cursorDot && cursorOutline && window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            cursorDot.style.transform = `translate(${e.clientX - 3}px, ${e.clientY - 3}px)`;
            cursorOutline.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
        });
        
        const hoverElements = document.querySelectorAll('a, button, .btn-primary, .btn-secondary, .social-link, .hobby-card-premium, .skills-category, .about-card-premium, .timeline-content-premium, .contact-card-premium');
        
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorOutline.style.width = '60px';
                cursorOutline.style.height = '60px';
                cursorOutline.style.borderColor = '#ffd700';
                cursorOutline.style.backgroundColor = 'rgba(255, 215, 0, 0.1)';
                if (cursorDot.style.transform) {
                    cursorDot.style.transform += ' scale(1.5)';
                }
            });
            
            el.addEventListener('mouseleave', () => {
                cursorOutline.style.width = '40px';
                cursorOutline.style.height = '40px';
                cursorOutline.style.borderColor = 'rgba(255, 215, 0, 0.5)';
                cursorOutline.style.backgroundColor = 'transparent';
                if (cursorDot.style.transform) {
                    cursorDot.style.transform = cursorDot.style.transform.replace(' scale(1.5)', '');
                }
            });
        });
    }
    
    // ========== REVEAL ON SCROLL ==========
    const revealElements = document.querySelectorAll('.about-card-premium, .skills-category, .hobby-card-premium, .timeline-item-premium, .contact-card-premium, .contact-form-premium');
    
    function checkReveal() {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            
            if (rect.top < windowHeight - 100) {
                el.classList.add('active');
            }
        });
    }
    
    revealElements.forEach(el => {
        el.classList.add('reveal');
    });
    
    window.addEventListener('scroll', checkReveal);
    checkReveal();
    
    // ========== SKILL BARS ANIMATION ==========
    const skillBars = document.querySelectorAll('.skill-progress-premium');
    
    function animateSkillBars() {
        skillBars.forEach(bar => {
            const rect = bar.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            
            if (rect.top < windowHeight - 50 && !bar.style.width) {
                const width = bar.getAttribute('data-width');
                setTimeout(() => {
                    bar.style.width = width + '%';
                }, 200);
            }
        });
    }
    
    window.addEventListener('scroll', animateSkillBars);
    animateSkillBars();
    
    // ========== STATS COUNTER ANIMATION ==========
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;
    
    function animateStats() {
        if (animated) return;
        
        const statsSection = document.querySelector('.about-card-premium:last-child');
        if (statsSection) {
            const rect = statsSection.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                animated = true;
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-count'));
                    let current = 0;
                    const increment = target / 50;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            stat.textContent = target;
                            clearInterval(timer);
                        } else {
                            stat.textContent = Math.floor(current);
                        }
                    }, 30);
                });
            }
        }
    }
    
    window.addEventListener('scroll', animateStats);
    animateStats();
    
    // ========== ACTIVE NAVIGATION ==========
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('section');
    
    function updateActiveNav() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    }
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = item.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
    
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav();
    
    // ========== NAVBAR SCROLL EFFECT ==========
    const navContainer = document.querySelector('.nav-container');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navContainer.classList.add('scrolled');
        } else {
            navContainer.classList.remove('scrolled');
        }
    });
    
    // ========== MOBILE NAVIGATION TOGGLE ==========
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
        
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
    
    // ========== BUTTON NAVIGATION ==========
    const contactBtn = document.getElementById('contact-btn');
    const projectBtn = document.getElementById('project-btn');
    
    if (contactBtn) {
        contactBtn.addEventListener('click', () => {
            document.querySelector('#contact').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }
    
    if (projectBtn) {
        projectBtn.addEventListener('click', () => {
            document.querySelector('#skills').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }
    
    // ========== CONTACT FORM SUBMIT ==========
    const contactForm = document.querySelector('.contact-form-premium');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const alertDiv = document.createElement('div');
            alertDiv.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: linear-gradient(135deg, #1a1a1a, #0a0a0a);
                border: 1px solid #ffd700;
                border-radius: 20px;
                padding: 30px 50px;
                text-align: center;
                z-index: 10001;
                box-shadow: 0 0 50px rgba(255,215,0,0.3);
                animation: fadeInUp 0.3s ease;
            `;
            alertDiv.innerHTML = `
                <i class="fas fa-check-circle" style="font-size: 50px; color: #ffd700; margin-bottom: 15px; display: block;"></i>
                <h3 style="color: #ffd700; margin-bottom: 10px;">Pesan Terkirim!</h3>
                <p style="color: #ccc;">Terima kasih! Akan segera saya balas. ✨</p>
            `;
            document.body.appendChild(alertDiv);
            
            setTimeout(() => {
                alertDiv.style.animation = 'fadeOutDown 0.3s ease';
                setTimeout(() => alertDiv.remove(), 300);
            }, 2500);
            
            contactForm.reset();
        });
    }
    
    // ========== ADDITIONAL STYLES ==========
    const styleAnim = document.createElement('style');
    styleAnim.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translate(-50%, -40%);
            }
            to {
                opacity: 1;
                transform: translate(-50%, -50%);
            }
        }
        @keyframes fadeOutDown {
            from {
                opacity: 1;
                transform: translate(-50%, -50%);
            }
            to {
                opacity: 0;
                transform: translate(-50%, -60%);
            }
        }
        .reveal {
            opacity: 0;
            transform: translateY(40px);
            transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .reveal.active {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(styleAnim);
    
    // ========== PARALLAX EFFECT ON HERO IMAGE ==========
    const heroImage = document.querySelector('.hero-image');
    if (heroImage) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            heroImage.style.transform = `translateY(${scrolled * 0.2}px)`;
        });
    }
    
    // ========== SPARKLE EFFECT ==========
    function createSparkle() {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✦';
        sparkle.style.cssText = `
            position: fixed;
            left: ${Math.random() * window.innerWidth}px;
            top: ${Math.random() * window.innerHeight}px;
            color: #ffd700;
            font-size: ${Math.random() * 20 + 10}px;
            pointer-events: none;
            z-index: 9999;
            animation: sparkleAnim 1s ease-out forwards;
        `;
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 1000);
    }
    
    const sparkleStyle = document.createElement('style');
    sparkleStyle.textContent = `
        @keyframes sparkleAnim {
            0% {
                opacity: 1;
                transform: scale(1) rotate(0deg);
            }
            100% {
                opacity: 0;
                transform: scale(0) rotate(180deg);
            }
        }
    `;
    document.head.appendChild(sparkleStyle);
    
    // Random sparkles on scroll (kurangi frekuensi untuk performa)
    let lastScroll = 0;
    let sparkleTimeout;
    window.addEventListener('scroll', () => {
        if (sparkleTimeout) clearTimeout(sparkleTimeout);
        sparkleTimeout = setTimeout(() => {
            const currentScroll = window.pageYOffset;
            if (Math.abs(currentScroll - lastScroll) > 150) {
                const sparkleCount = window.innerWidth < 768 ? 1 : 2;
                for (let i = 0; i < sparkleCount; i++) {
                    setTimeout(() => createSparkle(), i * 100);
                }
                lastScroll = currentScroll;
            }
        }, 100);
    });
    
    // ========== VANILLA TILT EFFECT (Desktop only) ==========
    if (typeof VanillaTilt !== 'undefined' && window.innerWidth > 768) {
        VanillaTilt.init(document.querySelectorAll('.about-card-premium, .skills-category, .hobby-card-premium, .timeline-content-premium, .contact-card-premium'), {
            max: 10,
            speed: 400,
            glare: true,
            'max-glare': 0.3,
            scale: 1.02
        });
    }
    
    // ========== IMAGE LOAD ==========
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', () => {
            img.style.opacity = '1';
        });
        if (img.complete) {
            img.style.opacity = '1';
        }
        img.style.transition = 'opacity 0.5s ease';
    });
    
    // ========== CONSOLE WELCOME ==========
    console.log('%c✨ SUPER ULTIMATE GOLDEN PORTFOLIO ✨', 'color: #ffd700; font-size: 20px; font-weight: bold;');
    console.log('%cTerima kasih telah mengunjungi portfolio premium saya!', 'color: #ffd700; font-size: 14px;');
    console.log('%cDibuat dengan ❤️ dan semangat emas 🏆', 'color: #ffd700; font-size: 12px;');
    
    // ========== iOS SAFE AREA ==========
    if (/iPhone|iPad|iPod/.test(navigator.userAgent)) {
        document.body.style.padding = 'env(safe-area-inset-top) 0 env(safe-area-inset-bottom) 0';
    }
});

// ========== WEBGL CHECK ==========
(function checkWebGL() {
    try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        if (!gl) {
            console.warn('WebGL not supported, using fallback');
            const canvas3d = document.getElementById('bg-canvas-3d');
            if (canvas3d) canvas3d.style.display = 'none';
        }
    } catch (e) {
        console.warn('WebGL error:', e);
    }
})();