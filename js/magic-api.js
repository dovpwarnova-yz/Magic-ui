// Magic UI Runtime API
window.MagicUI = {
    version: '1.0.0',
    animationsEnabled: true,
    
    init() {
        this.autoSelector = new AutoSelector();
        this.scrollControl = new ScrollControl();
        this.loadTheme();
        this.setupReducedMotionSupport();
    },

    setTheme(themeName) {
        const validThemes = ['default', 'neon', 'light-gray'];
        
        if (!validThemes.includes(themeName)) {
            console.warn(`MagicUI: Theme "${themeName}" not found. Using default.`);
            themeName = 'default';
        }

        document.documentElement.setAttribute('data-theme', themeName);
        localStorage.setItem('magic-ui-theme', themeName);
        
        this.dispatchEvent('themechange', { theme: themeName });
    },

    toggleAnimations(enabled) {
        this.animationsEnabled = enabled;
        
        if (enabled) {
            document.documentElement.style.removeProperty('--transition-base');
            document.documentElement.style.removeProperty('--transition-medium');
            document.documentElement.style.removeProperty('--transition-slow');
        } else {
            document.documentElement.style.setProperty('--transition-base', '0s');
            document.documentElement.style.setProperty('--transition-medium', '0s');
            document.documentElement.style.setProperty('--transition-slow', '0s');
        }
        
        this.dispatchEvent('animationschange', { enabled });
    },

    updateRoot(varName, value) {
        const allowedVars = [
            '--white', '--black', '--orange', '--neon-green', 
            '--gray', '--light-gray', '--font-primary', 
            '--border-radius', '--border-radius-lg', '--border-radius-xl'
        ];

        if (!allowedVars.includes(varName)) {
            console.warn(`MagicUI: Variable "${varName}" is not allowed for modification.`);
            return false;
        }

        document.documentElement.style.setProperty(varName, value);
        this.dispatchEvent('variablechange', { variable: varName, value });
        return true;
    },

    loadTheme() {
        const savedTheme = localStorage.getItem('magic-ui-theme');
        if (savedTheme) {
            this.setTheme(savedTheme);
        }
    },

    setupReducedMotionSupport() {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        
        const handleReduceMotion = (event) => {
            this.toggleAnimations(!event.matches);
        };

        mediaQuery.addEventListener('change', handleReduceMotion);
        handleReduceMotion(mediaQuery);
    },

    rebuild() {
        if (this.autoSelector) {
            this.autoSelector.refresh();
        }
    },

    version() {
        return this.version;
    },

    dispatchEvent(name, detail) {
        window.dispatchEvent(new CustomEvent(`magicui:${name}`, { detail }));
    }
};

// Auto-initialize on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.MagicUI.init();
    });
} else {
    window.MagicUI.init();
}
