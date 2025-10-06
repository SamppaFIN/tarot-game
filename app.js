// 🌟 Main Application Logic for Cosmic Tarot
class CosmicTarotApp {
    constructor() {
        this.currentScreen = 'welcome';
        this.currentQuestion = 0;
        this.quizAnswers = [];
        this.selectedCards = [];
        this.reading = null;
        
        // Initialize components
        this.moonCalendar = new MoonCalendarIntegration();
        this.moodSelector = new MoodSelectorIntegration();
        this.auraRing = new AuraRingIntegration();
        this.tarotCards = new TarotCardsSystem();
        this.aiReading = new AIReadingSystem();
        
        this.questions = [
            {
                question: "How are you feeling when you wake up most days?",
                options: [
                    { text: "😴 Tired and sluggish", value: "tired" },
                    { text: "⚡ Energetic and ready", value: "energetic" },
                    { text: "🌊 Calm and peaceful", value: "calm" },
                    { text: "✨ Inspired and motivated", value: "inspired" }
                ]
            },
            {
                question: "What best describes your current relationship with friends?",
                options: [
                    { text: "🥰 Deeply connected and loved", value: "loved" },
                    { text: "🤔 Curious about new connections", value: "curious" },
                    { text: "😶 Feeling distant or numb", value: "numb" },
                    { text: "🔥 Passionate about deepening bonds", value: "passionate" }
                ]
            },
            {
                question: "Choose an animal that matches your current mood:",
                options: [
                    { text: "🐢 Slow and steady (calm)", value: "calm" },
                    { text: "🦅 Soaring high (inspired)", value: "inspired" },
                    { text: "🐻 Seeking comfort (tired)", value: "tired" },
                    { text: "🐺 Pack energy (energetic)", value: "energetic" }
                ]
            },
            {
                question: "When facing challenges, you typically feel:",
                options: [
                    { text: "😤 Angry and frustrated", value: "angry" },
                    { text: "😰 Anxious and worried", value: "anxious" },
                    { text: "😢 Sad but determined", value: "sad" },
                    { text: "🤔 Curious about solutions", value: "curious" }
                ]
            },
            {
                question: "What energy do you want to bring into your life?",
                options: [
                    { text: "✨ Creative inspiration", value: "inspired" },
                    { text: "🔥 Passionate intensity", value: "passionate" },
                    { text: "🌊 Peaceful flow", value: "calm" },
                    { text: "⚡ Dynamic action", value: "energetic" }
                ]
            }
        ];
        
        this.init();
    }

    init() {
        console.log('🌟 Cosmic Tarot App initializing...');
        
        // Render initial components
        this.moonCalendar.renderMoonCalendar('moon-calendar');
        this.moodSelector.renderMoodSelector('mood-selector');
        this.auraRing.renderAuraRing('aura-ring');
        this.tarotCards.renderCardDeck('card-deck');
        
        // Attach event listeners
        this.attachEventListeners();
        
        console.log('✨ Cosmic Tarot App ready!');
    }

    attachEventListeners() {
        // Welcome screen
        document.getElementById('start-journey').addEventListener('click', () => {
            this.showScreen('quiz');
            this.loadQuestion(0);
        });

        // Quiz navigation
        document.getElementById('next-question').addEventListener('click', () => {
            this.nextQuestion();
        });

        document.getElementById('prev-question').addEventListener('click', () => {
            this.prevQuestion();
        });

        // Card controls
        document.getElementById('shuffle-cards').addEventListener('click', () => {
            this.tarotCards.shuffleDeck();
        });

        document.getElementById('draw-cards').addEventListener('click', () => {
            this.drawCards();
        });

        // Reading actions
        document.getElementById('save-reading').addEventListener('click', () => {
            this.saveReading();
        });

        document.getElementById('share-reading').addEventListener('click', () => {
            this.shareReading();
        });

        document.getElementById('new-reading').addEventListener('click', () => {
            this.startNewReading();
        });

        // Mood change listener
        document.addEventListener('moodChanged', (event) => {
            console.log('🌊 Mood changed:', event.detail);
        });
    }

    showScreen(screenName) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });

        // Show target screen
        const targetScreen = document.getElementById(`${screenName}-screen`);
        if (targetScreen) {
            targetScreen.classList.add('active');
            this.currentScreen = screenName;
        }
    }

    loadQuestion(questionIndex) {
        if (questionIndex < 0 || questionIndex >= this.questions.length) return;

        this.currentQuestion = questionIndex;
        const question = this.questions[questionIndex];
        
        const container = document.getElementById('question-container');
        container.innerHTML = `
            <h2 class="question-title">${question.question}</h2>
            <div class="question-options">
                ${question.options.map(option => `
                    <div class="question-option" data-value="${option.value}">
                        <span class="option-text">${option.text}</span>
                    </div>
                `).join('')}
            </div>
        `;

        // Update progress
        this.updateProgress();
        
        // Update navigation buttons
        this.updateNavigation();

        // Attach option listeners
        this.attachOptionListeners();
    }

    attachOptionListeners() {
        const options = document.querySelectorAll('.question-option');
        options.forEach(option => {
            option.addEventListener('click', () => {
                // Remove previous selection
                options.forEach(opt => opt.classList.remove('selected'));
                
                // Select current option
                option.classList.add('selected');
                
                // Store answer
                this.quizAnswers[this.currentQuestion] = option.dataset.value;
                
                console.log(`📝 Question ${this.currentQuestion + 1} answered: ${option.dataset.value}`);
            });
        });
    }

    nextQuestion() {
        if (this.currentQuestion < this.questions.length - 1) {
            this.loadQuestion(this.currentQuestion + 1);
        } else {
            // Quiz complete, move to card selection
            this.showScreen('card');
        }
    }

    prevQuestion() {
        if (this.currentQuestion > 0) {
            this.loadQuestion(this.currentQuestion - 1);
        }
    }

    updateProgress() {
        const progress = ((this.currentQuestion + 1) / this.questions.length) * 100;
        document.getElementById('progress-fill').style.width = `${progress}%`;
        document.getElementById('progress-text').textContent = `Question ${this.currentQuestion + 1} of ${this.questions.length}`;
    }

    updateNavigation() {
        const prevBtn = document.getElementById('prev-question');
        const nextBtn = document.getElementById('next-question');
        
        prevBtn.disabled = this.currentQuestion === 0;
        
        if (this.currentQuestion === this.questions.length - 1) {
            nextBtn.textContent = 'Complete Quiz →';
        } else {
            nextBtn.textContent = 'Next →';
        }
    }

    drawCards() {
        const drawnCards = this.tarotCards.drawSelectedCards();
        if (!drawnCards) return;

        this.selectedCards = drawnCards;
        
        // Generate reading
        this.generateReading();
        
        // Show reading screen
        setTimeout(() => {
            this.showScreen('reading');
        }, 2000);
    }

    generateReading() {
        const moonPhase = this.moonCalendar.lunarInfluence;
        const mood = this.moodSelector.getCurrentMood();
        const auraData = this.auraRing.getAuraData();
        
        this.reading = this.aiReading.generateReading(
            this.quizAnswers,
            this.selectedCards,
            moonPhase,
            mood.mood,
            auraData
        );

        // Display reading
        this.displayReading();
    }

    displayReading() {
        const summaryContainer = document.getElementById('reading-summary');
        const contentContainer = document.getElementById('reading-content');
        
        if (summaryContainer) {
            summaryContainer.innerHTML = `
                <h3>🌟 Your Cosmic Reading</h3>
                <p>${this.reading.summary}</p>
            `;
        }
        
        if (contentContainer) {
            contentContainer.innerHTML = this.aiReading.formatReadingForDisplay(this.reading);
        }
    }

    saveReading() {
        if (!this.reading) return;

        const readingData = {
            timestamp: new Date().toISOString(),
            reading: this.reading,
            quizAnswers: this.quizAnswers,
            selectedCards: this.selectedCards.map(card => card.name),
            moonPhase: this.moonCalendar.lunarInfluence.name,
            mood: this.moodSelector.getCurrentMood().mood
        };

        // Save to localStorage
        const savedReadings = JSON.parse(localStorage.getItem('cosmic-tarot-readings') || '[]');
        savedReadings.push(readingData);
        localStorage.setItem('cosmic-tarot-readings', JSON.stringify(savedReadings));

        // Show confirmation
        alert('🌟 Your reading has been saved! You can access it anytime from your browser\'s local storage.');
        
        console.log('💾 Reading saved:', readingData);
    }

    shareReading() {
        if (!this.reading) return;

        const shareText = `🌟 My Cosmic Tarot Reading 🌟\n\n${this.reading.summary}\n\nCards drawn: ${this.selectedCards.map(card => card.name).join(', ')}\n\n${this.reading.overallGuidance}\n\n#CosmicTarot #TarotReading #SpiritualGuidance`;
        
        if (navigator.share) {
            navigator.share({
                title: 'My Cosmic Tarot Reading',
                text: shareText
            });
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(shareText).then(() => {
                alert('🌟 Reading copied to clipboard! You can now share it anywhere.');
            });
        }
    }

    startNewReading() {
        // Reset all data
        this.currentQuestion = 0;
        this.quizAnswers = [];
        this.selectedCards = [];
        this.reading = null;
        
        // Reset components
        this.tarotCards.resetSelection();
        this.moodSelector.selectMood('undefined');
        
        // Show welcome screen
        this.showScreen('welcome');
        
        console.log('🔄 Starting new reading...');
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.cosmicTarotApp = new CosmicTarotApp();
});
