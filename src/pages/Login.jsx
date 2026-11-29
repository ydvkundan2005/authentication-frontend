import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { useAuth } from '../context/useAuth';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const successMessage = location.state?.message;

  const handleChange = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    setError('');

    try {
      setLoading(true);

      await login({
        email: form.email.trim(),
        password: form.password,
      });

      // Navigate immediately after successful authentication.
      // React Router and React coordinate the visual transition.
      navigate('/dashboard', { replace: true });

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Invalid email or password. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-shell">
      <section className="welcome-panel">
        <p className="brand-mark">ACCOUNT / PROFILE</p>

        <div className="welcome-content">
          <h1>
            Good to see
            <br />
            <span>you again.</span>
          </h1>

          <p className="welcome-description">
            Sign in to continue managing your profile
            and your account details.
          </p>
        </div>
      </section>

      <section className="auth-card" aria-labelledby="login-title">
        <div className="card-heading">
          <p className="card-eyebrow">WELCOME BACK</p>

          <h2 id="login-title">Log in to your account</h2>

          <p className="auth-subtitle">
            Enter your credentials to continue.
          </p>
        </div>

        {successMessage && (
          <div className="success-message" role="status">
            {successMessage}
          </div>
        )}

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Email address</label>

          <input
            id="email"
            name="email"
            type="email"
            placeholder="name@example.com"
            value={form.email}
            onChange={handleChange}
            maxLength={255}
            autoComplete="email"
            required
            disabled={loading}
          />

          <label htmlFor="password">Password</label>

          <input
            id="password"
            name="password"
            type="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            maxLength={72}
            autoComplete="current-password"
            required
            disabled={loading}
          />

          <button
            type="submit"
            className="primary-button"
            disabled={loading}
            aria-busy={loading}
          >
            <span>Log in</span>
            <span aria-hidden="true">→</span>
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account?{' '}
          <Link to="/signup">Create an account</Link>
        </p>

        <p className="auth-legal">
          Secure access to your personal account.
        </p>
      </section>
    </main>
  );
}
