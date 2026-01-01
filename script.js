// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    const popup = document.getElementById('newYearPopup');
    const closeBtn = document.getElementById('closePopup');
    
    // Show popup with delay for dramatic effect
    setTimeout(() => {
        popup.style.display = 'flex';
        playNewYearSound();
        startFireworks();
    }, 500);
    
    // Close popup functionality
    closeBtn.addEventListener('click', closePopup);
    
    // Close popup when clicking outside
    popup.addEventListener('click', function(e) {
        if (e.target === popup) {
            closePopup();
        }
    });
    
    // Close popup with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closePopup();
        }
    });
    
    // Auto-close popup after 15 seconds (reduced time for cleaner experience)
    setTimeout(() => {
        if (popup.style.display !== 'none') {
            closePopup();
        }
    }, 15000);
    
    function closePopup() {
        popup.style.animation = 'fadeOut 0.5s ease-out forwards';
        setTimeout(() => {
            popup.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 500);
    }
    
    function playNewYearSound() {
        // Create audio context for celebration sound effect
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            
            // Create a simple celebration tone
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
            oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
            oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // G5
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
        } catch (error) {
            console.log('Audio not supported');
        }
    }
    
    function startFireworks() {
        // Add extra fireworks dynamically
        const fireworksContainer = document.querySelector('.fireworks');
        
        setInterval(() => {
            createFirework(fireworksContainer);
        }, 1000);
    }
    
    function createFirework(container) {
        const firework = document.createElement('div');
        firework.className = 'firework';
        
        // Random position
        firework.style.left = Math.random() * 80 + 10 + '%';
        firework.style.top = Math.random() * 60 + 20 + '%';
        
        // Random color
        const colors = ['#e74c3c', '#f39c12', '#e67e22', '#d35400', '#c0392b', '#f1c40f'];
        firework.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        container.appendChild(firework);
        
        // Remove after animation
        setTimeout(() => {
            if (firework.parentNode) {
                firework.parentNode.removeChild(firework);
            }
        }, 2000);
    }
    
    // Add sparkle effect to title
    function addSparkles() {
        const title = document.querySelector('.main-title');
        
        setInterval(() => {
            const sparkle = document.createElement('span');
            sparkle.innerHTML = '✨';
            sparkle.style.position = 'absolute';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.fontSize = '1rem';
            sparkle.style.animation = 'sparkleAnimation 1s ease-out forwards';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '1';
            
            title.style.position = 'relative';
            title.appendChild(sparkle);
            
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 1000);
        }, 500);
    }
    
    // Add sparkle animation CSS
    const sparkleStyle = document.createElement('style');
    sparkleStyle.textContent = `
        @keyframes sparkleAnimation {
            0% {
                opacity: 0;
                transform: scale(0) rotate(0deg);
            }
            50% {
                opacity: 1;
                transform: scale(1) rotate(180deg);
            }
            100% {
                opacity: 0;
                transform: scale(0) rotate(360deg);
            }
        }
        
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(sparkleStyle);
    
    // Start sparkle effect
    addSparkles();
    
    // Add typing effect to welcome message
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
    
    // Apply typing effect to greeting text
    setTimeout(() => {
        const greetingText = document.querySelector('.greeting-text');
        const originalText = greetingText.textContent;
        typeWriter(greetingText, originalText, 80);
    }, 2000);
    
    // Add floating hearts animation
    function createFloatingHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = '💖';
        heart.style.position = 'absolute';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '-50px';
        heart.style.fontSize = '1.5rem';
        heart.style.animation = 'floatUp 4s ease-out forwards';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '2';
        
        document.querySelector('.popup-container').appendChild(heart);
        
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 4000);
    }
    
    // Add floating hearts CSS
    const heartStyle = document.createElement('style');
    heartStyle.textContent = `
        @keyframes floatUp {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(-400px) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(heartStyle);
    
    // Create floating hearts periodically
    setInterval(createFloatingHeart, 2000);
    
    // Add countdown effect (15 seconds)
    function addCountdown() {
        const countdownElement = document.createElement('div');
        countdownElement.style.position = 'fixed';
        countdownElement.style.top = '20px';
        countdownElement.style.right = '20px';
        countdownElement.style.background = 'rgba(0,0,0,0.7)';
        countdownElement.style.color = 'white';
        countdownElement.style.padding = '10px 15px';
        countdownElement.style.borderRadius = '10px';
        countdownElement.style.fontSize = '0.9rem';
        countdownElement.style.zIndex = '1001';
        
        let timeLeft = 15;
        
        function updateCountdown() {
            countdownElement.textContent = `Auto-close in ${timeLeft}s`;
            timeLeft--;
            
            if (timeLeft < 0) {
                countdownElement.remove();
            }
        }
        
        updateCountdown();
        const countdownInterval = setInterval(updateCountdown, 1000);
        
        document.body.appendChild(countdownElement);
        
        // Clear interval when popup is closed
        closeBtn.addEventListener('click', () => {
            clearInterval(countdownInterval);
            countdownElement.remove();
        });
    }
    
    // Start countdown
    addCountdown();
    
    // Prevent body scroll when popup is open
    document.body.style.overflow = 'hidden';
    
    // Add celebration particles
    function createParticle() {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.background = '#FFD700';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = 'particleFloat 3s ease-out forwards';
        particle.style.pointerEvents = 'none';
        
        document.querySelector('.popup-container').appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 3000);
    }
    
    // Add particle animation CSS
    const particleStyle = document.createElement('style');
    particleStyle.textContent = `
        @keyframes particleFloat {
            0% {
                transform: translateY(0) scale(1);
                opacity: 1;
            }
            100% {
                transform: translateY(-200px) scale(0);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(particleStyle);
    
    // Create particles periodically
    setInterval(createParticle, 300);
});