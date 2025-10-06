// 🔮 Tarot Cards System for Cosmic Tarot
class TarotCardsSystem {
    constructor() {
        this.deck = this.initializeDeck();
        this.selectedCards = [];
        this.isShuffled = false;
    }

    initializeDeck() {
        return [
            { id: 0, name: 'The Fool', symbol: '🃏', element: 'Air', meaning: 'New beginnings, innocence, spontaneity' },
            { id: 1, name: 'The Magician', symbol: '🎩', element: 'Fire', meaning: 'Manifestation, willpower, skill' },
            { id: 2, name: 'The High Priestess', symbol: '🌙', element: 'Water', meaning: 'Intuition, mystery, subconscious' },
            { id: 3, name: 'The Empress', symbol: '👑', element: 'Earth', meaning: 'Fertility, abundance, nature' },
            { id: 4, name: 'The Emperor', symbol: '🏛️', element: 'Fire', meaning: 'Authority, structure, leadership' },
            { id: 5, name: 'The Hierophant', symbol: '⛪', element: 'Earth', meaning: 'Tradition, spirituality, guidance' },
            { id: 6, name: 'The Lovers', symbol: '💕', element: 'Air', meaning: 'Love, harmony, choices' },
            { id: 7, name: 'The Chariot', symbol: '🏎️', element: 'Water', meaning: 'Determination, control, victory' },
            { id: 8, name: 'Strength', symbol: '💪', element: 'Fire', meaning: 'Courage, inner strength, patience' },
            { id: 9, name: 'The Hermit', symbol: '🔦', element: 'Earth', meaning: 'Soul-searching, guidance, wisdom' },
            { id: 10, name: 'Wheel of Fortune', symbol: '🎡', element: 'Fire', meaning: 'Change, cycles, destiny' },
            { id: 11, name: 'Justice', symbol: '⚖️', element: 'Air', meaning: 'Fairness, truth, balance' },
            { id: 12, name: 'The Hanged Man', symbol: '🪝', element: 'Water', meaning: 'Sacrifice, letting go, new perspective' },
            { id: 13, name: 'Death', symbol: '💀', element: 'Water', meaning: 'Transformation, endings, rebirth' },
            { id: 14, name: 'Temperance', symbol: '🍶', element: 'Fire', meaning: 'Balance, moderation, harmony' },
            { id: 15, name: 'The Devil', symbol: '😈', element: 'Earth', meaning: 'Temptation, bondage, materialism' },
            { id: 16, name: 'The Tower', symbol: '🗼', element: 'Fire', meaning: 'Sudden change, revelation, awakening' },
            { id: 17, name: 'The Star', symbol: '⭐', element: 'Air', meaning: 'Hope, inspiration, guidance' },
            { id: 18, name: 'The Moon', symbol: '🌙', element: 'Water', meaning: 'Illusion, intuition, subconscious' },
            { id: 19, name: 'The Sun', symbol: '☀️', element: 'Fire', meaning: 'Joy, success, vitality' },
            { id: 20, name: 'Judgement', symbol: '📯', element: 'Fire', meaning: 'Rebirth, absolution, awakening' },
            { id: 21, name: 'The World', symbol: '🌍', element: 'Earth', meaning: 'Completion, achievement, fulfillment' }
        ];
    }

    renderCardDeck(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = `
            <div class="card-deck">
                ${this.deck.map(card => `
                    <div class="tarot-card" data-card-id="${card.id}">
                        <div class="card-back">
                            <span>🔮</span>
                        </div>
                        <div class="card-front">
                            <div class="card-symbol">${card.symbol}</div>
                            <div class="card-name">${card.name}</div>
                            <div class="card-element">${card.element}</div>
                            <div class="card-meaning">${card.meaning}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;

        this.attachCardEventListeners();
    }

    attachCardEventListeners() {
        const cards = document.querySelectorAll('.tarot-card');
        
        cards.forEach(card => {
            card.addEventListener('click', () => {
                const cardId = parseInt(card.dataset.cardId);
                this.toggleCardSelection(cardId);
            });
        });
    }

    toggleCardSelection(cardId) {
        const cardIndex = this.selectedCards.indexOf(cardId);
        
        if (cardIndex > -1) {
            // Deselect card
            this.selectedCards.splice(cardIndex, 1);
            document.querySelector(`[data-card-id="${cardId}"]`).classList.remove('selected');
        } else {
            // Select card (max 3)
            if (this.selectedCards.length < 3) {
                this.selectedCards.push(cardId);
                document.querySelector(`[data-card-id="${cardId}"]`).classList.add('selected');
            }
        }
        
        console.log(`🔮 Selected cards: ${this.selectedCards.length}/3`);
    }

    shuffleDeck() {
        for (let i = this.deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.deck[i], this.deck[j]] = [this.deck[j], this.deck[i]];
        }
        
        this.isShuffled = true;
        this.renderCardDeck('card-deck');
        
        // Add shuffle animation
        const cards = document.querySelectorAll('.tarot-card');
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
            card.classList.add('shuffle-animation');
        });
        
        setTimeout(() => {
            cards.forEach(card => card.classList.remove('shuffle-animation'));
        }, 2000);
        
        console.log('🔮 Deck shuffled!');
    }

    drawSelectedCards() {
        if (this.selectedCards.length === 0) {
            alert('Please select 1-3 cards before drawing!');
            return;
        }

        const drawnCards = this.selectedCards.map(cardId => 
            this.deck.find(card => card.id === cardId)
        );

        // Flip selected cards
        this.selectedCards.forEach(cardId => {
            const cardElement = document.querySelector(`[data-card-id="${cardId}"]`);
            cardElement.classList.add('flipped');
        });

        console.log('🔮 Cards drawn:', drawnCards);
        return drawnCards;
    }

    getSelectedCards() {
        return this.selectedCards.map(cardId => 
            this.deck.find(card => card.id === cardId)
        );
    }

    resetSelection() {
        this.selectedCards = [];
        document.querySelectorAll('.tarot-card').forEach(card => {
            card.classList.remove('selected', 'flipped');
        });
    }
}

if (typeof window !== 'undefined') {
    window.TarotCardsSystem = TarotCardsSystem;
}
