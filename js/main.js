// ==================== Theme Toggle ==================== //
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;
const body = document.body;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light-mode';
if (currentTheme === 'dark-mode') {
    body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
} else {
    themeToggle.textContent = '🌙';
}

// Theme toggle event listener
themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    const isDarkMode = body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark-mode' : 'light-mode');
    themeToggle.textContent = isDarkMode ? '☀️' : '🌙';
});

// ==================== Mobile Menu Toggle ==================== //
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ==================== Smooth Scroll ==================== //
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== Active Navigation Link ==================== //
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ==================== Project Filtering ==================== //
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        projectCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            
            if (filterValue === 'all' || filterValue === cardCategory) {
                card.style.display = 'block';
                // Trigger animation
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// ==================== Form Validation & Submission ==================== //
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    // Validation
    const errors = [];

    if (!name) {
        errors.push('Name is required');
    }

    if (!email || !isValidEmail(email)) {
        errors.push('Valid email is required');
    }

    if (!subject) {
        errors.push('Subject is required');
    }

    if (!message || message.length < 10) {
        errors.push('Message must be at least 10 characters');
    }

    if (errors.length > 0) {
        alert('Please fix the following errors:\n' + errors.join('\n'));
        return;
    }

    // Show success message
    showFormSuccess();

    // Reset form
    contactForm.reset();
});

// Email validation helper
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Show success message
function showFormSuccess() {
    const originalText = 'Send Message';
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.textContent;

    submitBtn.textContent = '✓ Message Sent!';
    submitBtn.style.backgroundColor = 'var(--accent-dark)';

    setTimeout(() => {
        submitBtn.textContent = originalBtnText;
        submitBtn.style.backgroundColor = '';
    }, 3000);
}

// ==================== Scroll Animations ==================== //
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe project cards for animation
projectCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ==================== Scroll Progress Indicator ==================== //
window.addEventListener('scroll', () => {
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / scrollHeight) * 100;
    
    // Optional: Add a visual scroll progress bar
    // You can uncomment and add CSS for this feature
    // const progressBar = document.querySelector('.scroll-progress');
    // if (progressBar) {
    //     progressBar.style.width = scrolled + '%';
    // }
});

// ==================== Proficiency Bar Animation ==================== //
const proficiencyBars = document.querySelectorAll('.proficiency-fill');
let proficiencyAnimated = false;

const proficiencyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !proficiencyAnimated) {
            proficiencyAnimated = true;
            animateProficiencyBars();
            proficiencyObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

if (proficiencyBars.length > 0) {
    // Store original widths and set to 0
    proficiencyBars.forEach(bar => {
        bar.dataset.targetWidth = bar.style.width;
        bar.style.width = '0';
    });
    proficiencyObserver.observe(proficiencyBars[0]);
}

// Animate proficiency bars
function animateProficiencyBars() {
    proficiencyBars.forEach((bar, index) => {
        setTimeout(() => {
            bar.style.width = bar.dataset.targetWidth;
        }, index * 100);
    });
}

// ==================== Intersection Observer for Stats ==================== //
const statItems = document.querySelectorAll('.stat-item h3');
let statsAnimated = false;

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
            statsAnimated = true;
            animateStats();
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

statItems.forEach(stat => {
    statsObserver.observe(stat);
});

// Animate stats numbers
function animateStats() {
    const stats = [
        { element: document.querySelectorAll('.stat-item h3')[0], target: 4, suffix: '+' },
        { element: document.querySelectorAll('.stat-item h3')[1], target: 1, suffix: '+' },
        { element: document.querySelectorAll('.stat-item h3')[2], target: 0, suffix: '+' },
        { element: document.querySelectorAll('.stat-item h3')[3], target: 80, suffix: '%' }
    ];

    stats.forEach(stat => {
        let current = 0;
        const increment = stat.target / 30;
        const timer = setInterval(() => {
            current += increment;
            if (current >= stat.target) {
                current = stat.target;
                clearInterval(timer);
            }
            stat.element.textContent = Math.floor(current) + stat.suffix;
        }, 50);
    });
}

// ==================== Navbar Scroll Effect ==================== //
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 50) {
        navbar.style.boxShadow = 'var(--shadow-md)';
    } else {
        navbar.style.boxShadow = 'var(--shadow-sm)';
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ==================== Keyboard Navigation ==================== //
document.addEventListener('keydown', (e) => {
    // Close mobile menu with Escape key
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ==================== Performance: Lazy Load Animation ==================== //
if ('IntersectionObserver' in window) {
    const animatedElements = document.querySelectorAll('.skill-category, .project-card');
    
    const elementObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                elementObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(element => {
        elementObserver.observe(element);
    });
}

// ==================== Initialize ==================== //
console.log('Portfolio website loaded successfully!');
