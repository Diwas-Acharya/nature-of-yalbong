// Navigation Scroll Effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth Scroll Function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

function scrollToContact() {
    scrollToSection('contact');
}

// Add smooth scroll to all navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        if (targetId) {
            scrollToSection(targetId);
        }
    });
});

// Intersection Observer for Fade-in Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('section, .room-card, .activity-card, .feature-item, .gallery-item').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        checkin: document.getElementById('checkin').value,
        checkout: document.getElementById('checkout').value,
        message: document.getElementById('message').value
    };
    
    // Create mailto link
    const subject = encodeURIComponent(`Booking Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
        `Name: ${formData.name}\n` +
        `Email: ${formData.email}\n` +
        `Phone: ${formData.phone}\n` +
        `Check-in: ${formData.checkin}\n` +
        `Check-out: ${formData.checkout}\n\n` +
        `Message:\n${formData.message}`
    );
    
    const mailtoLink = `mailto:sharmajosephslg.com?subject=${subject}&body=${body}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Show success message
    showNotification('Thank you! Your email client should open shortly.', 'success');
    
    // Reset form
    contactForm.reset();
});

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#f4a261' : '#d97744'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Set minimum date for check-in and check-out
const today = new Date().toISOString().split('T')[0];
const checkinInput = document.getElementById('checkin');
const checkoutInput = document.getElementById('checkout');

if (checkinInput) {
    checkinInput.setAttribute('min', today);
    checkinInput.addEventListener('change', function() {
        if (this.value) {
            const checkinDate = new Date(this.value);
            checkinDate.setDate(checkinDate.getDate() + 1);
            checkoutInput.setAttribute('min', checkinDate.toISOString().split('T')[0]);
        }
    });
}

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Activity Cards Hover Effect Enhancement
document.querySelectorAll('.activity-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Room Cards Animation
document.querySelectorAll('.room-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        const image = this.querySelector('.room-image');
        if (image) {
            image.style.transform = 'scale(1.1)';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        const image = this.querySelector('.room-image');
        if (image) {
            image.style.transform = 'scale(1)';
        }
    });
});

// Add transition to room images
document.querySelectorAll('.room-image').forEach(img => {
    img.style.transition = 'transform 0.5s ease';
});

// Gallery Image Loading (when images are added)
function loadGalleryImages() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach((item, index) => {
        // When images are added to assets folder, update this
        // const img = document.createElement('img');
        // img.src = `assets/gallery-${index + 1}.jpg`;
        // img.alt = `Gallery image ${index + 1}`;
        // img.style.width = '100%';
        // img.style.height = '100%';
        // img.style.objectFit = 'cover';
        // item.querySelector('.gallery-placeholder').replaceWith(img);
    });
}

// Lightbox Functionality
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let currentImageIndex = 0;
let images = [];

// Collect all images for lightbox
function collectImages() {
    images = [];
    
    // Gallery images
    document.querySelectorAll('.gallery-item img').forEach(img => {
        images.push({
            src: img.src,
            alt: img.alt || 'Gallery Image'
        });
    });
    
    // Room images
    document.querySelectorAll('.room-image img').forEach(img => {
        images.push({
            src: img.src,
            alt: img.alt || 'Room Image'
        });
    });
    
    // Dining images
    document.querySelectorAll('.dining-img').forEach(img => {
        images.push({
            src: img.src,
            alt: img.alt || 'Dining Image'
        });
    });
}

// Open lightbox
function openLightbox(index) {
    if (images.length === 0) return;
    
    currentImageIndex = index;
    updateLightboxImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

// Close lightbox
function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
}

// Update lightbox image
function updateLightboxImage() {
    if (images[currentImageIndex]) {
        lightboxImage.src = images[currentImageIndex].src;
        lightboxCaption.textContent = images[currentImageIndex].alt;
    }
}

// Navigate to previous image
function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
    updateLightboxImage();
}

// Navigate to next image
function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % images.length;
    updateLightboxImage();
}

// Event listeners for lightbox
if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}

if (lightboxPrev) {
    lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        prevImage();
    });
}

if (lightboxNext) {
    lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        nextImage();
    });
}

// Close lightbox when clicking outside image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') {
        closeLightbox();
    } else if (e.key === 'ArrowLeft') {
        prevImage();
    } else if (e.key === 'ArrowRight') {
        nextImage();
    }
});

// Add click handlers to all images
function setupImageClickHandlers() {
    // Gallery images
    document.querySelectorAll('.gallery-item img').forEach((img, index) => {
        img.addEventListener('click', () => {
            const galleryImages = Array.from(document.querySelectorAll('.gallery-item img'));
            const startIndex = galleryImages.indexOf(img);
            openLightbox(startIndex);
        });
    });
    
    // Room images
    document.querySelectorAll('.room-image img').forEach((img) => {
        img.addEventListener('click', () => {
            const allImages = Array.from(document.querySelectorAll('.gallery-item img'));
            const roomImages = Array.from(document.querySelectorAll('.room-image img'));
            const startIndex = allImages.length + roomImages.indexOf(img);
            openLightbox(startIndex);
        });
    });
    
    // Dining images
    document.querySelectorAll('.dining-img').forEach((img) => {
        img.addEventListener('click', () => {
            const allImages = Array.from(document.querySelectorAll('.gallery-item img'));
            const roomImages = Array.from(document.querySelectorAll('.room-image img'));
            const diningImages = Array.from(document.querySelectorAll('.dining-img'));
            const startIndex = allImages.length + roomImages.length + diningImages.indexOf(img);
            openLightbox(startIndex);
        });
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('Nature of Yelbong Homestay website loaded');
    
    // Collect images and setup click handlers
    collectImages();
    setupImageClickHandlers();
    
    // Add any initialization code here
    loadGalleryImages();
});

// Lazy Loading for Images (when implemented)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}


