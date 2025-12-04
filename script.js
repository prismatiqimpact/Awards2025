// Prismatiq Impact Awards 2025 - JavaScript

// Mobile Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
}

// Badge Download Handler
const downloadBadge = document.getElementById('downloadBadge');
if (downloadBadge) {
    downloadBadge.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Replace this URL with your actual Google Drive download link
        // Format: https://drive.google.com/uc?export=download&id=YOUR_FILE_ID
        const badgeURL = 'https://drive.google.com/uc?export=download&id=YOUR_FILE_ID_HERE';
        
        // Option 1: Direct download
        window.open(badgeURL, '_blank');
        
        // Option 2: Show download modal (uncomment if you prefer)
        // showDownloadModal();
    });
}

// Download Modal (Optional)
function showDownloadModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <h2>Download Your Badge</h2>
            <p>Click the button below to download your official Prismatiq Nominee Badge:</p>
            <a href="https://drive.google.com/uc?export=download&id=YOUR_FILE_ID_HERE" 
               class="btn btn-primary" 
               download>
                Download Badge (PNG)
            </a>
            <p class="modal-helper">Or right-click and select "Save Image As..."</p>
            <button class="modal-close" onclick="this.parentElement.parentElement.remove()">Close</button>
        </div>
    `;
    document.body.appendChild(modal);
}

// Smooth Scroll for Anchor Links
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

// Intersection Observer for Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.step-card, .category-card, .timeline-item').forEach(el => {
    observer.observe(el);
});

// Active Nav Link Based on Current Page
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
        link.classList.add('active');
    } else {
        link.classList.remove('active');
    }
});

// Form Submission Handler (for contact forms if added)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Here you would typically send to a backend
        console.log('Form submitted:', data);
        
        // Show success message
        showNotification('Message sent successfully! We\'ll get back to you soon.');
        contactForm.reset();
    });
}

// Notification System
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Copy to Clipboard Function (useful for sharing links)
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Link copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

// Countdown Timer (for launch dates if needed)
function startCountdown(targetDate, elementId) {
    const countdownEl = document.getElementById(elementId);
    if (!countdownEl) return;
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;
        
        if (distance < 0) {
            countdownEl.innerHTML = 'Event Started!';
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        countdownEl.innerHTML = `
            <span class="countdown-item">${days}d</span>
            <span class="countdown-item">${hours}h</span>
            <span class="countdown-item">${minutes}m</span>
            <span class="countdown-item">${seconds}s</span>
        `;
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Example: Start countdown to awards launch
// const launchDate = new Date('2025-03-01T00:00:00').getTime();
// startCountdown(launchDate, 'countdown');

// Performance: Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img.lazy').forEach(img => {
        imageObserver.observe(img);
    });
}

// Accessibility: Keyboard navigation for custom elements
document.querySelectorAll('.category-card, .step-card').forEach(card => {
    card.setAttribute('tabindex', '0');
    card.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            card.click();
        }
    });
});

// Console welcome message
console.log('%c🌈 Welcome to Prismatiq Impact Awards 2025! ', 'background: linear-gradient(135deg, #B366FF, #00D4FF); color: white; font-size: 16px; padding: 10px; border-radius: 5px;');
console.log('%cRecognizing ideas that turn clarity into impact.', 'color: #D4AF37; font-size: 14px;');
