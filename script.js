// Tab Navigation Handler
document.addEventListener('DOMContentLoaded', function() {
    const navBtns = document.querySelectorAll('.nav-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const tabIndicator = document.querySelector('.tab-indicator');

    function setIndicator(btn) {
        const btnRect = btn.getBoundingClientRect();
        const navRect = btn.parentElement.getBoundingClientRect();
        
        tabIndicator.style.left = (btnRect.left - navRect.left) + 'px';
        tabIndicator.style.width = btnRect.width + 'px';
    }

    function switchTab(tabName) {
        // Hide all tabs
        tabContents.forEach(content => {
            content.classList.remove('active');
        });

        // Remove active class from all buttons
        navBtns.forEach(btn => {
            btn.classList.remove('active');
        });

        // Show selected tab
        const selectedTab = document.getElementById(tabName);
        if (selectedTab) {
            selectedTab.classList.add('active');
        }

        // Set active button
        const activeBtn = document.querySelector(`[data-tab="${tabName}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
            setIndicator(activeBtn);
        }
    }

    // Add click event listeners to buttons
    navBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            switchTab(tabName);
        });
    });

    // Initialize the indicator on the first button
    if (navBtns.length > 0) {
        setIndicator(navBtns[0]);
    }

    // Handle window resize to adjust indicator
    window.addEventListener('resize', function() {
        const activeBtn = document.querySelector('.nav-btn.active');
        if (activeBtn) {
            setIndicator(activeBtn);
        }
    });

    // Add smooth scroll to sections
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});

// Contact Form Handler
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            
            // Create a simple feedback (since this is client-side only)
            const submitBtn = this.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            
            // Add success feedback
            submitBtn.textContent = '✓ Message Sent!';
            submitBtn.style.background = 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)';
            
            // Reset form
            this.reset();
            
            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
            }, 3000);
        });
    }
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe skill categories and gallery cards
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.skill-category, .gallery-card, .contact-item, .security-section').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});

// Add parallax effect to header
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    const scrollPosition = window.scrollY;
    
    if (scrollPosition < 500) {
        header.style.backgroundPosition = `0 ${scrollPosition * 0.5}px`;
    }
});

// Skill tag click interaction
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.skill-tag').forEach(tag => {
        tag.addEventListener('click', function(e) {
            // Create a ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
                animation: ripple 0.6s ease-out;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
});

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Navbar scroll effect
let lastScrollPosition = 0;
const navTabs = document.querySelector('.nav-tabs');

window.addEventListener('scroll', function() {
    const currentScrollPosition = window.scrollY;
    
    if (navTabs) {
        if (currentScrollPosition > lastScrollPosition) {
            // Scrolling down
            navTabs.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        } else {
            // Scrolling up
            navTabs.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        }
    }
    
    lastScrollPosition = currentScrollPosition;
});
