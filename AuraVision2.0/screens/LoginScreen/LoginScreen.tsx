<<<<<<< Updated upstream
=======
// screens/LoginScreen/LoginScreen.tsx
>>>>>>> Stashed changes

import React, { useState } from 'react';
import { Page } from '../../types';
import { Icon } from '../../components/Icon';
<<<<<<< Updated upstream


// screens/LoginScreen.tsx
import './LoginScreen.css'; // <-- PUDHU CSS FILE-A INGA IMPORT PANNIRUKKOM
// screens/LoginScreen.tsx // <-- CSS FILE-A INGA IMPORT PANNIRUKKOM
=======
import { Toggle } from '../../components/Toggle';
import './LoginScreen.css';
>>>>>>> Stashed changes

interface LoginScreenProps {
  setPage: (page: Page) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ setPage }) => {
<<<<<<< Updated upstream
 
=======
  const [voiceNarration, setVoiceNarration] = useState(true);
  const [highContrast, setHighContrast] = useState(false);
>>>>>>> Stashed changes

  // State for authentication
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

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
    setIsLoading(true);

<<<<<<< Updated upstream
    // Simulate API call and JWT authentication
    setTimeout(() => {
        const registeredUser = localStorage.getItem('registeredUser');
        if (registeredUser) {
            const userData = JSON.parse(registeredUser);
            if (userData.email === email && userData.password === password) {
                const mockJwtToken = 'mock-jwt-token-for-user-' + Date.now();
                localStorage.setItem('userAuthToken', mockJwtToken);
                setPage(Page.PAIRING);
            } else {
                setError('Invalid email or password.');
            }
        } else {
            setError('No account found with this email. Please register first.');
        }
        setIsLoading(false);
    }, 1000);
  };


  return (
    <div className="login-container">
=======
    try {
        // --- API CALL (Backend Connection) ---
        // Database-il irunthu user-ai thedugirom
        const response = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        const data = await response.json();

        if (response.ok) {
            // Login Success!
            // User details-ai save panrom (Settings screen-il kaatta)
            localStorage.setItem('userAuthToken', 'logged-in'); 
            localStorage.setItem('currentUser', JSON.stringify(data.user)); 
            
            // Adutha screen-uku pogirom
            setPage(Page.PAIRING);
        } else {
            // Login Failed
            setError(data.message || 'Invalid email or password.');
        }
    } catch (err) {
        console.error("Login Error:", err);
        setError('Server error. Please ensure the backend is running.');
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className={`login-container ${highContrast ? 'contrast-125' : ''}`}>
>>>>>>> Stashed changes
      <div className="login-logo-container">
        <Icon name="logo" className="login-logo-icon" />
      </div>
      <h1 className="login-title">Welcome to IRIS</h1>
      <p className="login-subtitle">Enter your details to sign in or create an account.</p>

<<<<<<< Updated upstream
  
       
=======
      <div className="accessibility-box">
        <div className="toggle-item">
          <div className="toggle-label">
            <span className="toggle-icon">🔊</span>
            <span>Voice Narration</span>
          </div>
          <Toggle checked={voiceNarration} onChange={setVoiceNarration} />
        </div>
        <div className="toggle-item">
          <div className="toggle-label">
            <span className="toggle-icon">◑</span>
            <span>High-Contrast Mode</span>
          </div>
          <Toggle checked={highContrast} onChange={setHighContrast} />
        </div>
      </div>
>>>>>>> Stashed changes

      <div className="form-container">
        <div className="input-group">
          <label className="input-label">Email Address</label>
          <input 
            type="email" 
            placeholder="you@example.com" 
            className="input-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
          />
        </div>
        <div className="input-group">
          <label className="input-label">Password</label>
          <div className="password-wrapper">
            <input 
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••••" 
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="password-toggle-button"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              <Icon name={showPassword ? 'eyeSlash' : 'eye'} className="password-toggle-icon" />
            </button>
          </div>
        </div>

        {error && <p style={{color: '#FF453A', fontSize: '0.875rem', textAlign: 'center', marginTop: '1rem'}}>{error}</p>}

        <button
          onClick={handleLogin}
          disabled={isLoading}
          className="continue-button"
        >
          {isLoading ? 'Signing in...' : 'Continue'}
        </button>

        <div className="divider-container">
          <hr className="divider-line" />
          <span className="divider-text">OR</span>
          <hr className="divider-line" />
        </div>

<<<<<<< Updated upstream
        {/* === IDHA THAAN UNGAKKAGA MAATHIRUKKOM === */}
=======
>>>>>>> Stashed changes
        <div className="register-button-container">
          <button 
            onClick={() => setPage(Page.REGISTER)}
            className="register-button"
          >
            Register
          </button>
        </div>
<<<<<<< Updated upstream
        {/* ======================================= */}

=======
>>>>>>> Stashed changes

        <button onClick={() => setPage(Page.HELP)} className="need-help-button">Need Help?</button>
      </div>
    </div>
  );
};