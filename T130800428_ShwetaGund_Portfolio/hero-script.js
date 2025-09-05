// Simple Hero Section Scripts

// Typing animation for role text
document.addEventListener('DOMContentLoaded', function() {
    const roleText = document.querySelector('.role-text');
    
    if (roleText) {
        const roles = [
            'Full Stack Developer',
            'React Native Developer', 
            'Frontend Specialist',
            'Backend Engineer',
            'Mobile App Developer'
        ];
        
        let currentRole = 0;
        let currentChar = 0;
        let isDeleting = false;
        
        function typeRole() {
            const role = roles[currentRole];
            
            if (isDeleting) {
                roleText.textContent = role.substring(0, currentChar - 1);
                currentChar--;
            } else {
                roleText.textContent = role.substring(0, currentChar + 1);
                currentChar++;
            }
            
            let typeSpeed = isDeleting ? 50 : 100;
            
            if (!isDeleting && currentChar === role.length) {
                typeSpeed = 2000; // Pause at end
                isDeleting = true;
            } else if (isDeleting && currentChar === 0) {
                isDeleting = false;
                currentRole = (currentRole + 1) % roles.length;
                typeSpeed = 500;
            }
            
            setTimeout(typeRole, typeSpeed);
        }
        
        typeRole();
    }
    
    // Smooth scroll for scroll indicator
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            document.querySelector('#about').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
    
    // Add click cursor pointer to scroll indicator
    if (scrollIndicator) {
        scrollIndicator.style.cursor = 'pointer';
    }
    
    // Counter animation for stats
    const statNumbers = document.querySelectorAll('.hero-stats .stat-number');
    
    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            // Handle decimal numbers (like SGPA)
            if (target % 1 !== 0) {
                element.textContent = current.toFixed(2);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 20);
    }
    
    // Observe stats section for animation trigger
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target;
                const targetValue = parseFloat(statNumber.textContent);
                animateCounter(statNumber, targetValue);
                observer.unobserve(statNumber);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => {
        observer.observe(stat);
    });
});
