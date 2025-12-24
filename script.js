document.addEventListener('DOMContentLoaded', () => {
    const cardWrapper = document.getElementById('card-wrapper');
    const body = document.body;
    const snowContainer = document.getElementById('snow-container');
    const bgm = document.getElementById('bgm');
    const btnSnow = document.getElementById('btn-snow');
    const btnBgm = document.getElementById('btn-bgm');

    // Set reduced volume
    if (bgm) bgm.volume = 0.5;

    // Control states
    let snowEnabled = true;
    let bgmEnabled = true;
    let snowInterval = null;

    // Open/Close Card Interaction
    let isOpen = false;
    cardWrapper.addEventListener('click', () => {
        isOpen = !isOpen;
        if (isOpen) {
            body.classList.add('open');

            // Try to play BGM if enabled
            if (bgm && bgmEnabled) {
                bgm.play().catch(e => console.log("Audio autoplay might be blocked:", e));
            }

            // Delay effects slightly faster (300ms)
            setTimeout(playOpenEffects, 300);
        } else {
            body.classList.remove('open');
            if (bgm) {
                bgm.pause();
                bgm.currentTime = 0;
            }
        }
    });

    // Snowfall Effect
    function createSnowflake() {
        if (!snowEnabled) return;
        
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        snowflake.innerHTML = '❄';

        const startX = Math.random() * window.innerWidth;
        const animationDuration = Math.random() * 3 + 2; // 2-5 seconds
        const size = Math.random() * 10 + 10; // 10-20px

        snowflake.style.left = `${startX}px`;
        snowflake.style.fontSize = `${size}px`;
        snowflake.style.animation = `fall ${animationDuration}s linear forwards`;

        snowContainer.appendChild(snowflake);

        setTimeout(() => {
            snowflake.remove();
        }, animationDuration * 1000);
    }

    // Add keyframe for rain/snow dynamically
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        @keyframes fall {
            0% { transform: translateY(-10vh) rotate(0deg); opacity: 0; }
            10% { opacity: 1; }
            100% { transform: translateY(110vh) rotate(360deg); opacity: 0.3; }
        }
    `;
    document.head.appendChild(styleSheet);

    // Start snow
    snowInterval = setInterval(createSnowflake, 100);

    // Snow toggle button
    if (btnSnow) {
        btnSnow.addEventListener('click', () => {
            snowEnabled = !snowEnabled;
            if (snowEnabled) {
                btnSnow.classList.remove('off');
                if (!snowInterval) {
                    snowInterval = setInterval(createSnowflake, 100);
                }
            } else {
                btnSnow.classList.add('off');
                // Clear existing snowflakes
                while (snowContainer.firstChild) {
                    snowContainer.removeChild(snowContainer.firstChild);
                }
            }
        });
    }

    // BGM toggle button
    if (btnBgm) {
        btnBgm.addEventListener('click', () => {
            bgmEnabled = !bgmEnabled;
            if (bgmEnabled) {
                btnBgm.classList.remove('off');
                if (bgm && isOpen) {
                    bgm.play().catch(e => console.log("Audio play failed:", e));
                }
            } else {
                btnBgm.classList.add('off');
                if (bgm) {
                    bgm.pause();
                }
            }
        });
    }

    // Additional Effects on Open
    function playOpenEffects() {
        // Create a burst of Christmas emojis
        for (let i = 0; i < 40; i++) {
            createEmojiPop();
        }
    }

    function createEmojiPop() {
        const emojis = ['🎄', '🧸', '⭐', '⛄', '🍩'];
        const emoji = document.createElement('div');
        emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.position = 'absolute';
        emoji.style.fontSize = Math.random() * 1.5 + 1 + 'rem';
        emoji.style.pointerEvents = 'none';
        emoji.style.zIndex = '20';
        emoji.style.userSelect = 'none';

        // Use Window Center for perfect alignment when card is open
        const startX = window.innerWidth / 2;
        const startY = window.innerHeight / 2;

        emoji.style.left = `${startX}px`;
        emoji.style.top = `${startY}px`;

        document.body.appendChild(emoji);

        // 360 degrees random direction
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 300 + 150;

        const destX = Math.cos(angle) * velocity;
        const destY = Math.sin(angle) * velocity;

        const rotation = Math.random() * 720 - 360;

        const animation = emoji.animate([
            { transform: 'translate(-50%, -50%) scale(0.1) rotate(0deg)', opacity: 0 },
            { transform: 'translate(-50%, -50%) scale(1.2) rotate(0deg)', opacity: 1, offset: 0.1 },
            { transform: `translate(calc(-50% + ${destX}px), calc(-50% + ${destY}px)) scale(1) rotate(${rotation}deg)`, opacity: 1, offset: 0.8 },
            { transform: `translate(calc(-50% + ${destX}px), calc(-50% + ${destY}px)) scale(1) rotate(${rotation}deg)`, opacity: 0, offset: 1 }
        ], {
            duration: 1500 + Math.random() * 1000,
            easing: 'cubic-bezier(0, .1, .3, 1)',
            fill: 'forwards'
        });

        animation.onfinish = () => emoji.remove();
    }
});
