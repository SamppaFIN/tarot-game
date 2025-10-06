// 🌙 Moon Calendar Integration for Cosmic Tarot
class MoonCalendarIntegration {
    constructor() {
        this.currentPhase = this.calculateMoonPhase();
        this.lunarInfluence = this.getLunarInfluence();
    }

    calculateMoonPhase() {
        const now = new Date();
        const knownNewMoon = new Date('2024-01-11T11:57:00Z');
        const lunarCycle = 29.53059;
        
        const daysSinceKnownNewMoon = (now - knownNewMoon) / (1000 * 60 * 60 * 24);
        const currentCyclePosition = (daysSinceKnownNewMoon % lunarCycle) / lunarCycle;
        
        if (currentCyclePosition < 0.0625) return 'new';
        if (currentCyclePosition < 0.1875) return 'waxing-crescent';
        if (currentCyclePosition < 0.3125) return 'first-quarter';
        if (currentCyclePosition < 0.4375) return 'waxing-gibbous';
        if (currentCyclePosition < 0.5625) return 'full';
        if (currentCyclePosition < 0.6875) return 'waning-gibbous';
        if (currentCyclePosition < 0.8125) return 'last-quarter';
        return 'waning-crescent';
    }

    getLunarInfluence() {
        const influences = {
            'new': { emoji: '🌑', name: 'New Moon', energy: 'Introspection and new beginnings', color: '#2c3e50', tarotGuidance: 'Focus on inner wisdom and setting intentions' },
            'waxing-crescent': { emoji: '🌒', name: 'Waxing Crescent', energy: 'Growth and intention setting', color: '#3498db', tarotGuidance: 'Embrace opportunities for growth' },
            'first-quarter': { emoji: '🌓', name: 'First Quarter', energy: 'Decision making and action', color: '#9b59b6', tarotGuidance: 'Take decisive action on your path' },
            'waxing-gibbous': { emoji: '🌔', name: 'Waxing Gibbous', energy: 'Refinement and adjustment', color: '#e74c3c', tarotGuidance: 'Refine your approach and stay committed' },
            'full': { emoji: '🌕', name: 'Full Moon', energy: 'Peak energy and manifestation', color: '#f39c12', tarotGuidance: 'Harness peak energy for manifestation' },
            'waning-gibbous': { emoji: '🌖', name: 'Waning Gibbous', energy: 'Gratitude and sharing', color: '#1abc9c', tarotGuidance: 'Share your wisdom and express gratitude' },
            'last-quarter': { emoji: '🌗', name: 'Last Quarter', energy: 'Release and forgiveness', color: '#34495e', tarotGuidance: 'Release what no longer serves you' },
            'waning-crescent': { emoji: '🌘', name: 'Waning Crescent', energy: 'Rest and reflection', color: '#7f8c8d', tarotGuidance: 'Rest and prepare for renewal' }
        };
        
        return influences[this.currentPhase];
    }

    renderMoonCalendar(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const moonPhase = this.lunarInfluence;
        
        container.innerHTML = `
            <div class="moon-calendar" style="--moon-color: ${moonPhase.color}">
                <div class="moon-phase">
                    <div class="moon-icon">${moonPhase.emoji}</div>
                    <div class="moon-info">
                        <h3>${moonPhase.name}</h3>
                        <p>${moonPhase.energy}</p>
                    </div>
                </div>
                <div class="lunar-guidance">
                    <p>${moonPhase.tarotGuidance}</p>
                </div>
            </div>
        `;

        this.addMoonCalendarStyles();
    }

    addMoonCalendarStyles() {
        if (document.getElementById('moon-calendar-styles')) return;

        const style = document.createElement('style');
        style.id = 'moon-calendar-styles';
        style.textContent = `
            .moon-calendar {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 16px;
                padding: 20px;
                backdrop-filter: blur(10px);
                border: 1px solid rgba(255, 255, 255, 0.1);
                box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
                text-align: center;
                max-width: 300px;
                margin: 0 auto;
            }
            .moon-phase {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 15px;
                margin-bottom: 15px;
            }
            .moon-icon {
                font-size: 48px;
                filter: drop-shadow(0 0 10px var(--moon-color));
                animation: moon-glow 3s ease-in-out infinite alternate;
            }
            .moon-info h3 {
                font-size: 18px;
                font-weight: 600;
                color: var(--cosmic-text);
                margin-bottom: 5px;
            }
            .moon-info p {
                font-size: 14px;
                color: var(--cosmic-text-muted);
                line-height: 1.4;
            }
            .lunar-guidance {
                padding: 12px;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 8px;
                border-left: 3px solid var(--moon-color);
            }
            .lunar-guidance p {
                font-size: 13px;
                color: var(--cosmic-text-muted);
                font-style: italic;
                margin: 0;
            }
            @keyframes moon-glow {
                0% { filter: drop-shadow(0 0 10px var(--moon-color)); }
                100% { filter: drop-shadow(0 0 20px var(--moon-color)); }
            }
        `;
        
        document.head.appendChild(style);
    }

    getTarotGuidance() {
        return this.lunarInfluence.tarotGuidance;
    }

    getMoonEnergy() {
        return this.lunarInfluence.energy;
    }
}

if (typeof window !== 'undefined') {
    window.MoonCalendarIntegration = MoonCalendarIntegration;
}
