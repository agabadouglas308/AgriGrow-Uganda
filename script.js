// Navigation & Page Management
document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    
    // Mobile Menu Toggle
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            
            // Animate hamburger
            const spans = mobileToggle.querySelectorAll('span');
            spans[0].style.transform = navMenu.classList.contains('active') 
                ? 'rotate(45deg) translateY(7px)' 
                : 'rotate(0) translateY(0)';
            spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
            spans[2].style.transform = navMenu.classList.contains('active') 
                ? 'rotate(-45deg) translateY(-7px)' 
                : 'rotate(0) translateY(0)';
        });
    }
    
    // Smooth Scroll and Page Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip client portal
            if (href === '#' || this.classList.contains('client-portal')) {
                return;
            }
            
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Hide all pages
            pages.forEach(p => p.classList.remove('active'));
            
            // Show target page
            const targetId = href.substring(1);
            const targetPage = document.getElementById(targetId);
            if (targetPage) {
                targetPage.classList.add('active');
                
                // Scroll to top smoothly
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
            
            // Close mobile menu
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const spans = mobileToggle.querySelectorAll('span');
                spans[0].style.transform = 'rotate(0) translateY(0)';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'rotate(0) translateY(0)';
            }
        });
    });
    
    // Navbar Background on Scroll
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });
    
    // Hero CTA Button
    const heroCTA = document.querySelector('.hero-cta');
    if (heroCTA) {
        heroCTA.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Navigate to services page
            const servicesLink = document.querySelector('a[href="#services"]');
            if (servicesLink) {
                servicesLink.click();
            }
        });
    }
    
    // "Learn Our Story" Button
    const learnStoryBtn = document.querySelector('.teaser-content .btn-secondary');
    if (learnStoryBtn) {
        learnStoryBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            const aboutLink = document.querySelector('a[href="#about"]');
            if (aboutLink) {
                aboutLink.click();
            }
        });
    }
    
    // "View All Articles" Link
    const viewAllLink = document.querySelector('.view-all');
    if (viewAllLink) {
        viewAllLink.addEventListener('click', (e) => {
            e.preventDefault();
            
            const resourcesLink = document.querySelector('a[href="#resources"]');
            if (resourcesLink) {
                resourcesLink.click();
            }
        });
    }
    
    // Newsletter Form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const email = newsletterForm.querySelector('input[type="email"]').value;
            
            // Show success message (in production, this would send to backend)
            alert(`Thank you for subscribing! We'll send updates to ${email}`);
            newsletterForm.reset();
        });
    }
    
    // Resource Tabs
    const resourceTabs = document.querySelectorAll('.resource-tab');
    const resourcePanels = document.querySelectorAll('.resource-panel');
    
    resourceTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetPanel = tab.getAttribute('data-tab');
            
            // Remove active class from all tabs and panels
            resourceTabs.forEach(t => t.classList.remove('active'));
            resourcePanels.forEach(p => p.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding panel
            tab.classList.add('active');
            const panel = document.querySelector(`[data-panel="${targetPanel}"]`);
            if (panel) {
                panel.classList.add('active');
            }
        });
    });
    
    // Contact Form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });
            
            // Show success message (in production, this would send to backend)
            alert(`Thank you, ${data.name}! We've received your message and will respond within 24 hours.`);
            contactForm.reset();
        });
    }
    
    // Schedule Visit Button
    const scheduleVisitBtns = document.querySelectorAll('.visit-cta .btn-secondary');
    scheduleVisitBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            alert('Our scheduling system will open here. You can book a convenient time for a farm visit!');
        });
    });
    
    // Request Consultation Button
    const consultationBtn = document.querySelector('.custom-solutions .btn-primary');
    if (consultationBtn) {
        consultationBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            const contactLink = document.querySelector('a[href="#contact"]');
            if (contactLink) {
                contactLink.click();
                
                // After navigation, scroll to form and focus
                setTimeout(() => {
                    const nameInput = document.getElementById('name');
                    if (nameInput) {
                        nameInput.focus();
                    }
                }, 500);
            }
        });
    }
    
    // Service "Learn More" Links
    const serviceLinks = document.querySelectorAll('.service-link');
    serviceLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const contactLink = document.querySelector('a[href="#contact"]');
            if (contactLink) {
                contactLink.click();
            }
        });
    });
    
    // Animate elements on scroll
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.value-card, .service-card, .news-card, .team-card, .resource-card');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Initialize animation styles
    document.querySelectorAll('.value-card, .service-card, .news-card, .team-card, .resource-card').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Run on scroll
    window.addEventListener('scroll', animateOnScroll);
    // Run on load
    animateOnScroll();
    
    // Video Card Click Handlers
    const videoCards = document.querySelectorAll('.video-card');
    videoCards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('.video-title').textContent;
            alert(`Video player would open here for: ${title}`);
        });
    });
    
    // Resource Download Links
    const downloadLinks = document.querySelectorAll('.resource-download, .tool-download');
    downloadLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const fileName = link.textContent.trim();
            alert(`Downloading ${fileName}...\nIn production, this would download the actual file.`);
        });
    });
    
    // Search Functionality
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            const query = searchInput.value.trim();
            if (query) {
                alert(`Searching for: "${query}"\nIn production, this would filter the resources.`);
            }
        });
        
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                searchBtn.click();
            }
        });
    }
    
    // FAQ Accordion Effect (optional enhancement)
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        // Initially hide all answers except first
        if (item !== faqItems[0]) {
            answer.style.display = 'none';
            answer.style.maxHeight = '0';
        }
        
        question.style.cursor = 'pointer';
        question.addEventListener('click', () => {
            const isOpen = answer.style.display !== 'none';
            
            if (isOpen) {
                answer.style.display = 'none';
            } else {
                answer.style.display = 'block';
            }
        });
    });
    
    // Add smooth transitions to all buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
    
    // Parallax effect for hero (subtle)
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const heroImage = document.querySelector('.hero-image');
                if (heroImage) {
                    const scrolled = window.pageYOffset;
                    heroImage.style.transform = `translateY(${scrolled * 0.5}px)`;
                }
                ticking = false;
            });
            ticking = true;
        }
    });
    
    // Add loading animation
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
    });
    
    console.log('AgriGrow Solutions website loaded successfully!');
});
