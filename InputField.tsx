import React from 'react';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  id: string;
}

const InputField: React.FC<InputFieldProps> = ({ label, id, ...props }) => {
  return (
    <div style={{ marginBottom: 'var(--spacing-md)' }}>
      {label && <label htmlFor={id} style={{ display: 'block', marginBottom: 'var(--spacing-xs)', color: 'var(--color-text-light)' }}>{label}</label>}
      <input
        id={id}
        {...props}
        style={{
          width: '100%',
          padding: 'var(--spacing-sm)',
          borderRadius: 'var(--border-radius-sm)',
          border: '1px solid var(--color-border-light)',
          background: 'rgba(255, 255, 255, 0.1)',
          color: 'var(--color-text-light)',
          fontSize: 'var(--font-size-base)',
          boxSizing: 'border-box',
          transition: 'all 0.3s ease',
        }}
        onFocus={(e) => {
            e.currentTarget.style.borderColor = 'var(--color-accent-cyan)';
            e.currentTarget.style.boxShadow = '0 0 0 2px rgba(0, 188, 212, 0.5)';
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
            if (props.onFocus) props.onFocus(e);
        }}
        onBlur={(e) => {
            e.currentTarget.style.borderColor = 'var(--color-border-light)';
            e.currentTarget.style.boxShadow = 'none';
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
            if (props.onBlur) props.onBlur(e);
        }}
      />
    </div>
  );
};

export default InputField;