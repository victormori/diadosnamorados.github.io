document.addEventListener('DOMContentLoaded', () => {

    // 1. FLOATING HEARTS GENERATOR
    const heartsContainer = document.getElementById('hearts-container');
    const heartEmojis = ['❤️', '💖', '💝', '💕', '💗', '👩‍❤️‍👨'];
    
    function createHeart() {
        if (!heartsContainer) return;
        
        const heart = document.createElement('div');
        heart.classList.add('heart-particle');
        
        // Randomize emoji
        heart.innerText = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        
        // Randomize size (between 15px and 35px)
        const size = Math.random() * 20 + 15;
        heart.style.fontSize = `${size}px`;
        
        // Randomize starting position (0% to 100% of viewport width)
        heart.style.left = `${Math.random() * 100}vw`;
        
        // Randomize animation duration (between 6s and 12s)
        const duration = Math.random() * 6 + 6;
        heart.style.animationDuration = `${duration}s`;
        
        // Randomize rotation and horizontal movement
        const drift = Math.random() * 100 - 50; // -50px to 50px
        heart.style.setProperty('--drift', `${drift}px`);
        
        // Append to container
        heartsContainer.appendChild(heart);
        
        // Remove from DOM after animation completes to avoid memory leak
        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }
    
    // Spawn initial hearts
    for (let i = 0; i < 15; i++) {
        setTimeout(createHeart, Math.random() * 5000);
    }
    
    // Keep spawning hearts
    setInterval(createHeart, 450);

    // 2. SMOOTH SCROLL TO PHOTO ALBUM
    const startJourneyBtn = document.getElementById('start-journey-btn');
    if (startJourneyBtn) {
        startJourneyBtn.addEventListener('click', () => {
            const albumSec = document.getElementById('photo-album');
            if (albumSec) {
                albumSec.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // 3. STATIC POLAROIDS & LIGHTBOX MANAGEMENT
    const polaroids = document.querySelectorAll('.polaroid');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');

    // Initialize all existing Polaroids in the DOM
    polaroids.forEach(polaroid => {
        // Random rotation between -6deg and 6deg to simulate scattered pictures on a board
        const randomRotate = (Math.random() * 12 - 6).toFixed(1);
        polaroid.style.transform = `rotate(${randomRotate}deg)`;
        
        // Get the image source inside this Polaroid
        const img = polaroid.querySelector('img');
        if (img) {
            polaroid.addEventListener('click', () => {
                openLightbox(img.src);
            });
        }
    });

    // Lightbox functions
    function openLightbox(src) {
        if (!lightbox || !lightboxImg) return;
        lightboxImg.src = src;
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        // Clear image src after animation finishes to prevent flash next time
        setTimeout(() => {
            if (lightboxImg) lightboxImg.src = '';
        }, 400);
    }

    // Lightbox events
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            // Close lightbox if clicking outside the image content wrapper
            if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
                closeLightbox();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });

    // 4. LOVE LETTER / ENVELOPE OPEN STATE
    const envelope = document.getElementById('envelope');
    
    if (envelope) {
        envelope.addEventListener('click', (e) => {
            // Prevent envelope closing when user clicks inside the letter container (like scrollbars or text)
            if (envelope.classList.contains('open') && e.target.closest('#letter')) {
                return;
            }
            
            envelope.classList.toggle('open');
        });
    }
});
