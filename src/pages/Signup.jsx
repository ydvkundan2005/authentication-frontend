import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { useAuth } from '../context/useAuth';
import FeedbackOverlay from '../components/FeedbackOverlay';

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(false);

  const handleChange = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (form.password !== form.confirmPassword) {
      setError('Your passwords do not match.');
      return;
    }

    if (form.password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    try {
      setLoading(true);

      await signup({
        full_name: form.full_name.trim(),
        email: form.email.trim(),
        password: form.password,
      });

      setFeedback(true);

      await new Promise((resolve) => {
        window.setTimeout(resolve, 1600);
      });

      navigate('/login', {
        replace: true,
        state: {
          message: 'Your account has been created successfully. Please log in.',
        },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to create your account. Please try again.'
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
          <p className="eyebrow">A MORE THOUGHTFUL EXPERIENCE</p>

          <h1>
            Welcome to
            <br />
            <span>a simpler</span>
            <br />
            way of managing.
          </h1>

          <p className="welcome-description">
            Everything you need to manage your account,
            all in one clear and secure place.
          </p>
        </div>

        <p className="welcome-note">
          SIMPLE BY DESIGN <span>·</span> SECURE BY DEFAULT
        </p>
      </section>

      <section className="auth-card" aria-labelledby="signup-title">
        <div className="card-heading">
          <p className="card-eyebrow">GET STARTED</p>
          <h2 id="signup-title">Create your account</h2>
          <p className="auth-subtitle">
            Enter your details to get started.
          </p>
        </div>

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label htmlFor="full_name">Full name</label>
          <input
            id="full_name"
            name="full_name"
            type="text"
            placeholder="Your full name"
            value={form.full_name}
            onChange={handleChange}
            minLength={2}
            maxLength={120}
            autoComplete="name"
            required
            disabled={loading}
          />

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
            placeholder="At least 8 characters"
            value={form.password}
            onChange={handleChange}
            minLength={8}
            maxLength={72}
            autoComplete="new-password"
            required
            disabled={loading}
          />

          <label htmlFor="confirmPassword">Confirm password</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            placeholder="Enter your password again"
            value={form.confirmPassword}
            onChange={handleChange}
            autoComplete="new-password"
            required
            disabled={loading}
          />

          <button
            type="submit"
            className="primary-button"
            disabled={loading || feedback}
          >
            <span>
              {loading ? 'Creating your account...' : 'Create account'}
            </span>
            {!loading && <span aria-hidden="true">→</span>}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Log in</Link>
        </p>

        <p className="auth-legal">
          Your account information is handled securely.
        </p>
      </section>

      <FeedbackOverlay
        open={feedback}
        title="Account created."
        message="Your account is ready. Taking you to login..."
      />
    </main>
  );
}
