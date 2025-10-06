// 🌊 Mood Selector Integration for Cosmic Tarot
class MoodSelectorIntegration {
    constructor() {
        this.selectedMood = 'undefined';
        this.moodHistory = [];
        this.emotionalContext = this.initializeEmotionalContext();
    }

    initializeEmotionalContext() {
        return {
            tired: { energy: 'low', focus: 'rest', tarotAffinity: 'introspection' },
            energetic: { energy: 'high', focus: 'action', tarotAffinity: 'manifestation' },
            calm: { energy: 'balanced', focus: 'peace', tarotAffinity: 'wisdom' },
            inspired: { energy: 'creative', focus: 'creation', tarotAffinity: 'guidance' },
            sad: { energy: 'low', focus: 'healing', tarotAffinity: 'transformation' },
            angry: { energy: 'intense', focus: 'release', tarotAffinity: 'strength' },
            anxious: { energy: 'unstable', focus: 'grounding', tarotAffinity: 'stability' },
            loved: { energy: 'warm', focus: 'connection', tarotAffinity: 'harmony' },
            numb: { energy: 'neutral', focus: 'awakening', tarotAffinity: 'renewal' },
            curious: { energy: 'exploratory', focus: 'learning', tarotAffinity: 'discovery' },
            passionate: { energy: 'intense', focus: 'expression', tarotAffinity: 'power' },
            undefined: { energy: 'unknown', focus: 'exploration', tarotAffinity: 'mystery' }
        };
    }

    renderMoodSelector(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const moods = {
            tired: { emoji: '😴', label: 'Tired', gradient: 'linear-gradient(135deg, #2a3142, #1a1a2e)' },
            energetic: { emoji: '⚡', label: 'Energetic', gradient: 'linear-gradient(135deg, #00ffff, #00ccff, #0099ff)' },
            calm: { emoji: '🌊', label: 'Calm', gradient: 'linear-gradient(135deg, #4db8a0, #3a9d8f)' },
            inspired: { emoji: '✨', label: 'Inspired', gradient: 'linear-gradient(135deg, #ffd700, #ffb700, #ff9500)' },
            sad: { emoji: '😢', label: 'Sad', gradient: 'linear-gradient(135deg, #3e4a5c, #2c3442)' },
            angry: { emoji: '😤', label: 'Angry', gradient: 'linear-gradient(135deg, #c0392b, #a02820)' },
            anxious: { emoji: '😰', label: 'Anxious', gradient: 'linear-gradient(135deg, #d4e157, #c0ca33)' },
            loved: { emoji: '🥰', label: 'Loved', gradient: 'linear-gradient(135deg, #ff6f91, #ff4d7a)' },
            numb: { emoji: '😶', label: 'Numb', gradient: 'linear-gradient(135deg, #7f8c8d, #606c6d)' },
            curious: { emoji: '🤔', label: 'Curious', gradient: 'linear-gradient(135deg, #b39ddb, #9575cd)' },
            passionate: { emoji: '🔥', label: 'Passionate', gradient: 'linear-gradient(135deg, #ff5722, #e64a19)' },
            undefined: { emoji: '❓', label: 'Undefined', gradient: 'linear-gradient(135deg, #90a4ae, #78909c)' }
        };

        container.innerHTML = `
            <div class="mood-selector">
                <h3>How are you feeling right now?</h3>
                <div class="mood-grid">
                    ${Object.entries(moods).map(([key, mood]) => `
                        <div class="mood-option ${this.selectedMood === key ? 'selected' : ''}" 
                             data-mood="${key}" 
                             style="background: ${mood.gradient}">
                            <span class="mood-emoji">${mood.emoji}</span>
                            <span class="mood-label">${mood.label}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        this.addMoodSelectorStyles();
        this.attachEventListeners();
    }

    addMoodSelectorStyles() {
        if (document.getElementById('mood-selector-styles')) return;

        const style = document.createElement('style');
        style.id = 'mood-selector-styles';
        style.textContent = `
            .mood-selector h3 {
                font-size: 16px;
                font-weight: 600;
                color: var(--cosmic-text);
                margin-bottom: 15px;
                text-align: center;
            }
            .mood-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
                gap: 10px;
                max-width: 400px;
                margin: 0 auto;
            }
            .mood-option {
                padding: 12px 8px;
                border-radius: 12px;
                cursor: pointer;
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                text-align: center;
                border: 2px solid transparent;
                position: relative;
                overflow: hidden;
            }
            .mood-option:hover {
                transform: translateY(-2px) scale(1.05);
                box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
            }
            .mood-option.selected {
                border-color: var(--cosmic-glow);
                transform: translateY(-2px) scale(1.1);
                box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3), 0 0 20px var(--cosmic-glow);
            }
            .mood-emoji {
                display: block;
                font-size: 24px;
                margin-bottom: 4px;
            }
            .mood-label {
                display: block;
                font-size: 11px;
                font-weight: 500;
                color: white;
                text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
            }
        `;
        
        document.head.appendChild(style);
    }

    attachEventListeners() {
        const moodOptions = document.querySelectorAll('.mood-option');
        
        moodOptions.forEach(option => {
            option.addEventListener('click', () => {
                const mood = option.dataset.mood;
                this.selectMood(mood);
                
                // Dispatch custom event
                const event = new CustomEvent('moodChanged', {
                    detail: { mood, context: this.emotionalContext[mood] }
                });
                document.dispatchEvent(event);
            });
        });
    }

    selectMood(mood) {
        this.selectedMood = mood;
        this.moodHistory.push({ mood, timestamp: new Date() });
        
        // Update visual selection
        document.querySelectorAll('.mood-option').forEach(option => {
            option.classList.remove('selected');
        });
        
        const selectedOption = document.querySelector(`[data-mood="${mood}"]`);
        if (selectedOption) {
            selectedOption.classList.add('selected');
        }
        
        console.log(`🌊 Mood selected: ${mood}`);
    }

    getCurrentMood() {
        return {
            mood: this.selectedMood,
            context: this.emotionalContext[this.selectedMood],
            history: this.moodHistory
        };
    }

    getTarotAffinity() {
        return this.emotionalContext[this.selectedMood].tarotAffinity;
    }
}

if (typeof window !== 'undefined') {
    window.MoodSelectorIntegration = MoodSelectorIntegration;
}
