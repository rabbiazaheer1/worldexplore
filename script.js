
// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu functionality
const menuToggle = document.getElementById('menuToggle');
const sideDrawer = document.getElementById('sideDrawer');
const closeDrawer = document.getElementById('closeDrawer');
const overlay = document.getElementById('overlay');

if (menuToggle && sideDrawer && closeDrawer && overlay) {
    menuToggle.addEventListener('click', () => {
        sideDrawer.classList.add('open');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    function closeMenu() {
        sideDrawer.classList.remove('open');
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    closeDrawer.addEventListener('click', closeMenu);
    overlay.addEventListener('click', closeMenu);
}

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.site-header');
    if (header) {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
});

// Animation on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.fade-in, .fade-in-up, .fade-in-left, .fade-in-right');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = 1;
            element.style.transform = 'translate(0, 0)';
        }
    });
}

// Set initial state for animated elements
document.querySelectorAll('.fade-in').forEach(el => {
    el.style.opacity = 0;
});

document.querySelectorAll('.fade-in-up').forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(30px)';
});

document.querySelectorAll('.fade-in-left').forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateX(-30px)';
});

document.querySelectorAll('.fade-in-right').forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateX(30px)';
});

// Run on load and scroll
window.addEventListener('load', animateOnScroll);
window.addEventListener('scroll', animateOnScroll);

// Set active navigation link
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
const navLinks = document.querySelectorAll('.nav a, .mobile-nav a');

navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage) {
        link.classList.add('active');
    }
});

// Form validation
const forms = document.querySelectorAll('form');
forms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const inputs = form.querySelectorAll('input, textarea, select');
        let isValid = true;
        
        inputs.forEach(input => {
            if (input.hasAttribute('required') && !input.value.trim()) {
                isValid = false;
                input.style.borderColor = 'red';
            } else {
                input.style.borderColor = '#ddd';
            }
        });
        
        if (isValid) {
            alert('Form submitted successfully! We will contact you soon.');
            form.reset();
        } else {
            alert('Please fill in all required fields.');
        }
    });
});
