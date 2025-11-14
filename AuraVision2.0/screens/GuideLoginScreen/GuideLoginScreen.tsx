<<<<<<< Updated upstream
// screens/GuideLoginScreen.tsx
=======
// screens/GuideLoginScreen/GuideLoginScreen.tsx
>>>>>>> Stashed changes

import React, { useState } from 'react';
import { Page } from '../../types';
import { Icon } from '../../components/Icon';
<<<<<<< Updated upstream
import './GuideLoginScreen.css'; // <-- PUDHU CSS FILE-A INGA IMPORT PANNIRUKKOM
=======
import './GuideLoginScreen.css';
>>>>>>> Stashed changes

interface GuideLoginScreenProps {
  setPage: (page: Page) => void;
}

export const GuideLoginScreen: React.FC<GuideLoginScreenProps> = ({ setPage }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

<<<<<<< Updated upstream
  const handleLogin = () => {
=======
  const handleLogin = async () => {
>>>>>>> Stashed changes
    setError(null);

    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

<<<<<<< Updated upstream
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    setIsLoading(true);

    // Simulate API call and JWT authentication
    setTimeout(() => {
      const registeredGuide = localStorage.getItem('registeredGuide');
      if (registeredGuide) {
        const guideData = JSON.parse(registeredGuide);
        if (guideData.email === email && guideData.password === password) {
          const mockJwtToken = 'mock-jwt-token-for-guide-' + Date.now();
          localStorage.setItem('guideAuthToken', mockJwtToken);
          setPage(Page.GUIDE_MAIN);
        } else {
          setError('Invalid email or password.');
        }
      } else {
        setError('No guide is registered with this email. Please sign up.');
      }
      setIsLoading(false);
    }, 1000);
=======
    setIsLoading(true);

    try {
      // --- API CALL (Backend Connection) ---
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Guide Login Success
        localStorage.setItem('guideAuthToken', 'logged-in');
        localStorage.setItem('currentUser', JSON.stringify(data.user));
        setPage(Page.GUIDE_MAIN);
      } else {
        setError(data.message || 'Invalid email or password.');
      }
    } catch (err) {
      console.error("Login Error:", err);
      setError('Server connection failed.');
    } finally {
      setIsLoading(false);
    }
>>>>>>> Stashed changes
  };

  return (
    <div className="gl-container">
      <h1 className="gl-title">Project IRIS</h1>
      <h2 className="gl-subtitle">Guide Login</h2>

      <div className="gl-form">
        <div className="gl-input-group">
<<<<<<< Updated upstream
          {/* Design-la "Email or Phone Number" nu irukku, aana code-la "Email Address" nu thaan handle panreenga. Naan label-a mattum maathuren. */}
          <label className="gl-label">Email or Phone Number</label>
=======
          <label className="gl-label">Email Address</label>
>>>>>>> Stashed changes
          <div className="gl-input-wrapper">
            <span className="gl-input-icon">
              <Icon name="userCircle" className="w-5 h-5" />
            </span>
            <input 
              type="email" 
<<<<<<< Updated upstream
              placeholder="Enter your email or phone" 
=======
              placeholder="Enter your email" 
>>>>>>> Stashed changes
              className="gl-input-field"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
            />
          </div>
        </div>
        
        <div className="gl-input-group">
          <label className="gl-label">Password</label>
          <div className="gl-input-wrapper">
            <span className="gl-input-icon">
              <Icon name="lock" className="w-5 h-5" />
            </span>
            <input 
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password" 
              className="gl-input-field" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
            />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="gl-password-toggle"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              <Icon name={showPassword ? 'eyeSlash' : 'eye'} className="gl-password-toggle-icon" />
            </button>
          </div>
<<<<<<< Updated upstream
          
          {/* === INTHA LINK-A BUTTON-A MAATHIRUKKEN === */}
          <button 
            onClick={() => setPage(Page.FORGOT_PASSWORD)} 
            className="gl-forgot-link"
          >
            Forgot Password?
          </button>
          {/* =========================================== */}

=======
          <a href="#" onClick={(e) => { e.preventDefault(); setPage(Page.FORGOT_PASSWORD); }} className="gl-forgot-link">Forgot Password?</a>
>>>>>>> Stashed changes
        </div>
        
        {error && <p className="gl-error-message">{error}</p>}

        <button
          onClick={handleLogin}
          disabled={isLoading}
          className="gl-login-button"
        >
          {isLoading ? 'Logging in...' : 'Log In'}
        </button>
      </div>

      <p className="gl-signup-text">
        Don't have an account?{' '}
        <button onClick={() => setPage(Page.GUIDE_REGISTER)} className="gl-signup-link">
          Sign Up
        </button>
      </p>
    </div>
  );
};