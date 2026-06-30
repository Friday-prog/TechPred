document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Sticky Header & Fixed CTA Toggle
    // ==========================================
    const header = document.querySelector('.header');
    const fixedCta = document.getElementById('fixedCta');
    const heroSection = document.getElementById('hero');
    
    const handleScroll = () => {
        const scrollPos = window.scrollY;
        
        // Sticky Header class
        if (scrollPos > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Floating CTA visibility (show after scrolling past Hero section)
        const heroHeight = heroSection ? heroSection.offsetHeight : 600;
        if (scrollPos > heroHeight - 100) {
            fixedCta.classList.add('show');
        } else {
            fixedCta.classList.remove('show');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check on load
    
    // ==========================================
    // 2. Mobile Menu Toggle (Burger)
    // ==========================================
    const burgerBtn = document.querySelector('.burger-btn');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (burgerBtn && navMenu) {
        burgerBtn.addEventListener('click', () => {
            burgerBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Disable background scrolling when menu is open
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
        
        // Close menu when a navigation link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                burgerBtn.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
    
    // ==========================================
    // 3. Smooth Offset Scroll for Navigation
    // ==========================================
    const allLinks = document.querySelectorAll('a[href^="#"]');
    
    allLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip modal trigger links if any
            if (href === '#' || href === '') return;
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                e.preventDefault();
                
                // Calculate header offset height dynamically
                const headerOffset = header.offsetHeight || 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ==========================================
    // 4. Accordion Logic (Syllabus Modules)
    // ==========================================
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const item = this.parentElement;
            const content = item.querySelector('.accordion-content');
            const isActive = item.classList.contains('active');
            
            // Close all other accordion items
            document.querySelectorAll('.accordion-item').forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    const otherContent = otherItem.querySelector('.accordion-content');
                    if (otherContent) otherContent.style.maxHeight = null;
                }
            });
            
            // Toggle active state of clicked item
            if (isActive) {
                item.classList.remove('active');
                content.style.maxHeight = null;
            } else {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });
    
    // Open the first module by default
    const firstAccordion = document.querySelector('.accordion-item');
    if (firstAccordion) {
        const headerBtn = firstAccordion.querySelector('.accordion-header');
        if (headerBtn) {
            headerBtn.click();
        }
    }
    
    // ==========================================
    // 5. Registration Form Handler (CRM Simulation)
    // ==========================================
    const leadForm = document.getElementById('leadForm');
    const successModal = document.getElementById('successModal');
    const modalClose = document.getElementById('modalClose');
    const modalOkBtn = document.getElementById('modalOkBtn');
    
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = leadForm.querySelector('.btn-submit');
            const originalBtnHtml = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
                <span>Отправка...</span>
                <svg class="spinner" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite;"><line x1="12" y1="2" x2="12" y2="6"></line><line x1="12" y1="18" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="6" y2="12"></line><line x1="18" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line></svg>
            `;
            
            // Gather form data for eventual CRM submission
            const formData = {
                name: document.getElementById('userName').value,
                company: document.getElementById('companyName').value,
                problem: document.getElementById('userProblem').value,
                contact: document.getElementById('userContact').value,
                timestamp: new Date().toISOString()
            };
            
            console.log('Sending lead to USPTU CRM:', formData);
            
            // Simulate API round-trip delay
            setTimeout(() => {
                // Open Success Modal
                if (successModal) {
                    successModal.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
                
                // Reset form
                leadForm.reset();
                
                // Restore button
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;
            }, 1200);
        });
    }
    
    // Modal Close handlers
    const closeModal = () => {
        if (successModal) {
            successModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    };
    
    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalOkBtn) modalOkBtn.addEventListener('click', closeModal);
    
    // Close modal when clicking outside content area
    const modalBackdrop = document.querySelector('.modal-backdrop');
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
    
    // Add CSS spinner animation to document dynamically
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(styleSheet);
    
    // ==========================================
    // 6. "Get Program" CTA action handler
    // ==========================================
    const getProgramBtn = document.getElementById('btn-get-program');
    if (getProgramBtn) {
        getProgramBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // Scroll to the registration form and autofill/focus on problem details
            const formSection = document.getElementById('apply');
            if (formSection) {
                const headerOffset = header.offsetHeight || 80;
                const elementPosition = formSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                setTimeout(() => {
                    const problemTextarea = document.getElementById('userProblem');
                    if (problemTextarea) {
                        problemTextarea.placeholder = 'Хочу получить подробную программу интенсива и условия участия...';
                        problemTextarea.focus();
                    }
                }, 800);
            }
        });
    }
    
    // ==========================================
    // 7. Scroll Animation Reveal Effect
    // ==========================================
    const revealElements = [
        ...document.querySelectorAll('.target-card'),
        ...document.querySelectorAll('.task-item-card'),
        ...document.querySelectorAll('.timeline-step'),
        ...document.querySelectorAll('.expert-card'),
        ...document.querySelectorAll('.pipeline-node'),
        ...document.querySelectorAll('.pricing-card'),
        ...document.querySelectorAll('.check-item')
    ];
    
    // Initialize reveal classes
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(25px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    });
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => revealObserver.observe(el));
});
