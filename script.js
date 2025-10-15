// ===================================
// ROMANTIC LOVE WEBSITE - JAVASCRIPT
// Interactive Features & Animations
// ===================================

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

// Initialize all features
function initializeWebsite() {
    createFloatingHearts();
    createSparkles();
    setupOpeningScene();
    setupMusicToggle();
    setupSendLoveButton();
    setupLoveLetter();
    setupReasonsSection();
    setupLoveMeter();
    setupRosePetals();
    setupScrollAnimations();
    
    // Try to autoplay music immediately
    attemptAutoplay();
}

// Try to start music automatically
function attemptAutoplay() {
    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    
    bgMusic.play()
        .then(() => {
            // Autoplay succeeded
            musicToggle.classList.add('playing');
            console.log('Music autoplayed successfully! 🎵');
        })
        .catch((error) => {
            // Autoplay was prevented - will play on user interaction
            console.log('Autoplay blocked by browser. Music will play after interaction.');
        });
}

// ==================
// FLOATING HEARTS
// ==================
function createFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    const heartEmojis = ['💖', '💕', '💗', '💓', '💝', '🩷', '❤️', '💞'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 10 + 10) + 's';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 20000);
    }, 800);
}

// ==================
// SPARKLES EFFECT
// ==================
function createSparkles() {
    const container = document.getElementById('sparkles');
    
    setInterval(() => {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDelay = Math.random() * 2 + 's';
        
        container.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 3000);
    }, 300);
}

// ==================
// OPENING SCENE
// ==================
function setupOpeningScene() {
    const enterBtn = document.getElementById('enterBtn');
    const openingScene = document.getElementById('openingScene');
    const mainContent = document.getElementById('mainContent');
    
    enterBtn.addEventListener('click', () => {
        openingScene.classList.add('hidden');
        mainContent.classList.add('visible');
        
        // Force music to play (bypass browser autoplay restrictions)
        const bgMusic = document.getElementById('bgMusic');
        const musicToggle = document.getElementById('musicToggle');
        bgMusic.play().catch(e => console.log('Autoplay prevented:', e));
        musicToggle.classList.add('playing');
        
        // Start typing the love letter after entering
        setTimeout(() => {
            startTypewriter();
        }, 1000);
    });
}

// ==================
// MUSIC TOGGLE
// ==================
function setupMusicToggle() {
    const musicToggle = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');
    const musicText = musicToggle.querySelector('.music-text');
    let isPlaying = true; // Music autoplays, so start as true
    
    musicToggle.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicToggle.classList.remove('playing');
            musicText.textContent = 'Play Music';
        } else {
            bgMusic.play();
            musicToggle.classList.add('playing');
            musicText.textContent = 'Pause Music';
        }
        isPlaying = !isPlaying;
    });
}

// ==================
// SEND LOVE BUTTON
// ==================
function setupSendLoveButton() {
    const sendLoveBtn = document.getElementById('sendLoveBtn');
    
    sendLoveBtn.addEventListener('click', () => {
        // Create massive heart explosion
        createMassiveHeartExplosion();
        
        // Show sweet message
        showLoveMessage();
        
        // Vibrate if supported
        if (navigator.vibrate) {
            navigator.vibrate([100, 50, 100, 50, 200]);
        }
    });
}

function createMassiveHeartExplosion() {
    const btn = document.getElementById('sendLoveBtn');
    const rect = btn.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const hearts = ['💖', '💕', '💗', '💓', '💝', '❤️', '💞', '🩷'];
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'fixed';
            heart.style.left = centerX + 'px';
            heart.style.top = centerY + 'px';
            heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '9999';
            
            document.body.appendChild(heart);
            
            const angle = (Math.PI * 2 * i) / 30;
            const distance = Math.random() * 300 + 150;
            const endX = centerX + Math.cos(angle) * distance;
            const endY = centerY + Math.sin(angle) * distance;
            
            heart.animate([
                { transform: 'translate(0, 0) scale(0) rotate(0deg)', opacity: 1 },
                { transform: `translate(${endX - centerX}px, ${endY - centerY}px) scale(1.5) rotate(${Math.random() * 720}deg)`, opacity: 1, offset: 0.7 },
                { transform: `translate(${endX - centerX}px, ${endY - centerY}px) scale(0) rotate(${Math.random() * 1080}deg)`, opacity: 0 }
            ], {
                duration: 2000,
                easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
            });
            
            setTimeout(() => heart.remove(), 2000);
        }, i * 30);
    }
}

function showLoveMessage() {
    const messages = [
        'You feel that? That\'s my love reaching you 💕',
        'Just sent you all my love... hope you felt it 💖',
        'My heart just reached yours ✨',
        'Did you feel that warmth? That\'s me loving you 🩷',
        'Sending you comfort, love, and all of me 💝'
    ];
    
    const message = document.createElement('div');
    message.textContent = messages[Math.floor(Math.random() * messages.length)];
    message.style.position = 'fixed';
    message.style.bottom = '120px';
    message.style.right = '30px';
    message.style.background = 'rgba(255, 20, 147, 0.95)';
    message.style.color = 'white';
    message.style.padding = '15px 30px';
    message.style.borderRadius = '50px';
    message.style.fontSize = '18px';
    message.style.fontWeight = 'bold';
    message.style.zIndex = '10000';
    message.style.boxShadow = '0 10px 40px rgba(255, 20, 147, 0.5)';
    
    document.body.appendChild(message);
    
    message.animate([
        { opacity: 0, transform: 'translateY(20px)' },
        { opacity: 1, transform: 'translateY(0)', offset: 0.2 },
        { opacity: 1, transform: 'translateY(0)', offset: 0.8 },
        { opacity: 0, transform: 'translateY(-20px)' }
    ], {
        duration: 3000,
        easing: 'ease-out'
    });
    
    setTimeout(() => message.remove(), 3000);
}

// ==================
// LOVE LETTER TYPEWRITER
// ==================
function startTypewriter() {
    const letterText = document.getElementById('letterText');
    
    // Customize this message for Aicelle
    const message = `My Dearest Aicelle, My Beautiful Baby 💕

From the moment you came into my life, everything changed. You didn't just become part of my world — you became my entire universe.

I want you to know something important, something I need you to hold onto when the world feels heavy: my love for you is unconditional, unwavering, and eternal. There's nothing you could do, nothing you could say, that would ever change how deeply I care for you.

You are my safe place, the warmth I seek when everything feels cold. When you're near, all my worries fade away. Your presence alone has this incredible power to calm my storms and brighten my darkest days. You're not just someone I love — you're the home I've been searching for my entire life.

I love the way you laugh, that genuine sound that makes my heart skip. I love how you look at me, like I'm someone worth believing in. And God, that smile... it absolutely destroys me in the best way possible. You're breathtaking, and I still can't believe you're mine.

I know life isn't always easy, and I know I'm not perfect. But here's what I promise you: I will always choose you. On your good days and your bad days, when you're strong and when you're vulnerable, when you're confident and when you doubt yourself — I choose you, every single time.

You deserve to feel cherished, protected, and adored. You deserve to feel beautiful (because you are), desired (trust me on this), and irreplaceable (because no one could ever take your place in my heart).

Thank you for trusting me with your heart. Thank you for being patient with me, for loving me even when I don't have all the answers. I promise to spend every day trying to be worthy of you, to make you feel as special as you truly are.

You're my peace, my passion, my forever person. I'm completely, irrevocably, hopelessly in love with you.

Always yours, in this life and every one after.

Forever, Genrei 💖`;

    let index = 0;
    letterText.textContent = '';
    
    function type() {
        if (index < message.length) {
            letterText.textContent += message.charAt(index);
            index++;
            setTimeout(type, 30); // Typing speed
        } else {
            letterText.classList.remove('typewriter');
        }
    }
    
    type();
}

// ==================
// REASONS SECTION
// ==================
function setupReasonsSection() {
    const reasonCards = document.querySelectorAll('.reason-card');
    
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('pop-in');
                }, index * 150);
            }
        });
    }, { threshold: 0.2 });
    
    reasonCards.forEach(card => {
        observer.observe(card);
        
        // Add hover sound effect (optional - just visual feedback)
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.03) rotate(2deg)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

// ==================
// LOVE METER
// ==================
function setupLoveMeter() {
    const increaseLoveBtn = document.getElementById('increaseLoveBtn');
    const meterFill = document.getElementById('meterFill');
    const meterValue = document.getElementById('meterValue');
    
    if (!increaseLoveBtn) {
        console.error('Love meter button not found!');
        return;
    }
    
    let currentWidth = 150; // Already at infinite!
    
    increaseLoveBtn.addEventListener('click', (e) => {
        console.log('Love button clicked! 💖');
        
        // Prevent any default behavior
        e.preventDefault();
        e.stopPropagation();
        
        // Create sparkle burst
        createSparkleBurst(increaseLoveBtn);
        
        // Show love overflow message
        showLoveOverflow();
        
        // Animate button
        increaseLoveBtn.style.transform = 'scale(0.9)';
        setTimeout(() => {
            increaseLoveBtn.style.transform = '';
        }, 200);
    });
    
    console.log('Love meter setup complete!');
}

function createSparkleBurst(button) {
    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 15; i++) {
        const sparkle = document.createElement('div');
        sparkle.textContent = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = centerX + 'px';
        sparkle.style.top = centerY + 'px';
        sparkle.style.fontSize = '20px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '9999';
        
        document.body.appendChild(sparkle);
        
        const angle = (Math.PI * 2 * i) / 15;
        const distance = Math.random() * 150 + 50;
        const endX = centerX + Math.cos(angle) * distance;
        const endY = centerY + Math.sin(angle) * distance;
        
        sparkle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${endX - centerX}px, ${endY - centerY}px) scale(0)`, opacity: 0 }
        ], {
            duration: 1500,
            easing: 'ease-out'
        });
        
        setTimeout(() => sparkle.remove(), 1500);
    }
}

function showLoveOverflow() {
    const messages = [
        'My love for you knows no limits 💕',
        'Loving you is infinite and effortless 💖',
        'You\'ve unlocked endless devotion ∞',
        'Every day I love you more impossibly 🚀',
        'You\'re absolutely everything to me 💝'
    ];
    
    const msg = document.createElement('div');
    msg.textContent = messages[Math.floor(Math.random() * messages.length)];
    msg.style.position = 'fixed';
    msg.style.top = '50%';
    msg.style.left = '50%';
    msg.style.transform = 'translate(-50%, -50%)';
    msg.style.background = 'rgba(255, 20, 147, 0.95)';
    msg.style.color = 'white';
    msg.style.padding = '30px 50px';
    msg.style.borderRadius = '20px';
    msg.style.fontSize = '28px';
    msg.style.fontWeight = 'bold';
    msg.style.zIndex = '10000';
    msg.style.boxShadow = '0 20px 60px rgba(255, 20, 147, 0.6)';
    msg.style.textAlign = 'center';
    
    document.body.appendChild(msg);
    
    msg.animate([
        { opacity: 0, transform: 'translate(-50%, -50%) scale(0.5)' },
        { opacity: 1, transform: 'translate(-50%, -50%) scale(1.1)', offset: 0.3 },
        { opacity: 1, transform: 'translate(-50%, -50%) scale(1)', offset: 0.7 },
        { opacity: 0, transform: 'translate(-50%, -50%) scale(0.8)' }
    ], {
        duration: 2500,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
    });
    
    setTimeout(() => msg.remove(), 2500);
}

// ==================
// ROSE PETALS
// ==================
function setupRosePetals() {
    const container = document.getElementById('rosePetals');
    const petalEmojis = ['🌹', '🌺', '🌸', '💮'];
    
    setInterval(() => {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
        petal.style.left = Math.random() * 100 + '%';
        petal.style.animationDuration = (Math.random() * 8 + 8) + 's';
        petal.style.animationDelay = Math.random() * 3 + 's';
        
        container.appendChild(petal);
        
        setTimeout(() => {
            petal.remove();
        }, 15000);
    }, 600);
}

// ==================
// SCROLL ANIMATIONS
// ==================
function setupScrollAnimations() {
    // Smooth parallax effect
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.floating-hearts, .sparkles');
        
        parallaxElements.forEach(element => {
            element.style.transform = `translateY(${scrolled * 0.5}px)`;
        });
    });
    
    // Fade in elements on scroll
    const fadeElements = document.querySelectorAll('section');
    
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    fadeElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(50px)';
        element.style.transition = 'all 1s ease';
        fadeObserver.observe(element);
    });
}

// ==================
// CURSOR TRAIL EFFECT
// ==================
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.9) { // Only occasionally create trails
        const sparkle = document.createElement('div');
        sparkle.className = 'cursor-sparkle';
        sparkle.style.position = 'fixed';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        sparkle.style.width = '5px';
        sparkle.style.height = '5px';
        sparkle.style.background = '#ffd700';
        sparkle.style.borderRadius = '50%';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '9999';
        sparkle.style.boxShadow = '0 0 10px #ffd700';
        
        document.body.appendChild(sparkle);
        
        sparkle.animate([
            { opacity: 1, transform: 'scale(1)' },
            { opacity: 0, transform: 'scale(0)' }
        ], {
            duration: 1000,
            easing: 'ease-out'
        });
        
        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }
});

// ==================
// INTERACTIVE CLICKS
// ==================
document.addEventListener('click', (e) => {
    // Create heart on click
    const heart = document.createElement('div');
    heart.textContent = '💕';
    heart.style.position = 'fixed';
    heart.style.left = e.clientX + 'px';
    heart.style.top = e.clientY + 'px';
    heart.style.fontSize = '30px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';
    
    document.body.appendChild(heart);
    
    heart.animate([
        { transform: 'translateY(0) scale(1)', opacity: 1 },
        { transform: 'translateY(-100px) scale(0)', opacity: 0 }
    ], {
        duration: 1500,
        easing: 'ease-out'
    });
    
    setTimeout(() => {
        heart.remove();
    }, 1500);
});

// ==================
// CONSOLE MESSAGE
// ==================
console.log('%c💕 Made with Love for Aicelle 💕', 'color: #ff69b4; font-size: 20px; font-weight: bold;');
console.log('%cYou are loved, Baby. Always and forever. - Genrei 💖', 'color: #ffd700; font-size: 16px;');

// ==================
// AUTO MUSIC SUGGESTION
// ==================
setTimeout(() => {
    const musicToggle = document.getElementById('musicToggle');
    if (musicToggle && !musicToggle.classList.contains('playing')) {
        // Gentle reminder animation
        musicToggle.style.animation = 'pulse 1.5s infinite';
    }
}, 5000);

// ==================
// EASTER EGG - KONAMI CODE
// ==================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join('') === konamiSequence.join('')) {
        createHeartExplosion();
        showSecretMessage();
    }
});

function createHeartExplosion() {
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = '💖';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.top = Math.random() * window.innerHeight + 'px';
            heart.style.fontSize = (Math.random() * 40 + 20) + 'px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '9999';
            
            document.body.appendChild(heart);
            
            heart.animate([
                { opacity: 0, transform: 'scale(0)' },
                { opacity: 1, transform: 'scale(1.5)' },
                { opacity: 0, transform: 'scale(0)' }
            ], {
                duration: 2000,
                easing: 'ease-out'
            });
            
            setTimeout(() => heart.remove(), 2000);
        }, i * 50);
    }
}

function showSecretMessage() {
    const message = document.createElement('div');
    message.textContent = '✨ You found the secret! You\'re extra special, Baby! 💖 ✨';
    message.style.position = 'fixed';
    message.style.top = '50%';
    message.style.left = '50%';
    message.style.transform = 'translate(-50%, -50%)';
    message.style.background = 'rgba(255, 20, 147, 0.95)';
    message.style.color = 'white';
    message.style.padding = '30px 50px';
    message.style.borderRadius = '20px';
    message.style.fontSize = '24px';
    message.style.fontWeight = 'bold';
    message.style.zIndex = '10000';
    message.style.textAlign = 'center';
    message.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.5)';
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.style.opacity = '0';
        message.style.transition = 'opacity 1s ease';
        setTimeout(() => message.remove(), 1000);
    }, 3000);
}
