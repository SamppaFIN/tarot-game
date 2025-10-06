// 🧠 AI Reading System for Cosmic Tarot
class AIReadingSystem {
    constructor() {
        this.readingTemplates = this.initializeReadingTemplates();
    }

    initializeReadingTemplates() {
        return {
            energetic: {
                themes: ['action', 'manifestation', 'power'],
                guidance: 'Your high energy is calling for action and manifestation.',
                affirmations: ['I channel my energy into positive action', 'I manifest my desires with confidence']
            },
            calm: {
                themes: ['wisdom', 'peace', 'balance'],
                guidance: 'Your calm state brings wisdom and inner peace.',
                affirmations: ['I am centered and at peace', 'Wisdom flows through me naturally']
            },
            inspired: {
                themes: ['creativity', 'guidance', 'vision'],
                guidance: 'Your inspiration is a gift from the universe.',
                affirmations: ['I am a channel for divine creativity', 'My vision guides my path']
            },
            sad: {
                themes: ['healing', 'transformation', 'growth'],
                guidance: 'Your sadness is a sign of deep healing and transformation.',
                affirmations: ['I honor my emotions as teachers', 'I am healing and growing stronger']
            },
            anxious: {
                themes: ['grounding', 'stability', 'trust'],
                guidance: 'Your anxiety calls for grounding and trust in the process.',
                affirmations: ['I am safe and grounded', 'I trust in divine timing']
            },
            loved: {
                themes: ['connection', 'harmony', 'joy'],
                guidance: 'You are surrounded by love and positive energy.',
                affirmations: ['I am loved and worthy of love', 'Love flows through me to others']
            }
        };
    }

    generateReading(quizAnswers, selectedCards, moonPhase, mood, auraData) {
        const reading = {
            summary: this.generateSummary(selectedCards, mood, moonPhase),
            cards: this.generateCardReadings(selectedCards, quizAnswers, mood),
            overallGuidance: this.generateOverallGuidance(quizAnswers, mood, moonPhase),
            moonWisdom: this.generateMoonWisdom(moonPhase, mood),
            nextSteps: this.generateNextSteps(quizAnswers, mood, auraData),
            affirmations: this.generateAffirmations(mood, selectedCards)
        };

        return reading;
    }

    generateSummary(selectedCards, mood, moonPhase) {
        const cardNames = selectedCards.map(card => card.name).join(', ');
        const moodTemplate = this.readingTemplates[mood] || this.readingTemplates.calm;
        
        return `Under the ${moonPhase.name} moon, your ${mood} energy has drawn ${selectedCards.length} card${selectedCards.length > 1 ? 's' : ''}: ${cardNames}. ${moodTemplate.guidance}`;
    }

    generateCardReadings(selectedCards, quizAnswers, mood) {
        return selectedCards.map(card => {
            const personalizedMeaning = this.personalizeCardMeaning(card, quizAnswers, mood);
            
            return {
                name: card.name,
                symbol: card.symbol,
                element: card.element,
                traditionalMeaning: card.meaning,
                personalizedReading: personalizedMeaning,
                guidance: this.generateCardGuidance(card, mood)
            };
        });
    }

    personalizeCardMeaning(card, quizAnswers, mood) {
        const moodContext = this.readingTemplates[mood] || this.readingTemplates.calm;
        const themes = moodContext.themes;
        
        // Simple AI-like personalization based on quiz answers and mood
        const personalizations = {
            'The Fool': `Your ${mood} energy is perfect for embracing new beginnings. The Fool encourages you to trust your instincts and take that leap of faith you've been considering.`,
            'The Magician': `Your current ${mood} state gives you the power to manifest your desires. The Magician reminds you that you have all the tools you need within you.`,
            'The High Priestess': `Your ${mood} energy is calling you to trust your intuition. The High Priestess invites you to listen to your inner voice and explore your subconscious wisdom.`,
            'The Empress': `Your ${mood} state is nurturing creative energy. The Empress encourages you to embrace abundance and fertility in all areas of your life.`,
            'The Emperor': `Your ${mood} energy calls for structure and authority. The Emperor reminds you to take charge of your life with confidence and discipline.`,
            'The Hierophant': `Your ${mood} state seeks spiritual guidance. The Hierophant encourages you to seek wisdom from traditional sources and spiritual teachers.`,
            'The Lovers': `Your ${mood} energy is calling for harmony and connection. The Lovers remind you to choose love in all your relationships and decisions.`,
            'The Chariot': `Your ${mood} state gives you the determination to succeed. The Chariot encourages you to stay focused on your goals and overcome obstacles.`,
            'Strength': `Your ${mood} energy reveals inner courage. Strength reminds you that true power comes from within and encourages patience with yourself.`,
            'The Hermit': `Your ${mood} state calls for introspection. The Hermit invites you to seek inner wisdom and guidance through quiet reflection.`,
            'Wheel of Fortune': `Your ${mood} energy is part of life's natural cycles. The Wheel of Fortune reminds you that change is constant and brings new opportunities.`,
            'Justice': `Your ${mood} state seeks balance and fairness. Justice encourages you to make decisions based on truth and fairness.`,
            'The Hanged Man': `Your ${mood} energy calls for surrender and new perspectives. The Hanged Man invites you to let go of control and see things differently.`,
            'Death': `Your ${mood} state is undergoing transformation. Death reminds you that endings make way for new beginnings and personal growth.`,
            'Temperance': `Your ${mood} energy seeks balance and moderation. Temperance encourages you to find harmony between different aspects of your life.`,
            'The Devil': `Your ${mood} state may be facing temptations or limitations. The Devil reminds you to break free from self-imposed restrictions.`,
            'The Tower': `Your ${mood} energy is experiencing sudden change. The Tower brings revelation and the opportunity to rebuild on stronger foundations.`,
            'The Star': `Your ${mood} state brings hope and inspiration. The Star reminds you to have faith in the future and trust in divine guidance.`,
            'The Moon': `Your ${mood} energy is influenced by illusion and intuition. The Moon encourages you to trust your instincts while staying grounded.`,
            'The Sun': `Your ${mood} state brings joy and success. The Sun reminds you to celebrate your achievements and embrace positivity.`,
            'Judgement': `Your ${mood} energy is calling for rebirth and absolution. Judgement invites you to forgive yourself and others, embracing new beginnings.`,
            'The World': `Your ${mood} state represents completion and achievement. The World celebrates your journey and the fulfillment of your goals.`
        };

        return personalizations[card.name] || `${card.name} appears in your reading with special significance for your current ${mood} state. ${card.meaning}`;
    }

    generateCardGuidance(card, mood) {
        const guidance = {
            'The Fool': 'Take inspired action on new opportunities.',
            'The Magician': 'Use your skills and willpower to manifest your goals.',
            'The High Priestess': 'Trust your intuition and explore your inner wisdom.',
            'The Empress': 'Nurture your creative projects and relationships.',
            'The Emperor': 'Take charge and create structure in your life.',
            'The Hierophant': 'Seek guidance from mentors or spiritual teachers.',
            'The Lovers': 'Choose love and harmony in all your relationships.',
            'The Chariot': 'Stay focused and determined on your path.',
            'Strength': 'Draw on your inner courage and be patient with yourself.',
            'The Hermit': 'Spend time in quiet reflection and self-discovery.',
            'Wheel of Fortune': 'Embrace change and trust in life\'s cycles.',
            'Justice': 'Make fair decisions and seek balance in all things.',
            'The Hanged Man': 'Let go of control and see things from a new angle.',
            'Death': 'Embrace transformation and let go of what no longer serves.',
            'Temperance': 'Find balance and moderation in all areas of life.',
            'The Devil': 'Break free from limiting beliefs and patterns.',
            'The Tower': 'Embrace sudden change as an opportunity for growth.',
            'The Star': 'Hold onto hope and trust in divine guidance.',
            'The Moon': 'Trust your intuition while staying grounded.',
            'The Sun': 'Celebrate your achievements and embrace joy.',
            'Judgement': 'Forgive yourself and others, embrace renewal.',
            'The World': 'Celebrate your completion and prepare for new cycles.'
        };

        return guidance[card.name] || 'Trust in the wisdom this card brings to your journey.';
    }

    generateOverallGuidance(quizAnswers, mood, moonPhase) {
        const moodTemplate = this.readingTemplates[mood] || this.readingTemplates.calm;
        
        return `Your emotional journey reveals a ${mood} state that is perfectly aligned with the ${moonPhase.name} energy. ${moodTemplate.guidance} The universe is supporting your growth and transformation through this sacred moment of reflection.`;
    }

    generateMoonWisdom(moonPhase, mood) {
        const moonGuidance = {
            'New Moon': 'This is a time for setting intentions and planting seeds for the future.',
            'Waxing Crescent': 'Focus on growth and taking inspired action toward your goals.',
            'First Quarter': 'Make decisions and take action on your path forward.',
            'Waxing Gibbous': 'Refine your approach and stay committed to your vision.',
            'Full Moon': 'Harness peak energy for manifestation and celebration.',
            'Waning Gibbous': 'Share your wisdom and express gratitude for your journey.',
            'Last Quarter': 'Release what no longer serves you and forgive.',
            'Waning Crescent': 'Rest, reflect, and prepare for renewal and new beginnings.'
        };

        return moonGuidance[moonPhase.name] || 'The lunar energy supports your current emotional state and spiritual growth.';
    }

    generateNextSteps(quizAnswers, mood, auraData) {
        const steps = [
            'Take time each day to check in with your emotional state',
            'Practice gratitude for the insights this reading has provided',
            'Trust your intuition as you move forward on your path',
            'Stay open to signs and synchronicities from the universe',
            'Honor your emotions as valuable guidance from your soul'
        ];

        return steps;
    }

    generateAffirmations(mood, selectedCards) {
        const moodTemplate = this.readingTemplates[mood] || this.readingTemplates.calm;
        const cardAffirmations = selectedCards.map(card => {
            const affirmations = {
                'The Fool': 'I trust in new beginnings and embrace the unknown with joy.',
                'The Magician': 'I have the power to manifest my dreams into reality.',
                'The High Priestess': 'I trust my intuition and inner wisdom completely.',
                'The Empress': 'I am abundant and creative in all areas of my life.',
                'The Emperor': 'I lead with confidence and create structure that serves me.',
                'The Hierophant': 'I seek wisdom and guidance from spiritual sources.',
                'The Lovers': 'I choose love and harmony in all my relationships.',
                'The Chariot': 'I am determined and focused on achieving my goals.',
                'Strength': 'I am strong, courageous, and patient with myself.',
                'The Hermit': 'I find wisdom through quiet reflection and inner guidance.',
                'Wheel of Fortune': 'I embrace change and trust in life\'s natural cycles.',
                'Justice': 'I make decisions based on truth, fairness, and balance.',
                'The Hanged Man': 'I surrender control and see things from new perspectives.',
                'Death': 'I embrace transformation and welcome new beginnings.',
                'Temperance': 'I find balance and harmony in all aspects of my life.',
                'The Devil': 'I break free from limiting beliefs and patterns.',
                'The Tower': 'I welcome sudden change as an opportunity for growth.',
                'The Star': 'I have hope and trust in divine guidance.',
                'The Moon': 'I trust my intuition while staying grounded.',
                'The Sun': 'I celebrate my achievements and embrace joy.',
                'Judgement': 'I forgive myself and others, embracing renewal.',
                'The World': 'I celebrate my completion and prepare for new cycles.'
            };
            return affirmations[card.name] || 'I trust in the wisdom this card brings to my journey.';
        });

        return [...moodTemplate.affirmations, ...cardAffirmations];
    }

    formatReadingForDisplay(reading) {
        let formattedReading = `
            <div class="reading-summary">
                <h3>🌟 Reading Summary</h3>
                <p>${reading.summary}</p>
            </div>
            
            <div class="card-readings">
                <h3>🔮 Card Interpretations</h3>
                ${reading.cards.map(card => `
                    <div class="card-reading">
                        <h4>${card.symbol} ${card.name}</h4>
                        <p class="card-element">Element: ${card.element}</p>
                        <p class="personalized-reading">${card.personalizedReading}</p>
                        <p class="card-guidance"><strong>Guidance:</strong> ${card.guidance}</p>
                    </div>
                `).join('')}
            </div>
            
            <div class="overall-guidance">
                <h3>✨ Overall Guidance</h3>
                <p>${reading.overallGuidance}</p>
            </div>
            
            <div class="moon-wisdom">
                <h3>🌙 Lunar Wisdom</h3>
                <p>${reading.moonWisdom}</p>
            </div>
            
            <div class="next-steps">
                <h3>🛤️ Next Steps</h3>
                <ul>
                    ${reading.nextSteps.map(step => `<li>${step}</li>`).join('')}
                </ul>
            </div>
            
            <div class="affirmations">
                <h3>💫 Affirmations</h3>
                <div class="affirmation-grid">
                    ${reading.affirmations.map(affirmation => `
                        <div class="affirmation">${affirmation}</div>
                    `).join('')}
                </div>
            </div>
        `;

        return formattedReading;
    }
}

if (typeof window !== 'undefined') {
    window.AIReadingSystem = AIReadingSystem;
}
