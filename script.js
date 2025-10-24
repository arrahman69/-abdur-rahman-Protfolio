
        // ENHANCED CURSOR FUNCTIONALITY
        const cursor = document.querySelector('.cursor');
        const follower = document.querySelector('.cursor-follower');
        const glow = document.querySelector('.cursor-glow');
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        let followerX = 0, followerY = 0;
        let glowX = 0, glowY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Create enhanced trail effect with varied colors
            if (Math.random() > 0.6) {
                const trail = document.createElement('div');
                trail.className = 'cursor-trail';
                trail.style.left = e.clientX + 'px';
                trail.style.top = e.clientY + 'px';
                const colors = ['var(--primary-blue)', 'var(--primary-orange)', 'var(--accent-purple)', 'var(--accent-pink)'];
                trail.style.background = colors[Math.floor(Math.random() * colors.length)];
                document.body.appendChild(trail);
                setTimeout(() => trail.remove(), 800);
            }
        });

        // Click effect
        document.addEventListener('mousedown', () => {
            cursor.classList.add('active');
        });

        document.addEventListener('mouseup', () => {
            cursor.classList.remove('active');
        });

        function animateCursor() {
            // Smooth cursor movement with easing
            cursorX += (mouseX - cursorX) * 0.5;
            cursorY += (mouseY - cursorY) * 0.5;
            followerX += (mouseX - followerX) * 0.15;
            followerY += (mouseY - followerY) * 0.15;
            glowX += (mouseX - glowX) * 0.08;
            glowY += (mouseY - glowY) * 0.08;

            cursor.style.left = cursorX + 'px';
            cursor.style.top = cursorY + 'px';
            follower.style.left = followerX + 'px';
            follower.style.top = followerY + 'px';
            glow.style.left = glowX + 'px';
            glow.style.top = glowY + 'px';

            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Enhanced cursor hover effects
        document.querySelectorAll('a, button, .project-card, .skill-card, input, textarea, .nav-links a').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hover');
                follower.style.transform = 'scale(1.5)';
                follower.style.borderColor = 'var(--primary-orange)';
                glow.style.transform = 'scale(2.5)';
                glow.style.opacity = '0.4';
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover');
                follower.style.transform = 'scale(1)';
                follower.style.borderColor = 'var(--accent-purple)';
                glow.style.transform = 'scale(1)';
                glow.style.opacity = '0.2';
            });
        });

        // Particles with enhanced colors
        const particlesContainer = document.getElementById('particles');
        const colors = ['var(--primary-blue)', 'var(--primary-orange)', 'var(--accent-purple)', 'var(--accent-pink)'];
        for (let i = 0; i < 60; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 25 + 's';
            particle.style.animationDuration = (Math.random() * 15 + 15) + 's';
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            particlesContainer.appendChild(particle);
        }

        // Mobile Menu Toggle
        function toggleMenu() {
            document.querySelector('.nav-links').classList.toggle('active');
        }

        // Theme Toggle
        function toggleTheme() {
            document.body.classList.toggle('light-mode');
            const btn = document.querySelector('.theme-toggle');
            if (document.body.classList.contains('light-mode')) {
                btn.innerHTML = '☀️ Light Mode';
            } else {
                btn.innerHTML = '🌙 Dark Mode';
            }
        }

        // Smooth Scroll
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                    document.querySelector('.nav-links').classList.remove('active');
                }
            });
        });

        // Scroll Animations
        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -80px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

        // Projects Filter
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
                        }, 400);
                    }
                });
            });
        });

        // Contact Form with Enhanced Notification
        document.getElementById('contactForm').addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Show notification with progress bar
            const notification = document.getElementById('notification');
            notification.classList.add('show');
            
            // Reset form
            e.target.reset();
            
            // Auto-hide notification after 5 seconds
            setTimeout(() => {
                notification.classList.remove('show');
            }, 5000);
        });

        // Close Notification
        function closeNotification() {
            document.getElementById('notification').classList.remove('show');
        }

        // Parallax Effect on Scroll
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.hero-bg');
            parallaxElements.forEach(el => {
                el.style.transform = `translateY(${scrolled * 0.5}px)`;
            });
        });

        // Navbar background on scroll
        window.addEventListener('scroll', () => {
            const nav = document.querySelector('nav');
            if (window.scrollY > 100) {
                nav.style.background = 'rgba(15, 15, 35, 0.99)';
                nav.style.boxShadow = '0 4px 40px rgba(0, 217, 255, 0.4)';
            } else {
                nav.style.background = 'rgba(15, 15, 35, 0.98)';
                nav.style.boxShadow = '0 4px 30px rgba(0, 217, 255, 0.3)';
            }
        });

        // Animate skill bars on scroll
        const skillBars = document.querySelectorAll('.skill-progress');
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fillBar 2.5s ease forwards, shimmerMove 3s ease-in-out infinite';
                }
            });
        }, { threshold: 0.5 });

        skillBars.forEach(bar => skillObserver.observe(bar));

        // Typing effect
        const heroText = document.querySelector('.hero-content p');
        const text = heroText.textContent;
        heroText.textContent = '';
        let i = 0;

        function typeWriter() {
            if (i < text.length) {
                heroText.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }

        setTimeout(typeWriter, 1000);
