import React from 'react';
import { Link } from 'react-router-dom';
import PrimaryButton from './PrimaryButton';

interface NavbarProps {
  appName: string;
  userName?: string; // Optional user name to display
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ appName, userName = 'Guest', onLogout }) => {
  return (
    <nav style={{
      width: '100%',
      background: 'rgba(255, 255, 255, 0.1)', // Glass effect
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--color-border-light)',
      padding: 'var(--spacing-md) var(--spacing-xl)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: 'var(--shadow-md)',
      position: 'fixed', // Keep navbar at top
      top: 0,
      left: 0,
      zIndex: 1000, // Ensure it's above other content
    }}>
      <Link to="/" style={{ textDecoration: 'none', color: 'var(--color-text-light)', fontSize: '1.5em', fontWeight: 'var(--font-weight-bold)' }}>
        {appName}
      </Link>

      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: 'var(--color-accent-cyan)', // Placeholder for avatar
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          color: 'white',
          fontWeight: 'var(--font-weight-bold)',
          marginRight: 'var(--spacing-md)',
          fontSize: '1.2em'
        }}>
          {userName.charAt(0).toUpperCase()}
        </div>
        <span style={{ marginRight: 'var(--spacing-md)', color: 'var(--color-text-light)' }}>
          {userName}
        </span>
        <PrimaryButton onClick={onLogout}>
          Logout
        </PrimaryButton>
      </div>
    </nav>
  );
};

export default Navbar;