import React from 'react';

interface AuthCardProps {
  children: React.ReactNode;
  className?: string;
}

const AuthCard: React.FC<AuthCardProps> = ({ children, className }) => {
  return (
    <div className={`glass-card ${className || ''}`}>
      {children}
    </div>
  );
};

export default AuthCard;