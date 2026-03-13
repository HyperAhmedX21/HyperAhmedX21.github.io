// ========================================
// THEME TOGGLE FUNCTIONALITY
// ========================================

const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Initialize theme from localStorage
const savedTheme = localStorage.getItem('theme') || 'dark';
if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    updateThemeIcon();
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLightMode = document.body.classList.contains('light-mode');
    localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
    updateThemeIcon();
});

function updateThemeIcon() {
    const isLightMode = document.body.classList.contains('light-mode');
    themeToggle.querySelector('.toggle-icon').textContent = isLightMode ? '☀️' : '🌙';
}

// ========================================
// MOBILE MENU TOGGLE
// ========================================

const menuToggle = document.getElementById('menuToggle');
const navList = document.querySelector('.nav-list');

menuToggle.addEventListener('click', () => {
    navList.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navList.classList.remove('active');
    });
});

// ========================================
// PAGE NAVIGATION
// ========================================

function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    const page = document.getElementById(pageId);
    if (page) {
        page.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('active');
        }
    });
}

function scrollToPage(pageId) {
    showPage(pageId);
}

// Handle navigation link clicks
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const pageId = link.getAttribute('data-page');
        showPage(pageId);
    });
});

// Show home page on load
window.addEventListener('load', () => {
    showPage('home');
});

// ========================================
// RANDOM QUOTE GENERATOR
// ========================================

const quotes = [
    { text: "With great power comes great responsibility.", author: "Uncle Ben" },
    { text: "I'm whatever you want me to be.", author: "Spider-Man" },
    { text: "The only true way to die is to stop fighting.", author: "Stan Lee" },
    { text: "Believe in yourself, and others will too.", author: "Nerd Wisdom" },
    { text: "Code is poetry written in logic.", author: "Ahmed" },
    { text: "One does not simply ignore a good comic.", author: "Nerd Life" },
    { text: "Gaming is not just a hobby, it's a lifestyle.", author: "Gamer Philosophy" },
    { text: "A dog is the only creature that loves you more than it loves itself.", author: "Josh Billings" },
    { text: "The best debugging tool is still careful thought, plus print statements.", author: "Brian W. Kernighan" },
    { text: "Your time is limited, don't waste it living someone else's life.", author: "Steve Jobs" },
];

function displayRandomQuote() {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    const quoteElement = document.getElementById('randomQuote');
    
    quoteElement.style.opacity = '0';
    setTimeout(() => {
        quoteElement.textContent = `"${randomQuote.text}" - ${randomQuote.author}`;
        quoteElement.style.opacity = '1';
    }, 300);
}

// Animate quote text on page load
document.addEventListener('DOMContentLoaded', () => {
    const quoteElement = document.getElementById('randomQuote');
    if (quoteElement) {
        quoteElement.style.transition = 'opacity 0.3s ease-in-out';
    }
});

// ========================================
// GALLERY LIGHTBOX
// ========================================

const galleryImages = [
    { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="600" height="500"%3E%3Crect fill="%233498db" width="600" height="500"/%3E%3Ctext x="50%25" y="50%25" font-size="80" fill="white" text-anchor="middle" dy=".3em"%3EAhmed%3C/text%3E%3C/svg%3E', caption: 'Coding Session 💻' },
    { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="600" height="500"%3E%3Crect fill="%23e74c3c" width="600" height="500"/%3E%3Ctext x="50%25" y="50%25" font-size="80" fill="white" text-anchor="middle" dy=".3em"%3ESpider-Man%3C/text%3E%3C/svg%3E', caption: 'Comic Collection 📚' },
    { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="600" height="500"%3E%3Crect fill="%239b59b6" width="600" height="500"/%3E%3Ctext x="50%25" y="50%25" font-size="80" fill="white" text-anchor="middle" dy=".3em"%3EGaming%3C/text%3E%3C/svg%3E', caption: 'Gaming Setup 🎮' },
    { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="600" height="500"%3E%3Crect fill="%232ecc71" width="600" height="500"/%3E%3Ctext x="50%25" y="50%25" font-size="80" fill="white" text-anchor="middle" dy=".3em"%3EFriends%3C/text%3E%3C/svg%3E', caption: 'With Friends 👥' },
    { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="600" height="500"%3E%3Crect fill="%23f39c12" width="600" height="500"/%3E%3Ctext x="50%25" y="50%25" font-size="80" fill="white" text-anchor="middle" dy=".3em"%3EComic Con%3C/text%3E%3C/svg%3E', caption: 'Comic Con 🎉' },
    { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="600" height="500"%3E%3Crect fill="%231abc9c" width="600" height="500"/%3E%3Ctext x="50%25" y="50%25" font-size="80" fill="white" text-anchor="middle" dy=".3em"%3EAdventure%3C/text%3E%3C/svg%3E', caption: 'Adventures 🚀' },
];

let currentImageIndex = 0;

function openLightbox(index) {
    currentImageIndex = index;
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');

    lightboxImage.src = galleryImages[index].src;
    lightboxCaption.textContent = galleryImages[index].caption;
    lightbox.classList.add('active');

    document.body.style.overflow = 'hidden';
}

function closeLightbox(event) {
    if (event && event.target !== event.currentTarget) return;

    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function nextImage(event) {
    event.stopPropagation();
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    
    lightboxImage.style.opacity = '0';
    setTimeout(() => {
        lightboxImage.src = galleryImages[currentImageIndex].src;
        lightboxCaption.textContent = galleryImages[currentImageIndex].caption;
        lightboxImage.style.opacity = '1';
    }, 200);
}

function prevImage(event) {
    event.stopPropagation();
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    
    lightboxImage.style.opacity = '0';
    setTimeout(() => {
        lightboxImage.src = galleryImages[currentImageIndex].src;
        lightboxCaption.textContent = galleryImages[currentImageIndex].caption;
        lightboxImage.style.opacity = '1';
    }, 200);
}

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox.classList.contains('active')) return;

    if (e.key === 'ArrowRight') nextImage({ stopPropagation: () => {} });
    if (e.key === 'ArrowLeft') prevImage({ stopPropagation: () => {} });
    if (e.key === 'Escape') closeLightbox();
});

// ========================================
// VICKY SLIDER
// ========================================

const vickyImages = [
    { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="500" height="400"%3E%3Crect fill="%23f4e4c1" width="500" height="400"/%3E%3Ctext x="50%25" y="50%25" font-size="100" text-anchor="middle" dy=".3em"%3E🐕%3C/text%3E%3C/svg%3E', caption: 'Vicky being adorable 🐕' },
    { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="500" height="400"%3E%3Crect fill="%23f4cc9d" width="500" height="400"/%3E%3Ctext x="50%25" y="25%25" font-size="80" text-anchor="middle" dy=".3em"%3E🐕%3C/text%3E%3Ctext x="50%25" y="70%25" font-size="50" text-anchor="middle" dy=".3em"%3E😴%3C/text%3E%3C/svg%3E', caption: 'Vicky\'s nap time 😴' },
    { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="500" height="400"%3E%3Crect fill="%23f5d5a8" width="500" height="400"/%3E%3Ctext x="50%25" y="25%25" font-size="80" text-anchor="middle" dy=".3em"%3E🐕%3C/text%3E%3Ctext x="50%25" y="70%25" font-size="50" text-anchor="middle" dy=".3em"%3E🏃%3C/text%3E%3C/svg%3E', caption: 'Running in the park 🏃' },
    { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="500" height="400"%3E%3Crect fill="%23f6dbb4" width="500" height="400"/%3E%3Ctext x="50%25" y="25%25" font-size="80" text-anchor="middle" dy=".3em"%3E🐕%3C/text%3E%3Ctext x="50%25" y="70%25" font-size="50" text-anchor="middle" dy=".3em"%3E🦴%3C/text%3E%3C/svg%3E', caption: 'Chewing her favorite bone 🦴' },
    { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="500" height="400"%3E%3Crect fill="%23f4e4c1" width="500" height="400"/%3E%3Ctext x="50%25" y="25%25" font-size="80" text-anchor="middle" dy=".3em"%3E🐕%3C/text%3E%3Ctext x="50%25" y="70%25" font-size="50" text-anchor="middle" dy=".3em"%3E🤎%3C/text%3E%3C/svg%3E', caption: 'Showing her love 🤎' },
];

let currentVickyIndex = 0;

function initVickySlider() {
    const dotsContainer = document.getElementById('vickyDots');
    vickyImages.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = `slider-dot ${index === 0 ? 'active' : ''}`;
        dot.onclick = () => goToVickyImage(index);
        dotsContainer.appendChild(dot);
    });
    updateVickyImage();
}

function updateVickyImage() {
    const vickyImage = document.getElementById('vickyImage');
    const vickyCaption = document.getElementById('vickyCaption');
    const dots = document.querySelectorAll('.slider-dot');

    vickyImage.src = vickyImages[currentVickyIndex].src;
    vickyCaption.textContent = vickyImages[currentVickyIndex].caption;

    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentVickyIndex);
    });
}

function nextVickyImage() {
    currentVickyIndex = (currentVickyIndex + 1) % vickyImages.length;
    updateVickyImage();
}

function prevVickyImage() {
    currentVickyIndex = (currentVickyIndex - 1 + vickyImages.length) % vickyImages.length;
    updateVickyImage();
}

function goToVickyImage(index) {
    currentVickyIndex = index;
    updateVickyImage();
}

// Initialize Vicky slider when Vicky page is shown
window.addEventListener('load', initVickySlider);

// ========================================
// CONTACT FORM HANDLING
// ========================================

function handleFormSubmit(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const formMessage = document.getElementById('formMessage');

    // Basic validation
    if (!name || !email || !message) {
        formMessage.textContent = 'Please fill in all fields.';
        formMessage.className = 'form-message error';
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        formMessage.textContent = 'Please enter a valid email address.';
        formMessage.className = 'form-message error';
        return;
    }

    // Success message (client-side only)
    formMessage.textContent = `Thanks for reaching out, ${name}! I'll get back to you soon.`;
    formMessage.className = 'form-message success';

    // Reset form
    event.target.reset();

    // Clear message after 5 seconds
    setTimeout(() => {
        formMessage.className = 'form-message';
        formMessage.textContent = '';
    }, 5000);
}

// ========================================
// SMOOTH SCROLL BEHAVIOR
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ========================================
// FOOTER YEAR UPDATE
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    const footerYear = document.getElementById('footerYear');
    const currentYear = new Date().getFullYear();
    footerYear.textContent = `© ${currentYear} Ahmed. All rights reserved.`;
});

// ========================================
// SCROLL ANIMATIONS
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInLeft 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe hobby cards and other elements
window.addEventListener('load', () => {
    document.querySelectorAll('.hobby-card, .story, .stat-card').forEach(element => {
        observer.observe(element);
    });
});

// ========================================
// EASTER EGG
// ========================================

let clickCount = 0;
const title = document.title;

document.addEventListener('click', (e) => {
    if (e.target.tagName === 'H1' || e.target.closest('h1')) {
        clickCount++;
        if (clickCount === 5) {
            document.title = '🕷️ With great power comes great responsibility! 🕷️';
            alert('🕷️ You found the Spider-Man Easter Egg! 🕷️\n\nWith great power comes great responsibility!');
            clickCount = 0;
            setTimeout(() => {
                document.title = title;
            }, 3000);
        }
    }
});

// ========================================
// LOADING STATE ANIMATIONS
// ========================================

window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    console.log('🕷️ Ahmed\'s Website Loaded Successfully! 🕷️');
    console.log('Welcome to my digital playground!');
});

// Prevent some default behaviors for better UX
document.addEventListener('contextmenu', (e) => {
    if (e.target.closest('.gallery-item') || e.target.closest('.lightbox')) {
        e.preventDefault();
    }
});