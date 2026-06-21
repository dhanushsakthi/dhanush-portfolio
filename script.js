document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------------------
    // 1. THEME SWITCHER LOGIC
    // -------------------------------------------------------------------------
    const themeCheckbox = document.getElementById('theme-checkbox');
    const currentTheme = localStorage.getItem('theme');

    // Default to dark theme if not set, or restore stored preference
    if (currentTheme === 'light') {
        document.body.classList.add('light-theme');
        themeCheckbox.checked = true;
    } else {
        document.body.classList.remove('light-theme');
        themeCheckbox.checked = false;
    }

    themeCheckbox.addEventListener('change', () => {
        if (themeCheckbox.checked) {
            document.body.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
        } else {
            document.body.classList.remove('light-theme');
            localStorage.setItem('theme', 'dark');
        }
        // Force redraw on canvas particle colors
        initParticles();
    });

    // -------------------------------------------------------------------------
    // 2. CANVAS PARTICLE BACKGROUND
    // -------------------------------------------------------------------------
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    const numberOfParticles = 50;

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 0.6 - 0.3;
            this.speedY = Math.random() * 0.6 - 0.3;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Bounce at borders
            if (this.x < 0 || this.x > canvas.width) this.speedX = -this.speedX;
            if (this.y < 0 || this.y > canvas.height) this.speedY = -this.speedY;
        }
        draw(color) {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        particlesArray = [];
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Determine particle and line colors based on theme
        const isLightTheme = document.body.classList.contains('light-theme');
        const particleColor = isLightTheme ? 'rgba(37, 99, 235, 0.15)' : 'rgba(255, 255, 255, 0.12)';
        const lineStrokeColor = isLightTheme ? 'rgba(37, 99, 235, 0.04)' : 'rgba(255, 255, 255, 0.03)';
        
        particlesArray.forEach(p => {
            p.update();
            p.draw(particleColor);
        });

        // Draw connections
        for (let i = 0; i < particlesArray.length; i++) {
            for (let j = i; j < particlesArray.length; j++) {
                const dx = particlesArray[i].x - particlesArray[j].x;
                const dy = particlesArray[i].y - particlesArray[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 110) {
                    ctx.strokeStyle = lineStrokeColor;
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                    ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

    initParticles();
    animateParticles();

    // -------------------------------------------------------------------------
    // 3. TYPING CAROUSEL LOGIC
    // -------------------------------------------------------------------------
    const typingSpan = document.getElementById('typing-text');
    const professions = ['Web Development', 'AI & Machine Learning', 'Data Analytics', 'Software Engineering'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function handleTyping() {
        const currentWord = professions[wordIndex];
        
        if (isDeleting) {
            charIndex--;
            typingSpeed = 50;
        } else {
            charIndex++;
            typingSpeed = 120;
        }

        typingSpan.textContent = currentWord.substring(0, charIndex);

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 1800; // Pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % professions.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(handleTyping, typingSpeed);
    }
    
    setTimeout(handleTyping, 1000);

    // -------------------------------------------------------------------------
    // 4. STICKY NAVBAR & NAVIGATION HIGHLIGHTS
    // -------------------------------------------------------------------------
    const navbar = document.getElementById('navbar');
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.section');

    window.addEventListener('scroll', () => {
        // Sticky class on scroll
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Highlight Active Nav links based on scroll index
        let currentSectionId = '';
        sections.forEach(sec => {
            const sectionTop = sec.offsetTop - 120;
            const sectionHeight = sec.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = sec.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navItems.forEach(item => {
                item.classList.remove('active');
                if (item.getAttribute('href') === `#${currentSectionId}`) {
                    item.classList.add('active');
                }
            });
        }
    });

    // -------------------------------------------------------------------------
    // 5. MOBILE NAVIGATION MENU
    // -------------------------------------------------------------------------
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navLinks = document.getElementById('nav-links');

    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenuToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.replace('fa-bars', 'fa-xmark');
        } else {
            icon.classList.replace('fa-xmark', 'fa-bars');
        }
    });

    // Close menu when navigation link is clicked on mobile viewports
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenuToggle.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
        });
    });

    // -------------------------------------------------------------------------
    // 6. SCROLL ANIMATION TRIGGER (INTERSECTION OBSERVER)
    // -------------------------------------------------------------------------
    const scrollElements = document.querySelectorAll('.animate-scroll');
    
    const elementObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it contains skill bars, animate them specifically
                if (entry.target.classList.contains('skill-bars-showcase')) {
                    const fills = entry.target.querySelectorAll('.skill-bar-fill');
                    fills.forEach(fill => {
                        // Triggers transition from 0 width to final styled width
                        fill.style.width = fill.style.width; 
                    });
                }
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px'
    });

    scrollElements.forEach(el => {
        elementObserver.observe(el);
    });

    // -------------------------------------------------------------------------
    // 7. PROJECTS DETAIL POPUP MODAL DATA & CONTROLLER
    // -------------------------------------------------------------------------
    const projectsData = {
        "1": {
            title: "AI Crowd Interaction Wall",
            tags: ["Python", "OpenCV", "MediaPipe"],
            desc: "An interactive computer vision installation detecting real-time crowd dynamics, hand gesture coordinates, and facial bounding boxes.",
            features: [
                "Engineered real-time frames ingestion pipelines using multi-threaded OpenCV video streaming scripts.",
                "Integrated MediaPipe gesture nodes acting as hands-free tracking markers.",
                "Optimized matrix rendering algorithms on frame arrays to compute boundaries.",
                "Wrote capture sequences saving coordinates directly into operational databases."
            ],
            github: "https://github.com/dhanushsakthi/AI-Crowd-Interaction-Wall.git",
            demo: "#"
        },
        "2": {
            title: "Credit Risk System",
            tags: ["Python", "Scikit-Learn", "Pandas"],
            desc: "A machine learning pipeline evaluating financial credit default probability based on demographic variables and history.",
            features: [
                "Wrote data preprocessing and standard scaling methods handling missing outliers.",
                "Engineered credit score ratios and repayment index vectors.",
                "Trained classification trees and regression estimators using Scikit-Learn structures.",
                "Evaluated model matrices returning classification performance metrics above standard scorebands."
            ],
            github: "https://github.com/dhanushsakthi/Credit_Risk_System.git",
            demo: "#"
        },
        "3": {
            title: "Football Maze Solver",
            tags: ["Pygame", "Reinforcement Learning", "A*"],
            desc: "An intelligent maze routing agent training Q-Learning algorithms with heuristics fallback to solve dynamic 2D pathways.",
            features: [
                "Constructed Pygame visualizers tracking agent nodes, hurdles, and targets.",
                "Programmed Q-matrix training matrices updating step weights across training epochs.",
                "Configured A* algorithm heuristic metrics mapping shortcuts in complex layouts.",
                "Responsive animation speed managers to display real-time path updates."
            ],
            github: "https://github.com/dhanushsakthi/Football_maze-game.git",
            demo: "#"
        },
        "4": {
            title: "Space Maze Game",
            tags: ["Python", "Turtle Graphics"],
            desc: "An event-driven orbital navigator game written using python Turtle libraries, containing collision checks and responsive controls.",
            features: [
                "Built game screens mapping boundary conditions and obstacle coordinates.",
                "Wrote keyboard listeners binding arrow controls to movement transformations.",
                "Calculated bounding box collision distances resetting play states.",
                "Synthesized custom animations and scoreboard gauges."
            ],
            github: "https://github.com/dhanushsakthi/SPACE_MAZE_GAME.git",
            demo: "#"
        },
        "5": {
            title: "Car Racing Game",
            tags: ["Python", "Turtle Graphics"],
            desc: "A multi-player racing game mapping keyboard controls, boundary intersections, and top score saves.",
            features: [
                "Designed multi-sprite setups running concurrent coordinates translations.",
                "Programmed track line collision logic validating player positioning.",
                "Created event listener methods tracking key inputs for steering vectors.",
                "Integrated score keeping files saving records instantly."
            ],
            github: "https://github.com/dhanushsakthi/CAR_GAME.git",
            demo: "#"
        },
        "6": {
            title: "Coin Hunter Game",
            tags: ["Python", "Turtle Graphics"],
            desc: "An arcade style gold collection game tracking random coordinate spawns and timer modules.",
            features: [
                "Wrote random coordinate spawners distributing coins within boundary margins.",
                "Coded distance calculation formulas tracking overlap collisions.",
                "Programmed countdown clock scripts terminating gameplay loops on timeout.",
                "Created sound effects signals playing on coin grab."
            ],
            github: "https://github.com/dhanushsakthi/Coin_Hunter-Game.git",
            demo: "#"
        },
        "7": {
            title: "2D Maze Game",
            tags: ["Pygame", "Python"],
            desc: "A depth-first backtracking maze generator rendering dynamic path meshes with collision checking.",
            features: [
                "Programmed cell grids running stack backtracking search algorithms to generate fresh paths.",
                "Created coordinate boundaries ensuring player movements stay inside paths.",
                "Tuned Pygame frame renders resolving screen flickers.",
                "Implemented level progression triggers loading larger mazes on completion."
            ],
            github: "https://github.com/dhanushsakthi/maze_game.git",
            demo: "#"
        },
        "8": {
            title: "Movie Recommendation System",
            tags: ["Python", "Pandas", "Content-Filtering"],
            desc: "An algorithmic content recommendation system using TF-IDF profiles and cosine similarity calculations.",
            features: [
                "Parsed relational movies tables into structured vector arrays.",
                "Calculated TF-IDF vector matrixes processing title plots and tag summaries.",
                "Processed cosine similarity metrics sorting matches based on seed values.",
                "Created simple query interfaces outputting recommendations."
            ],
            github: "https://github.com/dhanushsakthi",
            demo: "#"
        }
    };

    const modalOverlay = document.getElementById('project-modal');
    const modalContent = document.getElementById('modal-body-content');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    // Event Delegations for dynamic project cards clicks
    document.addEventListener('click', (e) => {
        const card = e.target.closest('.project-card');
        const triggerBtn = e.target.closest('.btn-project-detail');
        
        if (card || triggerBtn) {
            const projectId = (card || triggerBtn).getAttribute('data-project-id');
            const data = projectsData[projectId];
            
            if (data) {
                // Populate Modal content template
                let tagsHTML = data.tags.map(t => `<span class="proj-tag">${t}</span>`).join('');
                let featuresHTML = data.features.map(f => `<li>${f}</li>`).join('');
                
                modalContent.innerHTML = `
                    <div class="modal-project-header">
                        <div class="modal-project-tags">${tagsHTML}</div>
                        <h2>${data.title}</h2>
                    </div>
                    <div class="modal-project-details-grid">
                        <p class="modal-desc-para">${data.desc}</p>
                        <div class="modal-bullets-wrapper">
                            <strong style="display:block; margin-bottom:10px; font-family:var(--font-heading);">Key Contributions & Features</strong>
                            <ul class="modal-bullets-list">${featuresHTML}</ul>
                        </div>
                    </div>
                    <div class="modal-buttons-row">
                        <a href="${data.github}" target="_blank" class="btn btn-primary">
                            <i class="fa-brands fa-github"></i> Repository Code
                        </a>
                        <a href="${data.demo}" class="btn btn-secondary" onclick="event.preventDefault(); alert('Demo environment loading simulated. Repo contains source assets.');">
                            <i class="fa-solid fa-square-rss"></i> Live Preview
                        </a>
                    </div>
                `;
                
                // Show modal overlay
                modalOverlay.classList.add('active');
                document.body.style.overflow = 'hidden'; // Lock main scroll
            }
        }
    });

    // Close Modal event handlers
    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto'; // Unlock main scroll
    }

    modalCloseBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });

    // -------------------------------------------------------------------------
    // 8. CONTACT FORM SUBMIT HANDLER (MOCK INTEGRATION)
    // -------------------------------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.getElementById('form-submit-btn');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Sending message...`;
        
        // Simulate networking delay
        setTimeout(() => {
            const nameInput = document.getElementById('form-name').value;
            
            formStatus.className = 'form-status-alert success';
            formStatus.innerHTML = `<strong>Success!</strong> Thank you, ${nameInput}. Your message has been sent successfully. I will get back to you shortly.`;
            
            // Reset form
            contactForm.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = `<i class="fa-solid fa-paper-plane"></i> Send Message`;
            
            // Dismiss alert after 6 seconds
            setTimeout(() => {
                formStatus.style.display = 'none';
            }, 6000);
        }, 1500);
    });
});
