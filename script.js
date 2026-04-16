document.addEventListener('DOMContentLoaded', function() {
    // ==================== HEADER SCROLL ====================
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ==================== MOBILE MENU ====================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // ==================== ACTIVE NAV LINK ON SCROLL ====================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // ==================== CARDS HOVER ANIMATION ====================
    const carCards = document.querySelectorAll('.car-card');
    
    carCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    // ==================== SAVE BUTTON ====================
    const saveButtons = document.querySelectorAll('.save-btn');
    
    saveButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                icon.style.color = '#e63946';
                this.style.background = '#e63946';
                this.style.color = '#fff';
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                icon.style.color = '';
                this.style.background = '';
                this.style.color = '';
            }
        });
    });

    // ==================== MODALS ====================
    const loginBtn = document.querySelector('a[href="#login"]');
    const registerBtn = document.querySelector('a[href="#register"]');
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    const loginClose = document.getElementById('loginClose');
    const registerClose = document.getElementById('registerClose');
    
    if (loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            loginModal.classList.add('active');
        });
    }
    
    if (registerBtn) {
        registerBtn.addEventListener('click', function(e) {
            e.preventDefault();
            registerModal.classList.add('active');
        });
    }
    
    if (loginClose) {
        loginClose.addEventListener('click', function() {
            loginModal.classList.remove('active');
        });
    }
    
    if (registerClose) {
        registerClose.addEventListener('click', function() {
            registerModal.classList.remove('active');
        });
    }
    
    // Close modal when clicking outside
    [loginModal, registerModal].forEach(modal => {
        if (modal) {
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    modal.classList.remove('active');
                }
            });
        }
    });

    // ==================== AUTH FORM SWITCH ====================
    const authSwitchLinks = document.querySelectorAll('.auth-switch a');
    
    authSwitchLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('href');
            
            if (target === '#register') {
                loginModal.classList.remove('active');
                registerModal.classList.add('active');
            } else if (target === '#login') {
                registerModal.classList.remove('active');
                loginModal.classList.add('active');
            }
        });
    });

    // ==================== FORGOT PASSWORD ====================
    const forgotPasswordLink = document.querySelector('.forgot-password');
    
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Password reset feature coming soon!');
        });
    }

    // ==================== CONTACT FORM ====================
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if (name && email && message) {
                alert('Thank you for contacting us! We will get back to you soon.');
                contactForm.reset();
            }
        });
    }

    // ==================== LOGIN/REGISTER FORMS ====================
    const authForms = document.querySelectorAll('.auth-form');
    
    authForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]');
            const password = this.querySelector('input[type="password"]');
            
            if (email && password) {
                alert('Login/Registration successful! Redirecting to dashboard...');
                
                // Close modal
                loginModal.classList.remove('active');
                registerModal.classList.remove('active');
                
                // Show dashboard
                showDashboard();
            }
        });
    });

    // ==================== DASHBOARD ====================
    function showDashboard() {
        const dashboard = document.getElementById('dashboard');
        const headerEl = document.getElementById('header');
        const footer = document.querySelector('.footer');
        
        if (dashboard && headerEl && footer) {
            dashboard.style.display = 'flex';
            headerEl.style.display = 'none';
            footer.style.display = 'none';
            
            // Hide all sections
            document.querySelectorAll('section').forEach(section => {
                section.style.display = 'none';
            });
        }
    }

    // ==================== SCROLL ANIMATIONS ====================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe sections
    document.querySelectorAll('.featured-cars, .services, .testimonials, .about, .contact, .calculator').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.6s ease';
        observer.observe(section);
    });

    // ==================== CARDS FADE IN ====================
    const carGrid = document.querySelector('.car-grid');
    
    if (carGrid) {
        const carCardsCollection = carGrid.querySelectorAll('.car-card');
        
        carCardsCollection.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    // ==================== SERVICES ANIMATION ====================
    const servicesGrid = document.querySelector('.services-grid');
    
    if (servicesGrid) {
        const serviceCards = servicesGrid.querySelectorAll('.service-card');
        
        serviceCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    // ==================== TESTIMONIALS ANIMATION ====================
    const testimonialsGrid = document.querySelector('.testimonials-grid');
    
    if (testimonialsGrid) {
        const testimonialCards = testimonialsGrid.querySelectorAll('.testimonial-card');
        
        testimonialCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    // ==================== SMOOTH SCROLL ====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#login' && href !== '#register' && href !== '#') {
                e.preventDefault();
                
                const target = document.querySelector(href);
                
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ==================== SEARCH BAR ====================
    const searchBtn = document.querySelector('.search-btn');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const searchInput = document.querySelector('.search-inputs input').value;
            const location = document.querySelector('.search-inputs select').value;
            
            if (searchInput || location) {
                // Scroll to cars section
                document.getElementById('cars').scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }

    // ==================== FILTERS ====================
    const filterSelects = document.querySelectorAll('.filter-group select');
    
    filterSelects.forEach(select => {
        select.addEventListener('change', function() {
            console.log('Filter changed:', this.value);
        });
    });

    // ==================== PAGINATION ====================
    const pageBtns = document.querySelectorAll('.page-btn');
    
    pageBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (!this.disabled && !this.classList.contains('page-dots')) {
                pageBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    // ==================== VIEW DETAILS ====================
    const viewDetailsBtns = document.querySelectorAll('.car-card .btn');
    
    viewDetailsBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Car details page would open here with full specifications, gallery, and import options.');
        });
    });

    // ==================== LEARN MORE LINKS ====================
    const learnMoreLinks = document.querySelectorAll('.service-link');
    
    learnMoreLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const serviceName = this.closest('.service-card').querySelector('h3').textContent;
            console.log('Learn more about:', serviceName);
        });
    });

    // ==================== CTA BUTTONS ====================
    const ctaBtns = document.querySelectorAll('.cta .btn');
    
    ctaBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#contact') {
                e.preventDefault();
                document.getElementById('contact').scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ==================== FOOTER LINKS ====================
    const footerLinks = document.querySelectorAll('.footer-links a, .footer-contact li');
    
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const text = this.textContent || this.innerText;
            console.log('Footer link clicked:', text);
        });
    });

    // ==================== KEYBOARD ESCAPE ====================
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            loginModal.classList.remove('active');
            registerModal.classList.remove('active');
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

// ==================== CALCULATOR ====================
    function calculateLoan() {
        const carPrice = parseFloat(document.getElementById('carPrice').value) || 0;
        const deposit = parseFloat(document.getElementById('deposit').value) || 0;
        const interestRate = parseFloat(document.getElementById('interestRate').value) || 0;
        const loanPeriod = parseInt(document.getElementById('loanPeriod').value) || 36;
        
        const loanAmount = carPrice - deposit;
        const monthlyRate = interestRate / 100 / 12;
        
        let monthlyPayment;
        
        if (monthlyRate === 0) {
            monthlyPayment = loanAmount / loanPeriod;
        } else {
            monthlyPayment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, loanPeriod)) / 
                             (Math.pow(1 + monthlyRate, loanPeriod) - 1);
        }
        
        const totalPayment = monthlyPayment * loanPeriod;
        const totalInterest = totalPayment - loanAmount;
        
        document.getElementById('monthlyPayment').textContent = 'UGX ' + Math.round(monthlyPayment).toLocaleString();
        document.getElementById('resultCarPrice').textContent = 'UGX ' + carPrice.toLocaleString();
        document.getElementById('resultDeposit').textContent = 'UGX ' + deposit.toLocaleString();
        document.getElementById('loanAmount').textContent = 'UGX ' + loanAmount.toLocaleString();
        document.getElementById('totalInterest').textContent = 'UGX ' + Math.round(totalInterest).toLocaleString();
        document.getElementById('totalPayment').textContent = 'UGX ' + Math.round(totalPayment).toLocaleString();
        
        const periodText = document.getElementById('loanPeriod').options[document.getElementById('loanPeriod').selectedIndex].text;
        document.querySelector('.result-card p').textContent = 'per month for ' + periodText;
    }

    // Initialize calculator on load
    window.addEventListener('DOMContentLoaded', calculateLoan);

    // Real-time calculation
    document.getElementById('carPrice').addEventListener('input', calculateLoan);
    document.getElementById('deposit').addEventListener('input', calculateLoan);
    document.getElementById('interestRate').addEventListener('input', calculateLoan);
    document.getElementById('loanPeriod').addEventListener('change', calculateLoan);
});