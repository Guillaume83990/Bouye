/* ========================================
   BOUYÉ - MOULES SAINT-TROPEZ
   JavaScript Final Optimisé
   Author: Sud Web Project - Guillaume
======================================== */

// ===== VARIABLES GLOBALES =====
let scene, camera, renderer, mussels = [];
let mouseX = 0, mouseY = 0;
const windowHalfX = window.innerWidth / 2;
const windowHalfY = window.innerHeight / 2;

// ===== LOADER =====
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) {
            loader.classList.add('hidden');

            // Init animations après le loader
            setTimeout(() => {
                initAOS();
                initScrollAnimations();
            }, 500);
        }
    }, 2000);
});

// ===== PARTICLES.JS =====
if (document.getElementById('particles-js')) {
    particlesJS('particles-js', {
        particles: {
            number: {
                value: 60,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: '#C9A961'
            },
            shape: {
                type: 'circle'
            },
            opacity: {
                value: 0.3,
                random: true,
                anim: {
                    enable: true,
                    speed: 1,
                    opacity_min: 0.1,
                    sync: false
                }
            },
            size: {
                value: 3,
                random: true,
                anim: {
                    enable: true,
                    speed: 2,
                    size_min: 0.1,
                    sync: false
                }
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: '#C9A961',
                opacity: 0.2,
                width: 1
            },
            move: {
                enable: true,
                speed: 1,
                direction: 'none',
                random: true,
                straight: false,
                out_mode: 'out',
                bounce: false
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: {
                    enable: true,
                    mode: 'grab'
                },
                resize: true
            },
            modes: {
                grab: {
                    distance: 140,
                    line_linked: {
                        opacity: 0.5
                    }
                }
            }
        },
        retina_detect: true
    });
}

// ===== THREE.JS - MOULES 3D =====
function initThreeJS() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    // Scene
    scene = new THREE.Scene();

    // Camera
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    // Renderer
    renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Lumières
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xC9A961, 1);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    // Créer des moules (formes ovales)
    const musselGeometry = new THREE.SphereGeometry(0.2, 16, 16);
    musselGeometry.scale(1, 0.6, 1.2);

    const musselMaterial = new THREE.MeshPhongMaterial({
        color: 0x0A3D62,
        shininess: 100,
        specular: 0xC9A961
    });

    // Ajouter plusieurs moules
    for (let i = 0; i < 12; i++) {
        const mussel = new THREE.Mesh(musselGeometry, musselMaterial);

        mussel.position.x = Math.random() * 10 - 5;
        mussel.position.y = Math.random() * 10 - 5;
        mussel.position.z = Math.random() * 5 - 2.5;

        mussel.rotation.x = Math.random() * Math.PI;
        mussel.rotation.y = Math.random() * Math.PI;

        mussel.userData = {
            speedX: (Math.random() - 0.5) * 0.01,
            speedY: (Math.random() - 0.5) * 0.01,
            rotationSpeed: (Math.random() - 0.5) * 0.02
        };

        scene.add(mussel);
        mussels.push(mussel);
    }

    // Animation loop
    animate3D();
}

function animate3D() {
    requestAnimationFrame(animate3D);

    // Mouvement subtil de la caméra
    camera.position.x += (mouseX * 0.0005 - camera.position.x) * 0.05;
    camera.position.y += (-mouseY * 0.0005 - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    // Animer les moules
    mussels.forEach(mussel => {
        mussel.position.x += mussel.userData.speedX;
        mussel.position.y += mussel.userData.speedY;
        mussel.rotation.y += mussel.userData.rotationSpeed;

        // Rebond sur les bords
        if (Math.abs(mussel.position.x) > 5) mussel.userData.speedX *= -1;
        if (Math.abs(mussel.position.y) > 5) mussel.userData.speedY *= -1;
    });

    renderer.render(scene, camera);
}

// Initialiser Three.js
if (document.getElementById('hero-canvas')) {
    initThreeJS();
}

// Suivi de la souris
document.addEventListener('mousemove', (event) => {
    mouseX = event.clientX - windowHalfX;
    mouseY = event.clientY - windowHalfY;
});

// Responsive Three.js
window.addEventListener('resize', () => {
    if (camera && renderer) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }
});

// ===== NAVIGATION =====
const navbar = document.getElementById('navbar');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Navbar scrolled state
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Hide/show navbar
    if (currentScroll > 100) {
        if (currentScroll > lastScroll) {
            navbar.classList.add('hidden');
        } else {
            navbar.classList.remove('hidden');
        }
    }

    lastScroll = currentScroll;

    // Update active nav link
    updateActiveNavLink();
});

// Mobile menu toggle
if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        const isActive = navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        navToggle.setAttribute('aria-expanded', isActive);
        document.body.style.overflow = isActive ? 'hidden' : '';
    });
}

// Close menu on link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navToggle && navMenu) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    });
});

// Smooth scroll
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Update active nav link
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.pageYOffset + 150;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ===== GSAP ANIMATIONS =====
function initScrollAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        console.warn('GSAP ou ScrollTrigger non chargé');
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // Parallax elements
    document.querySelectorAll('.parallax-element').forEach(element => {
        const speed = parseFloat(element.dataset.speed) || 0.5;

        gsap.to(element, {
            y: () => -100 * speed,
            ease: 'none',
            scrollTrigger: {
                trigger: element,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });
    });

    // Floating elements
    document.querySelectorAll('.floating').forEach(element => {
        gsap.to(element, {
            y: -20,
            duration: 2,
            ease: 'power1.inOut',
            yoyo: true,
            repeat: -1
        });
    });

    // Progress rings
    document.querySelectorAll('.progress-ring-circle').forEach(circle => {
        const percent = parseInt(circle.dataset.percent);
        const circumference = 2 * Math.PI * 80;
        const offset = circumference - (percent / 100) * circumference;

        gsap.to(circle, {
            strokeDashoffset: offset,
            duration: 2,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: circle,
                start: 'top 80%',
                once: true
            }
        });
    });
}

// ===== COMPTEURS ANIMÉS =====
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number, .counter');

    counters.forEach(counter => {
        const target = parseInt(counter.dataset.count);
        let current = 0;
        const increment = target / 60; // 60 frames pour 1 seconde
        const duration = 2000; // 2 secondes
        const frameTime = duration / 60;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                setTimeout(updateCounter, frameTime);
            } else {
                counter.textContent = target;
            }
        };

        // Observer pour déclencher au scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && counter.textContent === '0') {
                    updateCounter();
                    observer.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(counter);
    });
}

// ===== AOS INITIALIZATION =====
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100,
            easing: 'ease-out-cubic',
            disable: 'mobile' // Désactiver sur mobile pour de meilleures performances
        });
    }

    animateCounters();
}

// ===== FORMULAIRE CONTACT =====
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        const submitBtn = contactForm.querySelector('.btn-submit');
        const formMessage = document.getElementById('formMessage');

        // Validation
        if (!data.name || !data.email || !data.phone || !data.message) {
            showFormMessage('Veuillez remplir tous les champs obligatoires.', 'error');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showFormMessage('Veuillez entrer une adresse email valide.', 'error');
            return;
        }

        // Phone validation (format français)
        const phoneRegex = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;
        if (!phoneRegex.test(data.phone)) {
            showFormMessage('Veuillez entrer un numéro de téléphone valide (ex: 06 12 34 56 78).', 'error');
            return;
        }

        // Loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        try {
            // Simulation d'envoi (remplacer par votre API)
            await new Promise(resolve => setTimeout(resolve, 2000));

            // ICI : Remplacer par votre endpoint
            /*
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            
            if (!response.ok) throw new Error('Erreur serveur');
            */

            showFormMessage('✅ Merci ! Votre demande a été envoyée avec succès. Nous vous répondrons dans les plus brefs délais (sous 24h).', 'success');
            contactForm.reset();

        } catch (error) {
            console.error('Erreur formulaire:', error);
            showFormMessage('❌ Une erreur est survenue. Veuillez réessayer ou nous contacter par téléphone au 04 94 97 07 59.', 'error');
        } finally {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    });
}

function showFormMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    if (formMessage) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;

        // Scroll vers le message
        formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        // Auto-hide après 8 secondes
        setTimeout(() => {
            formMessage.className = 'form-message';
        }, 8000);
    }
}

// ===== BACK TO TOP =====
const backToTop = document.getElementById('backToTop');

if (backToTop) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== MAP INTERACTIVE =====
const deliveryPoints = document.querySelectorAll('.delivery-points circle');

deliveryPoints.forEach(point => {
    point.addEventListener('mouseenter', function () {
        const city = this.dataset.city;

        // Animation au survol
        if (typeof gsap !== 'undefined') {
            gsap.to(this, {
                attr: { r: 14 },
                duration: 0.3,
                ease: 'back.out'
            });
        }

        console.log('Livraison à ' + city);
    });

    point.addEventListener('mouseleave', function () {
        if (!this.classList.contains('active')) {
            if (typeof gsap !== 'undefined') {
                gsap.to(this, {
                    attr: { r: 8 },
                    duration: 0.3,
                    ease: 'power2.out'
                });
            }
        }
    });
});

// ===== PARALLAX SCROLL EFFECT =====
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;

            // Hero parallax
            const heroContent = document.querySelector('.hero-content');
            if (heroContent && scrolled < window.innerHeight) {
                heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
                heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
            }

            ticking = false;
        });

        ticking = true;
    }
}, { passive: true });

// ===== LAZY LOADING IMAGES =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                const src = img.getAttribute('data-src');

                if (src) {
                    img.src = src;
                    img.removeAttribute('data-src');
                    img.style.opacity = '0';
                    img.style.transition = 'opacity 0.6s ease';

                    img.onload = () => {
                        img.style.opacity = '1';
                    };
                }

                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===== PERFORMANCE OPTIMIZATION =====
let resizeTimeout;

window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        if (camera && renderer) {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        }

        // Refresh AOS
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    }, 250);
}, { passive: true });

// ===== SMOOTH SCROLL POLYFILL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ===== FORM INPUT ANIMATIONS =====
const formInputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');

formInputs.forEach(input => {
    input.addEventListener('focus', function () {
        const line = this.parentElement.querySelector('.form-line');
        if (line) {
            line.style.width = '100%';
        }
    });

    input.addEventListener('blur', function () {
        if (!this.value) {
            const line = this.parentElement.querySelector('.form-line');
            if (line) {
                line.style.width = '0';
            }
        }
    });
});

// ===== PREVENT MOBILE SCROLL DURING MENU =====
if (navMenu) {
    const preventScroll = (e) => {
        if (navMenu.classList.contains('active')) {
            e.preventDefault();
        }
    };

    document.addEventListener('touchmove', preventScroll, { passive: false });
}

// ===== IMAGE HOVER EFFECTS =====
const imageWrappers = document.querySelectorAll('.image-wrapper');

imageWrappers.forEach(wrapper => {
    wrapper.addEventListener('mouseenter', function () {
        const img = this.querySelector('img');
        if (img) {
            img.style.transform = 'scale(1.15)';
        }
    });

    wrapper.addEventListener('mouseleave', function () {
        const img = this.querySelector('img');
        if (img) {
            img.style.transform = 'scale(1)';
        }
    });
});

// ===== ACCESSIBILITY =====
// Gestion du clavier pour la navigation
document.addEventListener('keydown', (e) => {
    // Escape pour fermer le menu mobile
    if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }
});

// ===== CONSOLE MESSAGE =====
console.log('%c🦪 Bouyé - Moules de Bouchot Saint-Tropez', 'background: #0A3D62; color: #C9A961; padding: 15px 30px; font-size: 18px; font-weight: bold; border-radius: 8px;');
console.log('%c✨ Site développé par Sud Web Project - Guillaume', 'color: #2C6B7F; font-size: 14px; font-weight: 600;');
console.log('%c🚀 Three.js • GSAP • Particles.js • AOS', 'color: #666; font-size: 11px;');

// ===== INIT ON DOM READY =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('🎬 Initialisation du site Bouyé...');

    // Vérifier les dépendances
    if (typeof THREE === 'undefined') {
        console.warn('⚠️ Three.js non chargé - animations 3D désactivées');
    }

    if (typeof gsap === 'undefined') {
        console.warn('⚠️ GSAP non chargé - animations avancées désactivées');
    }

    if (typeof AOS === 'undefined') {
        console.warn('⚠️ AOS non chargé - animations scroll désactivées');
    }

    if (typeof particlesJS === 'undefined') {
        console.warn('⚠️ Particles.js non chargé - particules désactivées');
    }
});

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
    console.error('Erreur JavaScript:', e.message);
});

// ===== MODAL RECETTES =====
const recetteBtns = document.querySelectorAll('.recette-cta');
const recetteModal = document.getElementById('recetteModal');
const recetteModalBody = document.getElementById('recetteModalBody');
const recetteModalClose = recetteModal ? recetteModal.querySelector('.modal-close') : null;

const recettes = {
    marinieres: {
        title: 'Moules Marinières - La Recette Classique',
        content: `
            <div class="recipe-meta">
                <div class="recipe-meta-item">
                    <strong>Préparation</strong>
                    <span>15 min</span>
                </div>
                <div class="recipe-meta-item">
                    <strong>Cuisson</strong>
                    <span>10 min</span>
                </div>
                <div class="recipe-meta-item">
                    <strong>Personnes</strong>
                    <span>4</span>
                </div>
                <div class="recipe-meta-item">
                    <strong>Difficulté</strong>
                    <span>Facile</span>
                </div>
            </div>

            <h3>Ingrédients</h3>
            <ul>
                <li><strong>2 kg de moules de bouchot Bouyé</strong> (Label Rouge AOP)</li>
                <li>3 échalotes émincées</li>
                <li>1 bouquet de persil plat frais</li>
                <li>30 cl de vin blanc sec (Muscadet ou Entre-Deux-Mers)</li>
                <li>40 g de beurre demi-sel</li>
                <li>Poivre du moulin</li>
            </ul>

            <h3>Préparation</h3>
            <ol>
                <li><strong>Nettoyer les moules :</strong> Gratter les coquilles, retirer les barbes. Jeter celles qui restent ouvertes. <em>(Utilisez nos moules prêtes à cuire Bouyé pour gagner du temps !)</em></li>
                <li><strong>Faire suer les échalotes :</strong> Dans une grande cocotte, faire fondre 20g de beurre et faire revenir les échalotes 2-3 minutes sans colorer.</li>
                <li><strong>Ajouter le vin :</strong> Verser le vin blanc, poivrer (pas de sel). Porter à ébullition.</li>
                <li><strong>Cuire les moules :</strong> Ajouter les moules, couvrir et cuire à feu vif 5-7 minutes en secouant la cocotte. Les moules sont prêtes quand elles sont ouvertes.</li>
                <li><strong>Finir :</strong> Retirer du feu, ajouter le reste de beurre et le persil haché. Mélanger délicatement.</li>
                <li><strong>Servir :</strong> Répartir dans des assiettes creuses avec le jus. Accompagner de frites belges et pain frais !</li>
            </ol>

            <div class="recipe-tip">
                <strong>💡 Astuce du chef :</strong><br>
                Ne jamais trop cuire les moules ! Dès qu'elles sont ouvertes, c'est prêt. 
                Jetez celles qui ne se sont pas ouvertes après cuisson.
            </div>

            <h4>🍷 Accord vin recommandé</h4>
            <p>Muscadet sur lie ou Entre-Deux-Mers bien frais (8-10°C)</p>
        `
    },
    provencale: {
        title: 'Moules à la Provençale - Saveurs du Sud',
        content: `
            <div class="recipe-meta">
                <div class="recipe-meta-item">
                    <strong>Préparation</strong>
                    <span>20 min</span>
                </div>
                <div class="recipe-meta-item">
                    <strong>Cuisson</strong>
                    <span>15 min</span>
                </div>
                <div class="recipe-meta-item">
                    <strong>Personnes</strong>
                    <span>4</span>
                </div>
                <div class="recipe-meta-item">
                    <strong>Difficulté</strong>
                    <span>Moyen</span>
                </div>
            </div>

            <h3>Ingrédients</h3>
            <ul>
                <li><strong>2 kg de moules de bouchot Bouyé</strong></li>
                <li>4 tomates bien mûres</li>
                <li>4 gousses d'ail</li>
                <li>1 oignon</li>
                <li>1 bouquet de basilic frais</li>
                <li>20 cl de vin blanc</li>
                <li>4 cuillères à soupe d'huile d'olive</li>
                <li>1 cuillère à café d'herbes de Provence</li>
                <li>Sel, poivre</li>
            </ul>

            <h3>Préparation</h3>
            <ol>
                <li><strong>Préparer les tomates :</strong> Monder (plonger 30 sec dans l'eau bouillante), peler, épépiner et couper en dés.</li>
                <li><strong>Sauce :</strong> Dans une cocotte, chauffer l'huile d'olive. Faire revenir l'oignon émincé et l'ail haché 3 minutes.</li>
                <li><strong>Tomates :</strong> Ajouter les dés de tomates, herbes de Provence. Cuire 10 minutes à feu doux. Saler, poivrer.</li>
                <li><strong>Cuire les moules :</strong> Ajouter le vin blanc, porter à ébullition. Ajouter les moules, couvrir, cuire 5-7 minutes à feu vif.</li>
                <li><strong>Finir :</strong> Parsemer de basilic frais ciselé.</li>
            </ol>

            <div class="recipe-tip">
                <strong>💡 Astuce du chef :</strong><br>
                Utilisez des tomates mûres de saison. Ajoutez une pincée de piment d'Espelette pour relever !
            </div>

            <h4>🍷 Accord vin recommandé</h4>
            <p>Rosé de Provence ou Bandol blanc</p>
        `
    },
    roquefort: {
        title: 'Moules au Roquefort - Version Gourmande',
        content: `
            <div class="recipe-meta">
                <div class="recipe-meta-item">
                    <strong>Préparation</strong>
                    <span>10 min</span>
                </div>
                <div class="recipe-meta-item">
                    <strong>Cuisson</strong>
                    <span>12 min</span>
                </div>
                <div class="recipe-meta-item">
                    <strong>Personnes</strong>
                    <span>4</span>
                </div>
                <div class="recipe-meta-item">
                    <strong>Difficulté</strong>
                    <span>Facile</span>
                </div>
            </div>

            <h3>Ingrédients</h3>
            <ul>
                <li><strong>2 kg de moules Bouyé</strong></li>
                <li>150 g de Roquefort</li>
                <li>30 cl de crème fraîche épaisse</li>
                <li>2 échalotes</li>
                <li>20 cl de vin blanc</li>
                <li>1 bouquet de ciboulette</li>
                <li>20 g de beurre</li>
                <li>Poivre</li>
            </ul>

            <h3>Préparation</h3>
            <ol>
                <li><strong>Échalotes :</strong> Faire fondre le beurre, faire revenir les échalotes 2 minutes.</li>
                <li><strong>Cuire les moules :</strong> Ajouter le vin blanc, porter à ébullition. Ajouter les moules, couvrir, cuire 5-6 minutes.</li>
                <li><strong>Retirer les moules :</strong> Sortir avec une écumoire, réserver au chaud.</li>
                <li><strong>Sauce :</strong> Filtrer le jus, ajouter la crème fraîche, porter à ébullition.</li>
                <li><strong>Roquefort :</strong> Émietter dans la sauce. Laisser fondre. Poivrer (pas de sel).</li>
                <li><strong>Servir :</strong> Verser la sauce sur les moules. Parsemer de ciboulette.</li>
            </ol>

            <div class="recipe-tip">
                <strong>💡 Astuce du chef :</strong><br>
                Pour une sauce onctueuse, ajoutez 1 cuillère de Maïzena. Ne salez JAMAIS, le roquefort est déjà très salé !
            </div>

            <h4>🍷 Accord vin recommandé</h4>
            <p>Sauternes ou Gewurztraminer</p>
        `
    },
    curry: {
        title: 'Moules Curry Coco - Évasion Exotique',
        content: `
            <div class="recipe-meta">
                <div class="recipe-meta-item">
                    <strong>Préparation</strong>
                    <span>15 min</span>
                </div>
                <div class="recipe-meta-item">
                    <strong>Cuisson</strong>
                    <span>13 min</span>
                </div>
                <div class="recipe-meta-item">
                    <strong>Personnes</strong>
                    <span>4</span>
                </div>
                <div class="recipe-meta-item">
                    <strong>Difficulté</strong>
                    <span>Moyen</span>
                </div>
            </div>

            <h3>Ingrédients</h3>
            <ul>
                <li><strong>2 kg de moules Bouyé</strong></li>
                <li>40 cl de lait de coco</li>
                <li>2 cuillères à soupe de curry jaune</li>
                <li>2 cm de gingembre frais râpé</li>
                <li>2 gousses d'ail</li>
                <li>1 oignon</li>
                <li>1 citron vert</li>
                <li>Coriandre fraîche</li>
                <li>1 cuillère à soupe d'huile</li>
            </ul>

            <h3>Préparation</h3>
            <ol>
                <li><strong>Base :</strong> Faire revenir l'oignon, l'ail et le gingembre 3 minutes.</li>
                <li><strong>Curry :</strong> Ajouter le curry, cuire 1 minute.</li>
                <li><strong>Lait de coco :</strong> Verser, porter à ébullition.</li>
                <li><strong>Moules :</strong> Ajouter, couvrir, cuire 5-7 minutes.</li>
                <li><strong>Finir :</strong> Jus de citron vert, coriandre fraîche.</li>
            </ol>

            <div class="recipe-tip">
                <strong>💡 Astuce du chef :</strong><br>
                Servir avec du riz basmati ou des nouilles de riz. Ajustez le piquant selon vos goûts !
            </div>

            <h4>🍷 Accord vin recommandé</h4>
            <p>Riesling ou Gewurztraminer</p>
        `
    },
    gratinees: {
        title: 'Moules Gratinées - Entrée Festive',
        content: `
            <div class="recipe-meta">
                <div class="recipe-meta-item">
                    <strong>Préparation</strong>
                    <span>25 min</span>
                </div>
                <div class="recipe-meta-item">
                    <strong>Cuisson</strong>
                    <span>15 min</span>
                </div>
                <div class="recipe-meta-item">
                    <strong>Personnes</strong>
                    <span>6</span>
                </div>
                <div class="recipe-meta-item">
                    <strong>Difficulté</strong>
                    <span>Élaboré</span>
                </div>
            </div>

            <h3>Ingrédients</h3>
            <ul>
                <li><strong>2 kg de moules Bouyé</strong></li>
                <li>100 g de beurre d'escargot</li>
                <li>100 g de chapelure</li>
                <li>50 g de parmesan râpé</li>
                <li>4 gousses d'ail</li>
                <li>1 bouquet de persil</li>
                <li>10 cl de vin blanc</li>
            </ul>

            <h3>Préparation</h3>
            <ol>
                <li><strong>Cuire les moules :</strong> Au vin blanc, 5 minutes. Retirer une demi-coquille.</li>
                <li><strong>Beurre :</strong> Mélanger beurre, ail, persil haché.</li>
                <li><strong>Garnir :</strong> Disposer les moules, ajouter beurre.</li>
                <li><strong>Chapelure :</strong> Saupoudrer chapelure + parmesan.</li>
                <li><strong>Gratiner :</strong> Four 200°C, 8-10 minutes, mode grill 2 minutes.</li>
            </ol>

            <div class="recipe-tip">
                <strong>💡 Astuce du chef :</strong><br>
                Servir brûlant en apéritif sur un lit de gros sel. Effet garanti !
            </div>

            <h4>🍷 Accord vin recommandé</h4>
            <p>Champagne brut ou Crémant</p>
        `
    },
    espagnoles: {
        title: 'Moules à l\'Espagnole - Tapas Épicées',
        content: `
            <div class="recipe-meta">
                <div class="recipe-meta-item">
                    <strong>Préparation</strong>
                    <span>18 min</span>
                </div>
                <div class="recipe-meta-item">
                    <strong>Cuisson</strong>
                    <span>14 min</span>
                </div>
                <div class="recipe-meta-item">
                    <strong>Personnes</strong>
                    <span>4</span>
                </div>
                <div class="recipe-meta-item">
                    <strong>Difficulté</strong>
                    <span>Moyen</span>
                </div>
            </div>

            <h3>Ingrédients</h3>
            <ul>
                <li><strong>2 kg de moules Bouyé</strong></li>
                <li>150 g de chorizo fort en rondelles</li>
                <li>2 poivrons rouges</li>
                <li>3 tomates</li>
                <li>2 gousses d'ail</li>
                <li>1 cuillère à café de paprika fumé</li>
                <li>15 cl de vin blanc</li>
                <li>Huile d'olive</li>
                <li>Piment (optionnel)</li>
            </ul>

            <h3>Préparation</h3>
            <ol>
                <li><strong>Chorizo :</strong> Faire dorer les rondelles 3 minutes.</li>
                <li><strong>Légumes :</strong> Ajouter poivrons, ail, paprika. Cuire 5 minutes.</li>
                <li><strong>Tomates :</strong> Ajouter tomates concassées, cuire 3 minutes.</li>
                <li><strong>Moules :</strong> Ajouter vin blanc et moules, couvrir 5-7 minutes.</li>
                <li><strong>Servir :</strong> Parsemer de persil, servir avec pain grillé.</li>
            </ol>

            <div class="recipe-tip">
                <strong>💡 Astuce du chef :</strong><br>
                Le chorizo libère son huile épicée. Parfait pour tremper le pain !
            </div>

            <h4>🍷 Accord vin recommandé</h4>
            <p>Rioja ou Côtes du Rhône</p>
        `
    }
};

if (recetteBtns) {
    recetteBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const recetteId = btn.dataset.recette;
            const recette = recettes[recetteId];

            if (recette && recetteModalBody) {
                recetteModalBody.innerHTML = `
                    <h2>${recette.title}</h2>
                    ${recette.content}
                `;
                recetteModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
}

// Fermer modal recettes
if (recetteModalClose) {
    recetteModalClose.addEventListener('click', () => {
        recetteModal.classList.remove('active');
        document.body.style.overflow = '';
    });
}

if (recetteModal) {
    const overlay = recetteModal.querySelector('.modal-overlay');
    if (overlay) {
        overlay.addEventListener('click', () => {
            recetteModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
}

// Fermer avec Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && recetteModal && recetteModal.classList.contains('active')) {
        recetteModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});