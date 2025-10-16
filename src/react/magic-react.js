import React from 'react';
import './magic-web.js';

export const MagicButton = ({ 
  variant = 'primary', 
  size = 'medium', 
  disabled = false, 
  children, 
  ...props 
}) => {
  return React.createElement('magic-button', {
    variant,
    size,
    disabled: disabled ? '' : undefined,
    ...props
  }, children);
};

export const MagicCard = ({ 
  elevation = '1', 
  children, 
  ...props 
}) => {
  return React.createElement('magic-card', {
    elevation,
    ...props
  }, children);
};

export const MagicInput = React.forwardRef(({ 
  label, 
  error, 
  success, 
  ...props 
}, ref) => {
  return (
    <div className="magic-input-container">
      {label && <label className="magic-label">{label}</label>}
      <input
        ref={ref}
        className={`magic-input ${error ? 'error' : ''} ${success ? 'success' : ''}`}
        {...props}
      />
      {error && <span className="magic-error">{error}</span>}
    </div>
  );
});
