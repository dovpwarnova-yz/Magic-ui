// Magic Button Component
class MagicButton extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  static get observedAttributes() {
    return ['variant', 'size', 'disabled'];
  }

  connectedCallback() {
    this.render();
    this.setupAnimations();
  }

  render() {
    const variant = this.getAttribute('variant') || 'primary';
    const size = this.getAttribute('size') || 'medium';
    const disabled = this.hasAttribute('disabled');

    this.shadowRoot.innerHTML = `
      <style>
        ${this.getStyles()}
      </style>
      <button class="magic-button ${variant} ${size}" ?disabled="${disabled}">
        <span class="pulse-effect"></span>
        <span class="content"><slot></slot></span>
      </button>
    `;
  }

  getStyles() {
    return `
      .magic-button {
        position: relative;
        border: none;
        border-radius: var(--magic-radius-medium);
        font-family: var(--magic-font-family-sans);
        font-weight: var(--magic-font-weight-semibold);
        cursor: pointer;
        transition: all var(--magic-motion-duration-normal) var(--magic-motion-easing-magic);
        overflow: hidden;
        outline: none;
      }

      .magic-button:focus-visible {
        box-shadow: 0 0 0 3px var(--magic-primary-200);
      }

      .magic-button.primary {
        background: linear-gradient(135deg, var(--magic-primary-500), var(--magic-primary-600));
        color: white;
        box-shadow: 0 4px 14px 0 rgba(14, 165, 233, 0.3);
      }

      .magic-button.primary:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(14, 165, 233, 0.4);
      }

      .magic-button.primary:active:not(:disabled) {
        transform: translateY(0);
      }

      .pulse-effect {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: translate(-50%, -50%);
        transition: all 0.6s ease-out;
      }

      .magic-button:active:not(:disabled) .pulse-effect {
        width: 100px;
        height: 100px;
        opacity: 0;
      }

      .magic-button.medium {
        padding: 12px 24px;
        font-size: 16px;
      }

      .magic-button:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none !important;
      }
    `;
  }

  setupAnimations() {
    const button = this.shadowRoot.querySelector('.magic-button');
    
    button.addEventListener('click', (e) => {
      if (!this.hasAttribute('disabled')) {
        this.animatePress();
      }
    });
  }

  animatePress() {
    const pulse = this.shadowRoot.querySelector('.pulse-effect');
    pulse.style.transition = 'none';
    pulse.style.width = '0';
    pulse.style.height = '0';
    pulse.style.opacity = '1';

    setTimeout(() => {
      pulse.style.transition = 'all 0.6s ease-out';
      pulse.style.width = '100px';
      pulse.style.height = '100px';
      pulse.style.opacity = '0';
    }, 10);
  }
}

// Magic Card Component
class MagicCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
    this.setupHoverEffects();
  }

  render() {
    const elevation = this.getAttribute('elevation') || '1';

    this.shadowRoot.innerHTML = `
      <style>
        ${this.getStyles()}
      </style>
      <div class="magic-card elevation-${elevation}">
        <slot></slot>
      </div>
    `;
  }

  getStyles() {
    return `
      .magic-card {
        background: white;
        border-radius: var(--magic-radius-large);
        transition: all var(--magic-motion-duration-normal) var(--magic-motion-easing-magic);
        position: relative;
      }

      .magic-card::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        border-radius: var(--magic-radius-large);
        padding: 1px;
        background: linear-gradient(135deg, 
          var(--magic-primary-200) 0%, 
          var(--magic-magic-aurora) 50%,
          var(--magic-magic-spark) 100%);
        mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        mask-composite: subtract;
        opacity: 0;
        transition: opacity var(--magic-motion-duration-normal) ease;
      }

      .magic-card.elevation-1 {
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      }

      .magic-card.elevation-2 {
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
      }

      .magic-card.elevation-3 {
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
      }

      .magic-card:hover {
        transform: translateY(-4px);
      }

      .magic-card:hover::before {
        opacity: 1;
      }
    `;
  }

  setupHoverEffects() {
    const card = this.shadowRoot.querySelector('.magic-card');
    
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-4px)';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
    });
  }
}

// Register Components
customElements.define('magic-button', MagicButton);
customElements.define('magic-card', MagicCard);
