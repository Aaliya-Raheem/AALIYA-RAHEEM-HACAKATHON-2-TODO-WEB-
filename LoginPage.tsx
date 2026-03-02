import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AuthCard from '../components/AuthCard';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import { useState } from 'react';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login attempt with:', { email, password });
    // Integrate with API later
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      width: '100%',
      padding: 'var(--spacing-md)'
    }}>
      <AuthCard className="login-card" style={{ maxWidth: '400px', width: '100%', textAlign: 'center' }}>
        <h2 style={{ marginBottom: 'var(--spacing-xl)', color: 'var(--color-text-light)' }}>Todo App</h2> {/* Logo area placeholder */}
        <form onSubmit={handleLogin}>
          <InputField
            id="email"
            type="email"
            label="Email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <div style={{ position: 'relative', marginBottom: 'var(--spacing-xl)' }}>
            <InputField
              id="password"
              type={showPassword ? 'text' : 'password'}
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: 'absolute',
                right: 'var(--spacing-sm)',
                top: '50%',
                transform: 'translateY(-25%)',
                background: 'none',
                border: 'none',
                color: 'var(--color-accent-cyan)',
                cursor: 'pointer',
                padding: 'var(--spacing-xs)',
                fontSize: 'var(--font-size-base)',
                fontWeight: 'var(--font-weight-normal)'
              }}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          <PrimaryButton type="submit" style={{ width: '100%', marginBottom: 'var(--spacing-md)' }}>
            Login
          </PrimaryButton>
        </form>
        <Link to="/forgot-password" style={{ display: 'block', marginBottom: 'var(--spacing-md)' }}>Forgot Password?</Link>
        <p style={{ color: 'var(--color-text-light)' }}>
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </AuthCard>
    </div>
  );
};

export default LoginPage;