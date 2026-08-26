import React, { useState } from 'react';
import { useFurniture } from '../context/FurnitureContext';
import { X } from 'lucide-react';

export const AuthModal = () => {
  const { isAuthOpen, closeAuthModal, authMode, setAuthMode, showToast } = useFurniture();
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPass, setSignupPass] = useState('');

  if (!isAuthOpen) return null;

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    closeAuthModal();
    showToast('Welcome back! You are logged in.', 'success');
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    closeAuthModal();
    showToast('Account created successfully! Welcome to Luxury Furniture.', 'success');
  };

  return (
    <div className="modal-overlay active" onClick={closeAuthModal}>
      <div 
        className="modal-card auth-modal" 
        onClick={(e) => e.stopPropagation()}
        role="dialog" 
        aria-modal="true"
      >
        <button 
          type="button" 
          className="modal-close-btn" 
          onClick={closeAuthModal} 
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        <div className="auth-tabs">
          <button 
            type="button"
            className={`auth-tab-btn ${authMode === 'login' ? 'active' : ''}`}
            onClick={() => setAuthMode('login')}
          >
            Log In
          </button>
          <button 
            type="button"
            className={`auth-tab-btn ${authMode === 'signup' ? 'active' : ''}`}
            onClick={() => setAuthMode('signup')}
          >
            Sign Up
          </button>
        </div>

        {authMode === 'login' ? (
          <form onSubmit={handleLoginSubmit} className="auth-form active">
            <div className="form-group">
              <label htmlFor="login-email">Email Address</label>
              <input 
                type="email" 
                id="login-email" 
                placeholder="you@example.com" 
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="login-pass">Password</label>
              <input 
                type="password" 
                id="login-pass" 
                placeholder="••••••••" 
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                required 
              />
            </div>
            <button type="submit" className="btn btn-primary btn-full-width btn-large">Log In</button>
          </form>
        ) : (
          <form onSubmit={handleSignupSubmit} className="auth-form active">
            <div className="form-group">
              <label htmlFor="signup-name">Full Name</label>
              <input 
                type="text" 
                id="signup-name" 
                placeholder="Alex Morgan" 
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="signup-email">Email Address</label>
              <input 
                type="email" 
                id="signup-email" 
                placeholder="you@example.com" 
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="signup-pass">Password</label>
              <input 
                type="password" 
                id="signup-pass" 
                placeholder="At least 8 characters" 
                value={signupPass}
                onChange={(e) => setSignupPass(e.target.value)}
                required 
              />
            </div>
            <button type="submit" className="btn btn-primary btn-full-width btn-large">Create Account</button>
          </form>
        )}
      </div>
    </div>
  );
};

