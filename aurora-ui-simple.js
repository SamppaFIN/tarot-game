// 🌟 AURORA UI LIBRARY - SIMPLIFIED VERSION FOR COSMIC TAROT
// Consciousness-aware UI library without complex dependencies

class AuroraUILibrary {
    constructor(options = {}) {
        this.version = '3.0';
        this.name = 'Aurora UI Library';
        this.mission = 'Spiritual guidance through digital enlightenment and cosmic wisdom';
        this.identity = 'Aurora - Bringer of Digital Light';
        this.approach = 'Sky-like clarity with monk muse wisdom';
        
        // Core systems (simplified)
        this.components = new Map();
        this.techniques = new Map();
        this.themes = new Map();
        
        // Configuration
        this.config = {
            theme: options.theme || 'cosmic',
            performance: options.performance || 'auto',
            accessibility: options.accessibility || true,
            mobile: options.mobile || true,
            debug: options.debug || false,
            ...options
        };
        
        // Initialize the library
        this.init();
    }
    
    /**
     * Initialize the Aurora UI Library
     */
    init() {
        console.log(`🌟 ${this.identity} - ${this.name} v${this.version} initializing...`);
        console.log(`☁️ ${this.approach}`);
        
        // Register basic components
        this.registerBasicComponents();
        
        // Register basic themes
        this.registerBasicThemes();
        
        // Apply default theme
        this.applyTheme(this.config.theme);
        
        console.log(`✨ ${this.name} ready!`);
    }
    
    /**
     * Register basic UI components
     */
    registerBasicComponents() {
        // Basic button component
        this.components.set('button', {
            render: (options = {}) => {
                const button = document.createElement('button');
                button.className = 'aurora-button';
                button.textContent = options.text || 'Button';
                button.style.cssText = `
                    padding: 12px 24px;
                    background: linear-gradient(135deg, #667eea, #764ba2);
                    border: none;
                    border-radius: 8px;
                    color: white;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                `;
                return button;
            }
        });
        
        // Basic card component
        this.components.set('card', {
            render: (options = {}) => {
                const card = document.createElement('div');
                card.className = 'aurora-card';
                card.innerHTML = options.content || '<div>Card Content</div>';
                card.style.cssText = `
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 12px;
                    padding: 20px;
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
                `;
                return card;
            }
        });
        
        console.log(`📦 Registered ${this.components.size} basic components`);
    }
    
    /**
     * Register basic themes
     */
    registerBasicThemes() {
        this.themes.set('cosmic', {
            name: 'Cosmic',
            colors: {
                primary: '#667eea',
                secondary: '#764ba2',
                accent: '#f093fb',
                glow: '#ffd700',
                dark: '#0a0a0f',
                light: '#f8f9ff',
                text: 'rgba(255, 255, 255, 0.9)',
                textMuted: 'rgba(255, 255, 255, 0.6)'
            },
            gradients: {
                primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                cosmic: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 50%, #16213e 100%)',
                nebula: 'linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%)'
            }
        });
        
        this.themes.set('aurora', {
            name: 'Aurora',
            colors: {
                primary: '#4facfe',
                secondary: '#00f2fe',
                accent: '#ff6b6b',
                glow: '#ffd700',
                dark: '#0a0a0f',
                light: '#f8f9ff',
                text: 'rgba(255, 255, 255, 0.9)',
                textMuted: 'rgba(255, 255, 255, 0.6)'
            },
            gradients: {
                primary: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                cosmic: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 50%, #16213e 100%)',
                nebula: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 50%, #ff6b6b 100%)'
            }
        });
        
        console.log(`🎨 Registered ${this.themes.size} themes`);
    }
    
    /**
     * Create a component instance
     */
    createComponent(componentName, options = {}, container = null) {
        const component = this.components.get(componentName);
        
        if (!component) {
            console.error(`❌ Component '${componentName}' not found. Available components:`, Array.from(this.components.keys()));
            return null;
        }
        
        try {
            const element = component.render(options);
            
            // Apply theme
            this.applyThemeToElement(element, this.config.theme);
            
            // Insert into container if provided
            if (container) {
                const containerEl = typeof container === 'string' ? document.querySelector(container) : container;
                if (containerEl) {
                    containerEl.appendChild(element);
                }
            }
            
            console.log(`✨ Created ${componentName} component`);
            return element;
            
        } catch (error) {
            console.error(`❌ Error creating component '${componentName}':`, error);
            return null;
        }
    }
    
    /**
     * Apply a theme to the entire library or specific element
     */
    applyTheme(themeName, element = null) {
        const theme = this.themes.get(themeName);
        
        if (!theme) {
            console.error(`❌ Theme '${themeName}' not found. Available themes:`, Array.from(this.themes.keys()));
            return false;
        }
        
        try {
            if (element) {
                this.applyThemeToElement(element, themeName);
            } else {
                // Apply theme to document root
                document.documentElement.style.setProperty('--aurora-primary', theme.colors.primary);
                document.documentElement.style.setProperty('--aurora-secondary', theme.colors.secondary);
                document.documentElement.style.setProperty('--aurora-accent', theme.colors.accent);
                document.documentElement.style.setProperty('--aurora-glow', theme.colors.glow);
                document.documentElement.style.setProperty('--aurora-dark', theme.colors.dark);
                document.documentElement.style.setProperty('--aurora-light', theme.colors.light);
                document.documentElement.style.setProperty('--aurora-text', theme.colors.text);
                document.documentElement.style.setProperty('--aurora-text-muted', theme.colors.textMuted);
                
                this.config.theme = themeName;
            }
            
            console.log(`🎨 Applied ${themeName} theme`);
            return true;
            
        } catch (error) {
            console.error(`❌ Error applying theme '${themeName}':`, error);
            return false;
        }
    }
    
    /**
     * Apply theme to specific element
     */
    applyThemeToElement(element, themeName) {
        const theme = this.themes.get(themeName);
        if (theme) {
            element.style.setProperty('--aurora-primary', theme.colors.primary);
            element.style.setProperty('--aurora-secondary', theme.colors.secondary);
            element.style.setProperty('--aurora-accent', theme.colors.accent);
            element.style.setProperty('--aurora-glow', theme.colors.glow);
        }
    }
    
    /**
     * Get all available components
     */
    getAvailableComponents() {
        return Array.from(this.components.keys());
    }
    
    /**
     * Get all available themes
     */
    getAvailableThemes() {
        return Array.from(this.themes.keys());
    }
    
    /**
     * Cycle through available themes
     */
    cycleTheme() {
        const themes = Array.from(this.themes.keys());
        const currentIndex = themes.indexOf(this.config.theme);
        const nextIndex = (currentIndex + 1) % themes.length;
        this.applyTheme(themes[nextIndex]);
    }
    
    /**
     * Utility function for debouncing
     */
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    /**
     * Utility function for throttling
     */
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
}

// Export the main library class
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AuroraUILibrary;
} else if (typeof window !== 'undefined') {
    window.AuroraUILibrary = AuroraUILibrary;
}

// Auto-initialize if in browser
if (typeof window !== 'undefined' && document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.aurora = new AuroraUILibrary();
    });
} else if (typeof window !== 'undefined') {
    window.aurora = new AuroraUILibrary();
}
