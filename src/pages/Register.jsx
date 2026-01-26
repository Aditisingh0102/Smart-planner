import React, { useState, useContext, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Auth.css";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [nameValid, setNameValid] = useState(null);
  const [emailValid, setEmailValid] = useState(null);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [passwordMatch, setPasswordMatch] = useState(null);
  const [touched, setTouched] = useState({});
  const [shake, setShake] = useState(false);
  const navigate = useNavigate();
  const { register } = useContext(AuthContext);

  // Real-time validation
  useEffect(() => {
    if (touched.name) {
      setNameValid(name.length >= 2);
    }
  }, [name, touched.name]);

  useEffect(() => {
    if (touched.email) {
      setEmailValid(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
    }
  }, [email, touched.email]);

  useEffect(() => {
    if (password.length === 0) {
      setPasswordStrength(0);
      return;
    }

    let strength = 0;
    if (password.length >= 6) strength++;
    if (password.length >= 10) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    setPasswordStrength(Math.min(strength, 4));
  }, [password]);

  useEffect(() => {
    if (touched.confirmPassword && confirmPassword.length > 0) {
      setPasswordMatch(password === confirmPassword);
    }
  }, [password, confirmPassword, touched.confirmPassword]);

  const getPasswordStrengthText = () => {
    const strengths = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
    return strengths[passwordStrength];
  };

  const getPasswordStrengthColor = () => {
    const colors = ['#ef4444', '#f59e0b', '#eab308', '#22c55e', '#10b981'];
    return colors[passwordStrength];
  };

  const handleBlur = (field) => {
    setTouched({ ...touched, [field]: true });
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Validation 
    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all fields");
      setLoading(false);
      triggerShake();
      return;
    }

    if (name.length < 2) {
      setError("Name must be at least 2 characters");
      setLoading(false);
      triggerShake();
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email");
      setLoading(false);
      triggerShake();
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      setLoading(false);
      triggerShake();
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      triggerShake();
      return;
    }

    // Try to register
    const result = register(name, email, password);

    if (result.success) {
      navigate("/");
    } else {
      setError(result.error);
    }

    setLoading(false);
  };

  return (
    <div className="auth-container">
      <div className={`auth-card ${shake ? 'shake' : ''}`}>
        <div className="auth-header">
          <h1>📱 Smart Planner</h1>
          <h2>Create Account</h2>
          <p>Join us to organize your tasks efficiently</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && (
            <div className="error-message animate-in">
              <span className="error-icon">⚠️</span>
              {error}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="name">
              Full Name
              {nameValid === true && <span className="validation-icon success">✓</span>}
              {nameValid === false && <span className="validation-icon error">✗</span>}
            </label>
            <div className="input-wrapper">
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={() => handleBlur('name')}
                placeholder="John Doe"
                disabled={loading}
                className={nameValid === true ? 'valid' : nameValid === false ? 'invalid' : ''}
              />
              {name.length > 0 && (
                <span className="char-counter">{name.length}/50</span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">
              Email Address
              {emailValid === true && <span className="validation-icon success">✓</span>}
              {emailValid === false && <span className="validation-icon error">✗</span>}
            </label>
            <div className="input-wrapper">
              <span className="input-icon">📧</span>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => handleBlur('email')}
                placeholder="your@email.com"
                disabled={loading}
                className={emailValid === true ? 'valid with-icon' : emailValid === false ? 'invalid with-icon' : 'with-icon'}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">
              Password
              {passwordStrength > 0 && (
                <span className="password-strength-badge" style={{ backgroundColor: getPasswordStrengthColor() }}>
                  {getPasswordStrengthText()}
                </span>
              )}
            </label>
            <div className="input-wrapper password-wrapper">
              <span className="input-icon">🔒</span>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                disabled={loading}
                className="with-icon"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex="-1"
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
            {password.length > 0 && (
              <div className="password-strength-bar">
                <div
                  className="password-strength-fill"
                  style={{
                    width: `${(passwordStrength / 4) * 100}%`,
                    backgroundColor: getPasswordStrengthColor()
                  }}
                />
              </div>
            )}
            <small className="password-hint">
              {password.length > 0 ? (
                <>
                  <span className={password.length >= 6 ? 'hint-valid' : 'hint-invalid'}>
                    {password.length >= 6 ? '✓' : '○'} At least 6 characters
                  </span>
                  <span className={/\d/.test(password) ? 'hint-valid' : 'hint-invalid'}>
                    {/\d/.test(password) ? '✓' : '○'} Contains number
                  </span>
                  <span className={/[A-Z]/.test(password) ? 'hint-valid' : 'hint-invalid'}>
                    {/[A-Z]/.test(password) ? '✓' : '○'} Contains uppercase
                  </span>
                </>
              ) : (
                'At least 6 characters recommended'
              )}
            </small>
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">
              Confirm Password
              {passwordMatch === true && <span className="validation-icon success">✓</span>}
              {passwordMatch === false && <span className="validation-icon error">✗</span>}
            </label>
            <div className="input-wrapper password-wrapper">
              <span className="input-icon">🔒</span>
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onBlur={() => handleBlur('confirmPassword')}
                placeholder="••••••••"
                disabled={loading}
                className={passwordMatch === true ? 'valid with-icon' : passwordMatch === false ? 'invalid with-icon' : 'with-icon'}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                tabIndex="-1"
              >
                {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
            {passwordMatch === false && confirmPassword.length > 0 && (
              <small className="hint-invalid">Passwords do not match</small>
            )}
            {passwordMatch === true && (
              <small className="hint-valid">✓ Passwords match</small>
            )}
          </div>

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner"></span>
                Creating Account...
              </>
            ) : (
              <>
                <span className="button-icon">🚀</span>
                Create Account
              </>
            )}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Already have an account?{" "}
            <Link to="/login" className="auth-link">
              Sign in here
            </Link>
          </p>
        </div>

        {/* Progress indicator */}
        <div className="registration-progress">
          <div className="progress-step">
            <div className={`progress-dot ${name && email ? 'completed' : touched.name || touched.email ? 'active' : ''}`}>
              {name && email ? '✓' : '1'}
            </div>
            <span className="progress-label">Basic Info</span>
          </div>
          <div className="progress-line" />
          <div className="progress-step">
            <div className={`progress-dot ${password && confirmPassword && passwordMatch ? 'completed' : touched.confirmPassword ? 'active' : ''}`}>
              {password && confirmPassword && passwordMatch ? '✓' : '2'}
            </div>
            <span className="progress-label">Security</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
