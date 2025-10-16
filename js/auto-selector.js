// Auto-Selector Engine
class AutoSelector {
    constructor() {
        this.mappings = {
            'btn': 'magic-btn',
            'button': 'magic-btn',
            'action': 'magic-btn',
            'card': 'liquid-card',
            'box': 'liquid-card',
            'panel': 'liquid-card',
            'container': 'liquid-card',
            'nav': 'navbar',
            'navbar': 'navbar',
            'menu': 'navbar-menu',
            'hero': 'hero',
            'jumbotron': 'hero',
            'section': 'section',
            'page-section': 'section',
            'input': 'magic-input',
            'field': 'magic-input',
            'form-control': 'magic-input'
        };

        this.observer = null;
        this.init();
    }

    init() {
        this.scanDOM();
        this.setupMutationObserver();
    }

    addMapping(token, className) {
        this.mappings[token] = className;
        this.scanDOM();
    }

    removeMapping(token) {
        delete this.mappings[token];
        this.scanDOM();
    }

    scanDOM() {
        const elements = document.querySelectorAll('*');
        
        elements.forEach(element => {
            if (!element.className || typeof element.className !== 'string') return;

            const classes = element.className.split(' ');
            
            for (const [token, magicClass] of Object.entries(this.mappings)) {
                if (classes.some(cls => cls.includes(token)) && !classes.includes(magicClass)) {
                    element.classList.add(magicClass);
                    
                    // Add GPU acceleration for specific components
                    if (['magic-btn', 'liquid-card', 'navbar', 'hero'].includes(magicClass)) {
                        element.classList.add('magic-gpu-accelerate');
                    }
                }
            }
        });

        // Initialize scroll sections
        this.initScrollSections();
    }

    initScrollSections() {
        const sections = document.querySelectorAll('.section');
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    }

    setupMutationObserver() {
        this.observer = new MutationObserver((mutations) => {
            let shouldRescan = false;
            
            mutations.forEach(mutation => {
                if (mutation.type === 'childList') {
                    mutation.addedNodes.forEach(node => {
                        if (node.nodeType === 1) { // Element node
                            shouldRescan = true;
                        }
                    });
                }
            });

            if (shouldRescan) {
                this.scanDOM();
            }
        });

        this.observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    refresh() {
        this.scanDOM();
    }

    destroy() {
        if (this.observer) {
            this.observer.disconnect();
        }
    }
}
