import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthCard from '../components/AuthCard';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';

const SignupPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordMatchError, setPasswordMatchError] = useState(false);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setPasswordMatchError(true);
      return;
    }
    setPasswordMatchError(false);
    console.log('Signup attempt with:', { name, email, password });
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
      <AuthCard className="signup-card" style={{ maxWidth: '400px', width: '100%', textAlign: 'center' }}>
        <h2 style={{ marginBottom: 'var(--spacing-xl)', color: 'var(--color-text-light)' }}>Create Account</h2>
        <form onSubmit={handleSignup}>
          <InputField
            id="name"
            type="text"
            label="Name"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <InputField
            id="email"
            type="email"
            label="Email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <InputField
            id="password"
            type="password"
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <InputField
            id="confirmPassword"
            type="password"
            label="Confirm Password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          {passwordMatchError && (
            <p style={{ color: 'red', fontSize: '0.9em', marginBottom: 'var(--spacing-md)' }}>
              Passwords do not match.
            </p>
          )}

          <PrimaryButton type="submit" style={{ width: '100%', marginBottom: 'var(--spacing-md)' }}>
            Sign Up
          </PrimaryButton>
        </form>
        <p style={{ color: 'var(--color-text-light)' }}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </AuthCard>
    </div>
  );
};

export default SignupPage;