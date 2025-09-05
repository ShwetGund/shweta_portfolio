// Advanced Portfolio JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });

    // Initialize GSAP
    gsap.registerPlugin(ScrollTrigger);

    // Advanced Variables
    let isLoaded = false;
    let currentTestimonial = 0;

    // Preloader Logic
    const preloader = document.getElementById('preloader');
    const loadingProgress = document.querySelector('.loading-progress');
    
    // Simulate loading progress
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(progressInterval);
            setTimeout(() => {
                preloader.classList.add('hidden');
                isLoaded = true;
                initializeAdvancedFeatures();
            }, 500);
        }
        loadingProgress.style.width = progress + '%';
    }, 200);

    // Custom Cursor
    const cursor = document.getElementById('cursor');
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    if (cursor && cursorDot && cursorOutline && window.innerWidth > 768) {
        let cursorX = 0, cursorY = 0;
        let outlineX = 0, outlineY = 0;

        document.addEventListener('mousemove', (e) => {
            cursorX = e.clientX;
            cursorY = e.clientY;
            cursorDot.style.left = cursorX + 'px';
            cursorDot.style.top = cursorY + 'px';
        });

        // Smooth cursor outline animation
        function updateCursorOutline() {
            outlineX += (cursorX - outlineX) * 0.1;
            outlineY += (cursorY - outlineY) * 0.1;
            cursorOutline.style.left = outlineX + 'px';
            cursorOutline.style.top = outlineY + 'px';
            requestAnimationFrame(updateCursorOutline);
        }
        updateCursorOutline();

        // Cursor hover effects
        const hoverElements = document.querySelectorAll('a, button, .project-card, .skill-item');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
        });
    }

    // Particles.js Background
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: { value: 80, density: { enable: true, value_area: 800 } },
                color: { value: '#6366f1' },
                shape: { type: 'circle' },
                opacity: { value: 0.1, random: true },
                size: { value: 3, random: true },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#6366f1',
                    opacity: 0.1,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1,
                    direction: 'none',
                    random: false,
                    straight: false,
                    out_mode: 'out',
                    bounce: false
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: { enable: true, mode: 'repulse' },
                    onclick: { enable: true, mode: 'push' },
                    resize: true
                }
            },
            retina_detect: true
        });
    }

    // Typed.js for Hero Text
    if (typeof Typed !== 'undefined') {
        const typedElement = document.getElementById('typed-text');
        if (typedElement) {
            new Typed('#typed-text', {
                strings: ['[Your Full Name]', '[Your Job Title]', '[Your Specialty]', '[Your Skill]'],
                typeSpeed: 100,
                backSpeed: 50,
                loop: true,
                showCursor: true,
                cursorChar: '|'
            });
        }

        const roleElement = document.getElementById('role-text');
        if (roleElement) {
            new Typed('#role-text', {
                strings: ['Creating Responsive Web Solutions', 'Building Modern User Interfaces', 'Crafting Digital Experiences'],
                typeSpeed: 80,
                backSpeed: 40,
                loop: true,
                showCursor: false
            });
        }
    }

    // Initialize Advanced Features After Loading
    function initializeAdvancedFeatures() {
        initializeSkillsChart();
        initializeProjectFilters();
        initializeTestimonialSlider();
        initializeBlogFeatures();
        initializeScrollAnimations();
        initializeMagneticEffects();
        initializeCounters();
    }

    // Skills Radar Chart
    function initializeSkillsChart() {
        const canvas = document.getElementById('skills-chart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        canvas.width = 300;
        canvas.height = 300;

        const skills = [
            { name: 'JavaScript', value: 90 },
            { name: 'React', value: 95 },
            { name: 'Node.js', value: 88 },
            { name: 'Python', value: 80 },
            { name: 'Design', value: 85 },
            { name: 'DevOps', value: 75 }
        ];

        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const maxRadius = 120;

        function drawRadarChart() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Draw background circles
            for (let i = 1; i <= 5; i++) {
                ctx.beginPath();
                ctx.arc(centerX, centerY, (maxRadius / 5) * i, 0, 2 * Math.PI);
                ctx.strokeStyle = 'rgba(99, 102, 241, 0.1)';
                ctx.lineWidth = 1;
                ctx.stroke();
            }

            // Draw axes
            const angleStep = (2 * Math.PI) / skills.length;
            skills.forEach((skill, index) => {
                const angle = index * angleStep - Math.PI / 2;
                const x = centerX + Math.cos(angle) * maxRadius;
                const y = centerY + Math.sin(angle) * maxRadius;
                
                ctx.beginPath();
                ctx.moveTo(centerX, centerY);
                ctx.lineTo(x, y);
                ctx.strokeStyle = 'rgba(99, 102, 241, 0.2)';
                ctx.stroke();
            });

            // Draw skill polygon
            ctx.beginPath();
            skills.forEach((skill, index) => {
                const angle = index * angleStep - Math.PI / 2;
                const radius = (skill.value / 100) * maxRadius;
                const x = centerX + Math.cos(angle) * radius;
                const y = centerY + Math.sin(angle) * radius;
                
                if (index === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            });
            ctx.closePath();
            ctx.fillStyle = 'rgba(99, 102, 241, 0.2)';
            ctx.fill();
            ctx.strokeStyle = 'rgb(99, 102, 241)';
            ctx.lineWidth = 2;
            ctx.stroke();

            // Draw skill points
            skills.forEach((skill, index) => {
                const angle = index * angleStep - Math.PI / 2;
                const radius = (skill.value / 100) * maxRadius;
                const x = centerX + Math.cos(angle) * radius;
                const y = centerY + Math.sin(angle) * radius;
                
                ctx.beginPath();
                ctx.arc(x, y, 4, 0, 2 * Math.PI);
                ctx.fillStyle = 'rgb(99, 102, 241)';
                ctx.fill();
            });
        }

        drawRadarChart();
    }

    // Project Filtering
    function initializeProjectFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');

        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.getAttribute('data-filter');
                
                // Update active button
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Filter projects with animation
                projectCards.forEach((card, index) => {
                    const category = card.getAttribute('data-category');
                    const categories = category ? category.split(' ') : [];
                    const shouldShow = filter === 'all' || categories.includes(filter);

                    // Remove any existing animation classes
                    card.classList.remove('filtered-out');
                    
                    if (shouldShow) {
                        card.style.display = 'block';
                        gsap.fromTo(card, 
                            { opacity: 0, scale: 0.8 }, 
                            { 
                                opacity: 1, 
                                scale: 1, 
                                duration: 0.3, 
                                delay: index * 0.1, 
                                ease: 'power2.out' 
                            }
                        );
                    } else {
                        gsap.to(card, {
                            opacity: 0,
                            scale: 0.8,
                            duration: 0.3,
                            ease: 'power2.out',
                            onComplete: () => {
                                card.style.display = 'none';
                            }
                        });
                    }
                });
            });
        });
    }

    // Testimonial Slider
    function initializeTestimonialSlider() {
        const testimonialCards = document.querySelectorAll('.testimonial-card');
        const dots = document.querySelectorAll('.dot');
        const prevBtn = document.getElementById('prev-testimonial');
        const nextBtn = document.getElementById('next-testimonial');

        // Check if testimonial elements exist
        if (testimonialCards.length === 0 || !prevBtn || !nextBtn) {
            return; // Skip testimonial initialization if elements don't exist
        }

        let currentTestimonial = 0;

        function showTestimonial(index) {
            testimonialCards.forEach((card, i) => {
                card.classList.remove('active');
                if (i === index) {
                    card.classList.add('active');
                }
            });

            dots.forEach((dot, i) => {
                dot.classList.remove('active');
                if (i === index) {
                    dot.classList.add('active');
                }
            });

            currentTestimonial = index;
        }

        nextBtn.addEventListener('click', () => {
            const nextIndex = (currentTestimonial + 1) % testimonialCards.length;
            showTestimonial(nextIndex);
        });

        prevBtn.addEventListener('click', () => {
            const prevIndex = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
            showTestimonial(prevIndex);
        });

        if (dots.length > 0) {
            dots.forEach((dot, index) => {
                dot.addEventListener('click', () => {
                    showTestimonial(index);
                });
            });
        }

        // Auto-play testimonials
        setInterval(() => {
            const nextIndex = (currentTestimonial + 1) % testimonialCards.length;
            showTestimonial(nextIndex);
        }, 5000);
    }

    // Blog Features
    function initializeBlogFeatures() {
        const blogCards = document.querySelectorAll('.blog-card');
        
        // Check if blog cards exist
        if (blogCards.length === 0) {
            return; // Skip blog initialization if elements don't exist
        }
        
        blogCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                gsap.to(card, { y: -10, duration: 0.3, ease: 'power2.out' });
            });
            
            card.addEventListener('mouseleave', () => {
                gsap.to(card, { y: 0, duration: 0.3, ease: 'power2.out' });
            });
        });
    }

    // Advanced Scroll Animations
    function initializeScrollAnimations() {
        // Parallax effect for hero section
        gsap.to('.floating-shapes .shape', {
            y: -100,
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true
            }
        });

        // Skills progress bars animation
        const progressBars = document.querySelectorAll('.progress-bar');
        
        if (progressBars.length > 0) {
            progressBars.forEach(bar => {
                const width = bar.getAttribute('data-width');
                
                gsap.fromTo(bar, 
                    { width: '0%' },
                    {
                        width: width,
                        duration: 2,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: bar,
                            start: 'top 80%',
                            once: true
                        }
                    }
                );
            });
        }

        // Timeline animations
        const timelineItems = document.querySelectorAll('.timeline-item');
        timelineItems.forEach((item, index) => {
            gsap.fromTo(item,
                { 
                    opacity: 0,
                    x: index % 2 === 0 ? -100 : 100
                },
                {
                    opacity: 1,
                    x: 0,
                    duration: 1,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 80%',
                        once: true
                    }
                }
            );
        });

        // Project cards stagger animation
        gsap.fromTo('.project-card',
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.projects-grid',
                    start: 'top 80%',
                    once: true
                }
            }
        );
    }

    // Magnetic Effect for Interactive Elements
    function initializeMagneticEffects() {
        const magneticElements = document.querySelectorAll('.magnetic');
        
        magneticElements.forEach(element => {
            element.addEventListener('mousemove', (e) => {
                const rect = element.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                const deltaX = (e.clientX - centerX) * 0.15;
                const deltaY = (e.clientY - centerY) * 0.15;
                
                gsap.to(element, {
                    x: deltaX,
                    y: deltaY,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });
            
            element.addEventListener('mouseleave', () => {
                gsap.to(element, {
                    x: 0,
                    y: 0,
                    duration: 0.5,
                    ease: 'elastic.out(1, 0.3)'
                });
            });
        });
    }

    // Animated Counters
    function initializeCounters() {
        const counters = document.querySelectorAll('[data-count]');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            
            gsap.fromTo(counter,
                { textContent: 0 },
                {
                    textContent: target,
                    duration: 2,
                    ease: 'power2.out',
                    snap: { textContent: 1 },
                    scrollTrigger: {
                        trigger: counter,
                        start: 'top 80%',
                        once: true
                    },
                    onUpdate: function() {
                        counter.textContent = Math.ceil(counter.textContent);
                    }
                }
            );
        });
    }

    // Download CV Functionality
    const downloadBtn = document.getElementById('download-cv');
    downloadBtn.addEventListener('click', () => {
        // Create a temporary link element
        const link = document.createElement('a');
        link.href = 'resume.pdf';
        link.download = 'resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Show notification
        showNotification('CV downloaded successfully!', 'success');
    });

    // Project Modal
    const modal = document.getElementById('project-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');
    const modalBody = document.getElementById('modal-body');
    
    const projectDetailsButtons = document.querySelectorAll('.project-details');
    
    projectDetailsButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const projectId = btn.getAttribute('data-project');
            openProjectModal(projectId);
        });
    });

    function openProjectModal(projectId) {
        // Mock project data - replace with actual data
        const projectData = {
            ecommerce: {
                title: 'Advanced E-commerce Platform',
                description: 'A comprehensive e-commerce solution built with modern technologies...',
                features: ['User Authentication', 'Payment Processing', 'Admin Dashboard', 'Real-time Analytics'],
                technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS'],
                images: ['image1.jpg', 'image2.jpg', 'image3.jpg']
            }
            // Add more project data as needed
        };

        const project = projectData[projectId];
        if (!project) return;

        modalBody.innerHTML = `
            <div class="project-modal-content">
                <h2>${project.title}</h2>
                <p>${project.description}</p>
                <div class="project-features">
                    <h3>Key Features</h3>
                    <ul>
                        ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>
                <div class="project-tech">
                    <h3>Technologies Used</h3>
                    <div class="tech-tags">
                        ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                    </div>
                </div>
            </div>
        `;

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeProjectModal() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    modalClose.addEventListener('click', closeProjectModal);
    modalOverlay.addEventListener('click', closeProjectModal);

    // Back to Top Button
    const backToTop = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        gsap.to(window, { 
            duration: 1.5, 
            scrollTo: { y: 0, autoKill: true },
            ease: 'power3.out'
        });
    });

    // Load More Projects
    const loadMoreBtn = document.getElementById('load-more-projects');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            // Mock loading more projects
            loadMoreBtn.textContent = 'Loading...';
            
            setTimeout(() => {
                loadMoreBtn.textContent = 'Load More Projects';
                showNotification('More projects loaded!', 'info');
            }, 1500);
        });
    }

    // Enhanced Notification System
    function showNotification(message, type = 'info') {
        const existingNotification = document.querySelector('.advanced-notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.className = `advanced-notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-icon">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            </div>
            <div class="notification-content">
                <span>${message}</span>
            </div>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        `;

        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? 'linear-gradient(135deg, #10b981, #059669)' : 
                        type === 'error' ? 'linear-gradient(135deg, #ef4444, #dc2626)' : 
                        'linear-gradient(135deg, #6366f1, #5855eb)'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            z-index: 10001;
            display: flex;
            align-items: center;
            gap: 1rem;
            max-width: 400px;
            animation: slideInRight 0.5s ease;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
        `;

        document.body.appendChild(notification);

        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => notification.remove(), 300);
        });

        setTimeout(() => {
            if (notification.parentElement) {
                notification.style.animation = 'slideInRight 0.3s ease reverse';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }

    // Update current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // Performance monitoring
    window.addEventListener('load', () => {
        const loadTime = performance.now();
        console.log(`Portfolio loaded in ${Math.round(loadTime)}ms`);
    });

    // Service Worker for offline functionality (optional)
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/service-worker.js')
                .then(registration => {
                    console.log('ServiceWorker registered successfully');
                })
                .catch(error => {
                    console.log('ServiceWorker registration failed');
                });
        });
    }

    console.log('🚀 Advanced Portfolio Loaded Successfully!');
});
