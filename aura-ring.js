// 🌈 Aura Ring Integration for Cosmic Tarot
class AuraRingIntegration {
    constructor() {
        this.auraLevel = 50;
        this.auraColor = '#667eea';
        this.energyState = 'balanced';
    }

    renderAuraRing(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = `
            <div class="aura-ring-container">
                <div class="aura-ring" style="--aura-color: ${this.auraColor}; --aura-level: ${this.auraLevel}%">
                    <div class="aura-center">
                        <div class="aura-core"></div>
                    </div>
                    <div class="aura-layers">
                        <div class="aura-layer layer-1"></div>
                        <div class="aura-layer layer-2"></div>
                        <div class="aura-layer layer-3"></div>
                    </div>
                </div>
                <div class="aura-info">
                    <div class="aura-level-text">Energy Level: ${this.auraLevel}%</div>
                    <div class="aura-state-text">${this.energyState}</div>
                </div>
            </div>
        `;

        this.addAuraRingStyles();
        this.startAuraAnimation();
    }

    addAuraRingStyles() {
        if (document.getElementById('aura-ring-styles')) return;

        const style = document.createElement('style');
        style.id = 'aura-ring-styles';
        style.textContent = `
            .aura-ring-container {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 15px;
            }
            .aura-ring {
                position: relative;
                width: 120px;
                height: 120px;
                border-radius: 50%;
                background: radial-gradient(circle, var(--aura-color) 0%, transparent 70%);
                animation: aura-pulse 3s ease-in-out infinite;
            }
            .aura-center {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 40px;
                height: 40px;
                border-radius: 50%;
                background: var(--aura-color);
                opacity: 0.8;
            }
            .aura-core {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 20px;
                height: 20px;
                border-radius: 50%;
                background: white;
                opacity: 0.9;
                animation: core-glow 2s ease-in-out infinite alternate;
            }
            .aura-layers {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                border-radius: 50%;
            }
            .aura-layer {
                position: absolute;
                top: -10px;
                left: -10px;
                right: -10px;
                bottom: -10px;
                border-radius: 50%;
                border: 2px solid var(--aura-color);
                opacity: 0.3;
                animation: layer-rotate 4s linear infinite;
            }
            .layer-1 {
                animation-delay: 0s;
                animation-duration: 4s;
            }
            .layer-2 {
                top: -20px;
                left: -20px;
                right: -20px;
                bottom: -20px;
                opacity: 0.2;
                animation-delay: -1.3s;
                animation-duration: 6s;
            }
            .layer-3 {
                top: -30px;
                left: -30px;
                right: -30px;
                bottom: -30px;
                opacity: 0.1;
                animation-delay: -2.6s;
                animation-duration: 8s;
            }
            .aura-info {
                text-align: center;
                color: var(--cosmic-text);
            }
            .aura-level-text {
                font-size: 14px;
                font-weight: 600;
                margin-bottom: 4px;
            }
            .aura-state-text {
                font-size: 12px;
                color: var(--cosmic-text-muted);
                text-transform: capitalize;
            }
            @keyframes aura-pulse {
                0%, 100% { 
                    transform: scale(1);
                    opacity: 0.8;
                }
                50% { 
                    transform: scale(1.1);
                    opacity: 1;
                }
            }
            @keyframes core-glow {
                0% { 
                    box-shadow: 0 0 10px var(--aura-color);
                }
                100% { 
                    box-shadow: 0 0 20px var(--aura-color), 0 0 30px var(--aura-color);
                }
            }
            @keyframes layer-rotate {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        `;
        
        document.head.appendChild(style);
    }

    startAuraAnimation() {
        // Update aura based on mood changes
        document.addEventListener('moodChanged', (event) => {
            this.updateAuraFromMood(event.detail.mood);
        });
    }

    updateAuraFromMood(mood) {
        const moodColors = {
            tired: '#2a3142',
            energetic: '#00ffff',
            calm: '#4db8a0',
            inspired: '#ffd700',
            sad: '#3e4a5c',
            angry: '#c0392b',
            anxious: '#d4e157',
            loved: '#ff6f91',
            numb: '#7f8c8d',
            curious: '#b39ddb',
            passionate: '#ff5722',
            undefined: '#90a4ae'
        };

        const moodLevels = {
            tired: 25,
            energetic: 90,
            calm: 60,
            inspired: 85,
            sad: 30,
            angry: 70,
            anxious: 45,
            loved: 75,
            numb: 40,
            curious: 65,
            passionate: 80,
            undefined: 50
        };

        const moodStates = {
            tired: 'resting',
            energetic: 'vibrant',
            calm: 'peaceful',
            inspired: 'creative',
            sad: 'healing',
            angry: 'intense',
            anxious: 'unstable',
            loved: 'warm',
            numb: 'neutral',
            curious: 'exploratory',
            passionate: 'powerful',
            undefined: 'unknown'
        };

        this.auraColor = moodColors[mood] || '#667eea';
        this.auraLevel = moodLevels[mood] || 50;
        this.energyState = moodStates[mood] || 'balanced';

        // Update the aura ring display
        const auraRing = document.querySelector('.aura-ring');
        if (auraRing) {
            auraRing.style.setProperty('--aura-color', this.auraColor);
            auraRing.style.setProperty('--aura-level', this.auraLevel + '%');
        }

        // Update info text
        const levelText = document.querySelector('.aura-level-text');
        const stateText = document.querySelector('.aura-state-text');
        
        if (levelText) levelText.textContent = `Energy Level: ${this.auraLevel}%`;
        if (stateText) stateText.textContent = this.energyState;

        console.log(`🌈 Aura updated: ${mood} -> ${this.auraColor} (${this.auraLevel}%)`);
    }

    getAuraData() {
        return {
            color: this.auraColor,
            level: this.auraLevel,
            state: this.energyState
        };
    }
}

if (typeof window !== 'undefined') {
    window.AuraRingIntegration = AuraRingIntegration;
}
