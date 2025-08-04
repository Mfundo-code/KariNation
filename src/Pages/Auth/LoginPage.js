import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { register } from '../../services/auth';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [isSuperUser, setIsSuperUser] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      if (isRegistering) {
        // Call register API
        await register(email, password, isSuperUser);
        setRegistrationSuccess(true);
        
        // Auto-login after successful registration
        setTimeout(async () => {
          const success = await login(email, password);
          if (success) {
            navigate('/');
          }
        }, 2000);
      } else {
        const success = await login(email, password);
        if (success) {
          navigate('/');
        } else {
          setError('Invalid credentials');
        }
      }
    } catch (err) {
      setError(err.response?.data || 'An error occurred. Please try again.');
    }
  };

  if (registrationSuccess) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <h2 style={styles.title}>Registration Successful!</h2>
          <p style={styles.successMessage}>
            Your account has been created. You'll be logged in automatically...
          </p>
          <div style={styles.loader}></div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>{isRegistering ? 'Create Account' : 'Login'}</h2>
        {error && <p style={styles.error}>{error}</p>}
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              required
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              required
              minLength="6"
            />
          </div>
          
          {isRegistering && (
            <div style={styles.formGroup}>
              <label style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={isSuperUser}
                  onChange={(e) => setIsSuperUser(e.target.checked)}
                  style={styles.checkbox}
                />
                Register as Super User (Admin)
              </label>
            </div>
          )}
          
          <button type="submit" style={styles.button}>
            {isRegistering ? 'Register' : 'Login'}
          </button>
        </form>
        
        <p style={styles.switchText}>
          {isRegistering ? 'Already have an account?' : "Don't have an account?"}
          <button 
            onClick={() => {
              setIsRegistering(!isRegistering);
              setError('');
            }}
            style={styles.switchButton}
          >
            {isRegistering ? 'Login' : 'Register'}
          </button>
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: '#f0f2f5'
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    padding: '32px',
    width: '400px'
  },
  title: {
    textAlign: 'center',
    marginBottom: '24px',
    color: '#333'
  },
  form: {
    display: 'flex',
    flexDirection: 'column'
  },
  formGroup: {
    marginBottom: '16px'
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '500'
  },
  input: {
    width: '100%',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '16px'
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer'
  },
  checkbox: {
    marginRight: '8px'
  },
  button: {
    backgroundColor: '#3182ce',
    color: 'white',
    padding: '12px',
    border: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '8px'
  },
  error: {
    color: '#e53e3e',
    marginBottom: '16px',
    textAlign: 'center',
    padding: '10px',
    backgroundColor: '#fff5f5',
    borderRadius: '4px'
  },
  successMessage: {
    textAlign: 'center',
    marginBottom: '20px',
    color: '#2d3748'
  },
  loader: {
    border: '4px solid #f3f3f3',
    borderTop: '4px solid #3182ce',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    margin: '0 auto',
    animation: 'spin 1s linear infinite'
  },
  switchText: {
    textAlign: 'center',
    marginTop: '20px'
  },
  switchButton: {
    backgroundColor: 'transparent',
    border: 'none',
    color: '#3182ce',
    cursor: 'pointer',
    fontWeight: '500',
    marginLeft: '4px'
  },
  '@keyframes spin': {
    '0%': { transform: 'rotate(0deg)' },
    '100%': { transform: 'rotate(360deg)' }
  }
};

export default LoginPage;