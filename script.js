// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const socialCards = document.querySelectorAll('.social-card');
const modal = document.getElementById('socialModal');
const closeModal = document.querySelector('.close');
const confirmBtn = document.getElementById('confirmSocial');
const cancelBtn = document.getElementById('cancelSocial');
const modalTitle = document.getElementById('modalTitle');
const modalMessage = document.getElementById('modalMessage');

// Social Media URLs (you can replace these with your actual social media links)
const socialUrls = {
    instagram: 'https://instagram.com/pedropablotarazona',
    facebook: 'https://facebook.com/pedropablotarazona',
    linkedin: 'https://linkedin.com/in/pedropablotarazona',
    whatsapp: 'https://wa.me/1234567890' // Replace with your actual WhatsApp number
};

// Fun messages for social media interactions
const socialMessages = {
    instagram: {
        title: '¡Instagram te espera! 📸',
        message: '¡Perfecto! Te voy a llevar a mi Instagram donde comparto el detrás de escena de mis torneos y la vida del poker room. ¡Prepárate para contenido exclusivo!'
    },
    facebook: {
        title: '¡Facebook te llama! 👥',
        message: '¡Excelente elección! En Facebook tengo una comunidad increíble de jugadores profesionales. ¡Vamos a conectar y expandir tu red de contactos!'
    },
    linkedin: {
        title: '¡LinkedIn profesional! 💼',
        message: '¡Genial! LinkedIn es perfecto para networking profesional. Te voy a conectar con mi perfil donde comparto insights del mundo empresarial y del poker.'
    },
    whatsapp: {
        title: '¡WhatsApp directo! 💬',
        message: '¡Perfecto! Te voy a abrir WhatsApp para que podamos chatear directamente. ¡Es la forma más rápida de resolver cualquier duda!'
    }
};

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeScrollAnimations();
    initializeSocialInteractions();
    initializeFloatingCards();
    initializeModal();
    initializeSmoothScrolling();
});

// Navigation functionality
function initializeNavigation() {
    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// Scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.service-card, .social-card, .about-description');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Social media interactions
function initializeSocialInteractions() {
    socialCards.forEach(card => {
        card.addEventListener('click', function() {
            const socialType = this.dataset.social;
            showSocialModal(socialType);
        });

        // Add hover effects
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Show social media modal with fun messages
function showSocialModal(socialType) {
    const messages = socialMessages[socialType];
    modalTitle.textContent = messages.title;
    modalMessage.textContent = messages.message;
    
    // Store the social type for confirmation
    modal.dataset.socialType = socialType;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Add entrance animation
    setTimeout(() => {
        modal.querySelector('.modal-content').style.transform = 'scale(1)';
    }, 10);
}

// Initialize modal functionality
function initializeModal() {
    // Close modal events
    closeModal.addEventListener('click', closeModalFunction);
    cancelBtn.addEventListener('click', closeModalFunction);
    
    // Confirm social media action
    confirmBtn.addEventListener('click', function() {
        const socialType = modal.dataset.socialType;
        const url = socialUrls[socialType];
        
        if (url) {
            // Add a fun loading effect
            confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ¡Redirigiendo...';
            confirmBtn.disabled = true;
            
            setTimeout(() => {
                window.open(url, '_blank');
                closeModalFunction();
            }, 1500);
        }
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModalFunction();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModalFunction();
        }
    });
}

function closeModalFunction() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Reset button state
    confirmBtn.innerHTML = '¡Perfecto, vamos!';
    confirmBtn.disabled = false;
}

// Floating cards animation
function initializeFloatingCards() {
    const floatingCards = document.querySelectorAll('.floating-card');
    
    floatingCards.forEach((card, index) => {
        // Add random movement
        setInterval(() => {
            const randomX = Math.random() * 20 - 10;
            const randomY = Math.random() * 20 - 10;
            card.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${Math.random() * 10 - 5}deg)`;
        }, 3000 + index * 500);
    });
}

// Smooth scrolling for navigation links
function initializeSmoothScrolling() {
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Add dynamic effects to service cards
document.addEventListener('DOMContentLoaded', function() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Add a subtle glow effect
            this.style.boxShadow = '0 20px 40px rgba(220, 38, 38, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        });
    });
});

// Add typing effect to hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
window.addEventListener('load', function() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 80);
    }
});

// Add parallax effect to floating cards
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const floatingCards = document.querySelectorAll('.floating-card');
    
    floatingCards.forEach((card, index) => {
        const speed = 0.5 + (index * 0.1);
        card.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Add random card shuffling animation
function shuffleCards() {
    const cards = document.querySelectorAll('.floating-card');
    cards.forEach(card => {
        const randomDelay = Math.random() * 2;
        setTimeout(() => {
            card.style.animation = 'none';
            card.offsetHeight; // Trigger reflow
            card.style.animation = `float 8s ease-in-out infinite`;
        }, randomDelay * 1000);
    });
}

// Shuffle cards every 10 seconds
setInterval(shuffleCards, 10000);

// Add interactive hover effects to profile image
document.addEventListener('DOMContentLoaded', function() {
    const profileImg = document.querySelector('.profile-img');
    
    if (profileImg) {
        profileImg.addEventListener('mouseenter', function() {
            this.style.filter = 'brightness(1.1) saturate(1.2)';
        });
        
        profileImg.addEventListener('mouseleave', function() {
            this.style.filter = 'brightness(1) saturate(1)';
        });
    }
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add scroll progress indicator
function addScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, var(--primary-blue), var(--secondary-gold));
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', function() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Initialize scroll progress
addScrollProgress();

// Add fun confetti effect on social card clicks
function createConfetti() {
    const colors = ['#1e40af', '#d97706', '#ffffff'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            top: 50%;
            left: 50%;
            pointer-events: none;
            z-index: 9999;
            animation: confettiFall 3s ease-out forwards;
        `;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
}

// Add confetti CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes confettiFall {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add confetti to social card clicks
socialCards.forEach(card => {
    card.addEventListener('click', function() {
        createConfetti();
    });
});

// Dynamic Queen of Hearts Cursor with "ALL IN" Animation
function createDynamicCursor() {
    // Create main cursor
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.innerHTML = `
        <svg width="50" height="50" viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <filter id="glow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                    <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
                <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style="stop-color:#dc2626;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#991b1b;stop-opacity:1" />
                </linearGradient>
            </defs>
            <g filter="url(#glow)">
                <!-- Queen Crown -->
                <path d="M10 15 L15 10 L20 12 L25 8 L30 10 L35 8 L40 12 L45 10 L50 15 L45 20 L40 18 L35 20 L30 18 L25 20 L20 18 L15 20 L10 15 Z" 
                      fill="url(#heartGradient)" stroke="#fbbf24" stroke-width="1"/>
                <!-- Queen Face -->
                <circle cx="25" cy="30" r="8" fill="#fbbf24" stroke="#dc2626" stroke-width="1"/>
                <!-- Eyes -->
                <circle cx="22" cy="28" r="1.5" fill="#dc2626"/>
                <circle cx="28" cy="28" r="1.5" fill="#dc2626"/>
                <!-- Smile -->
                <path d="M20 32 Q25 35 30 32" stroke="#dc2626" stroke-width="1.5" fill="none"/>
                <!-- Heart -->
                <path d="M25 40 C25 38, 20 35, 20 35 C20 35, 25 38, 30 35 C30 35, 25 38, 25 40 Z" 
                      fill="url(#heartGradient)" stroke="#fbbf24" stroke-width="1"/>
            </g>
        </svg>
    `;
    
    cursor.style.cssText = `
        position: fixed;
        width: 50px;
        height: 50px;
        pointer-events: none;
        z-index: 9999;
        transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        opacity: 0;
        transform: scale(0.8);
    `;
    document.body.appendChild(cursor);

    // Create "ALL IN" animation element
    const allInText = document.createElement('div');
    allInText.className = 'all-in-animation';
    allInText.innerHTML = `
        <div style="
            font-family: 'Poppins', sans-serif;
            font-weight: 700;
            font-size: 24px;
            color: #dc2626;
            text-shadow: 0 0 10px #fbbf24, 0 0 20px #dc2626;
            background: linear-gradient(45deg, #fbbf24, #dc2626);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            animation: allInPulse 0.6s ease-out;
        ">ALL IN</div>
    `;
    
    allInText.style.cssText = `
        position: fixed;
        pointer-events: none;
        z-index: 10000;
        opacity: 0;
        transform: scale(0.5);
        transition: all 0.3s ease;
    `;
    document.body.appendChild(allInText);

    // Add CSS animation for "ALL IN" effect
    const style = document.createElement('style');
    style.textContent = `
        @keyframes allInPulse {
            0% { transform: scale(0.5) rotate(-5deg); opacity: 0; }
            50% { transform: scale(1.2) rotate(2deg); opacity: 1; }
            100% { transform: scale(1) rotate(0deg); opacity: 0; }
        }
        
        @keyframes cursorFloat {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-3px) rotate(1deg); }
        }
        
        @keyframes heartBeat {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
        }
    `;
    document.head.appendChild(style);

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let isMoving = false;
    let moveTimeout;
    let lastMoveTime = 0;

    // Mouse movement tracking
    document.addEventListener('mousemove', (e) => {
        const currentTime = Date.now();
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Show "ALL IN" animation if mouse starts moving after being idle
        if (currentTime - lastMoveTime > 1000) {
            showAllInAnimation(mouseX, mouseY);
        }
        
        lastMoveTime = currentTime;
        
        if (!isMoving) {
            isMoving = true;
            cursor.style.opacity = '1';
            cursor.style.transform = 'scale(1)';
        }
        
        // Reset timeout for cursor disappearance
        clearTimeout(moveTimeout);
        moveTimeout = setTimeout(() => {
            isMoving = false;
            cursor.style.opacity = '0';
            cursor.style.transform = 'scale(0.8)';
        }, 1500);
    });

    function showAllInAnimation(x, y) {
        allInText.style.left = (x - 30) + 'px';
        allInText.style.top = (y - 20) + 'px';
        allInText.style.opacity = '1';
        allInText.style.transform = 'scale(1)';
        
        setTimeout(() => {
            allInText.style.opacity = '0';
            allInText.style.transform = 'scale(0.5)';
        }, 600);
    }

    // Smooth cursor following animation
    function animateCursor() {
        if (isMoving) {
            cursorX += (mouseX - cursorX) * 0.15;
            cursorY += (mouseY - cursorY) * 0.15;
            
            cursor.style.left = cursorX - 25 + 'px';
            cursor.style.top = cursorY - 25 + 'px';
            
            // Add floating animation
            cursor.style.animation = 'cursorFloat 2s ease-in-out infinite';
        }
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();

    // Hide default cursor
    document.body.style.cursor = 'none';
    
    // Interactive elements effects
    const interactiveElements = document.querySelectorAll('a, button, .social-card, .service-card, .nav-link, .social-btn, .btn-primary, .btn-secondary');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.3)';
            cursor.style.animation = 'heartBeat 0.6s ease-in-out infinite';
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.animation = 'cursorFloat 2s ease-in-out infinite';
        });
    });

    // Cursor disappears when leaving the page
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        cursor.style.transform = 'scale(0.8)';
    });
    
    document.addEventListener('mouseenter', () => {
        if (isMoving) {
            cursor.style.opacity = '1';
            cursor.style.transform = 'scale(1)';
        }
    });
}

// Initialize dynamic cursor
createDynamicCursor();

// Gallery Functionality
function initializeGallery() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const photoModal = document.getElementById('photoModal');
    const photoClose = document.querySelector('.photo-close');
    const viewBtns = document.querySelectorAll('.view-btn');
    const rateBtns = document.querySelectorAll('.rate-btn');
    const stars = document.querySelectorAll('.star');
    const modalStars = document.querySelectorAll('.modal-star');
    const submitRating = document.getElementById('submitRating');
    const ratingComment = document.getElementById('ratingComment');

    // Filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter gallery items
            galleryItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeIn 0.5s ease';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // View photo functionality
    viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const galleryItem = this.closest('.gallery-item');
            const photo = galleryItem.querySelector('.gallery-photo');
            const title = galleryItem.querySelector('.photo-info h3').textContent;
            const description = galleryItem.querySelector('.photo-info p').textContent;
            const date = galleryItem.querySelector('.date').textContent;
            const participants = galleryItem.querySelector('.participants').textContent;
            
            // Populate modal
            document.getElementById('modalPhoto').src = photo.src;
            document.getElementById('modalPhoto').alt = photo.alt;
            document.getElementById('modalPhotoTitle').textContent = title;
            document.getElementById('modalPhotoDescription').textContent = description;
            document.getElementById('modalPhotoDate').textContent = date;
            document.getElementById('modalPhotoParticipants').textContent = participants;
            
            // Show modal
            photoModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    });

    // Rate photo functionality
    rateBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const galleryItem = this.closest('.gallery-item');
            const photo = galleryItem.querySelector('.gallery-photo');
            const title = galleryItem.querySelector('.photo-info h3').textContent;
            const description = galleryItem.querySelector('.photo-info p').textContent;
            const date = galleryItem.querySelector('.date').textContent;
            const participants = galleryItem.querySelector('.participants').textContent;
            
            // Populate modal
            document.getElementById('modalPhoto').src = photo.src;
            document.getElementById('modalPhoto').alt = photo.alt;
            document.getElementById('modalPhotoTitle').textContent = title;
            document.getElementById('modalPhotoDescription').textContent = description;
            document.getElementById('modalPhotoDate').textContent = date;
            document.getElementById('modalPhotoParticipants').textContent = participants;
            
            // Show modal
            photoModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
            
            // Focus on rating section
            setTimeout(() => {
                document.querySelector('.photo-rating-modal').scrollIntoView({ behavior: 'smooth' });
            }, 300);
        });
    });

    // Close photo modal
    photoClose.addEventListener('click', closePhotoModal);
    
    window.addEventListener('click', function(e) {
        if (e.target === photoModal) {
            closePhotoModal();
        }
    });

    // Star rating functionality
    stars.forEach(star => {
        star.addEventListener('click', function() {
            const rating = parseInt(this.dataset.rating);
            const galleryItem = this.closest('.gallery-item');
            const itemStars = galleryItem.querySelectorAll('.star');
            
            // Update stars
            itemStars.forEach((s, index) => {
                if (index < rating) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
            
            // Update rating count
            const ratingCount = galleryItem.querySelector('.rating-count');
            const currentCount = parseInt(ratingCount.textContent.match(/\d+/)[0]);
            ratingCount.textContent = `(${currentCount + 1} calificaciones)`;
            
            // Show success message
            showRatingSuccess();
        });
    });

    // Modal star rating functionality
    modalStars.forEach(star => {
        star.addEventListener('click', function() {
            const rating = parseInt(this.dataset.rating);
            
            // Update modal stars
            modalStars.forEach((s, index) => {
                if (index < rating) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
        });
    });

    // Submit rating
    submitRating.addEventListener('click', function() {
        const activeStars = document.querySelectorAll('.modal-star.active');
        const rating = activeStars.length;
        const comment = ratingComment.value;
        
        if (rating === 0) {
            alert('Por favor selecciona una calificación');
            return;
        }
        
        // Simulate rating submission
        showRatingSuccess();
        closePhotoModal();
        
        // Reset form
        modalStars.forEach(s => s.classList.remove('active'));
        ratingComment.value = '';
    });

    function closePhotoModal() {
        photoModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    function showRatingSuccess() {
        // Create success notification
        const notification = document.createElement('div');
        notification.innerHTML = `
            <div style="
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(45deg, #60a5fa, #fbbf24);
                color: white;
                padding: 15px 25px;
                border-radius: 10px;
                font-weight: 600;
                z-index: 10000;
                animation: slideInRight 0.3s ease;
                box-shadow: 0 4px 15px rgba(96, 165, 250, 0.3);
            ">
                ⭐ ¡Gracias por tu calificación!
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// Initialize gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeGallery();
});
