import React, { useRef } from 'react';
import useRippleEffect from '../hooks/useRippleEffect';

interface PrimaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  fullWidth?: boolean;
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({ children, fullWidth, ...props }) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  useRippleEffect(buttonRef);

  return (
    <button
      ref={buttonRef}
      {...props}
      style={{
        position: 'relative', // Needed for ripple effect
        overflow: 'hidden',   // Needed for ripple effect
        background: 'var(--color-accent-cyan)',
        color: 'white',
        border: 'none',
        borderRadius: 'var(--border-radius-sm)',
        padding: 'var(--spacing-sm) var(--spacing-md)',
        fontSize: 'var(--font-size-base)',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        fontWeight: 'var(--font-weight-medium)',
        width: fullWidth ? '100%' : 'auto', // Allow full width if prop is set
      }}
    >
      {children}
    </button>
  );
};

export default PrimaryButton;