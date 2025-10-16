// Optimized Scroll Control with rAF
class ScrollControl {
    constructor() {
        this.lastScrollY = window.scrollY;
        this.ticking = false;
        this.navbar = document.querySelector('.navbar');
        this.scrollThreshold = 100;
        this.enabled = true;
        
        this.init();
    }

    init() {
        if (this.navbar && this.enabled) {
            window.addEventListener('scroll', this.handleScroll.bind(this), { passive: true });
        }
    }

    handleScroll() {
        if (!this.ticking) {
            requestAnimationFrame(() => {
                const currentScrollY = window.scrollY;
                const scrollDelta = currentScrollY - this.lastScrollY;
                
                if (this.shouldReduceMotion()) {
                    this.handleReducedMotion(currentScrollY);
                } else {
                    this.handleNormalMotion(currentScrollY, scrollDelta);
                }
                
                this.lastScrollY = currentScrollY;
                this.ticking = false;
            });
            this.ticking = true;
        }
    }

    shouldReduceMotion() {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches || 
               !window.MagicUI || 
               window.MagicUI.animationsEnabled === false;
    }

    handleNormalMotion(currentScrollY, scrollDelta) {
        if (currentScrollY <= 50) {
            // At top of page
            this.navbar.classList.remove('hidden');
            this.navbar.classList.add('visible');
        } else if (scrollDelta > 5 && currentScrollY > this.scrollThreshold) {
            // Scrolling down
            this.navbar.classList.remove('visible');
            this.navbar.classList.add('hidden');
        } else if (scrollDelta < -5) {
            // Scrolling up
            this.navbar.classList.remove('hidden');
            this.navbar.classList.add('visible');
        }
    }

    handleReducedMotion(currentScrollY) {
        if (currentScrollY <= 50) {
            this.navbar.classList.remove('hidden');
        } else {
            this.navbar.classList.add('hidden');
        }
    }

    destroy() {
        window.removeEventListener('scroll', this.handleScroll.bind(this));
    }
}
