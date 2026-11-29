import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useAuth } from '../context/useAuth';
import api from '../services/api';
import FeedbackOverlay from '../components/FeedbackOverlay';

function formatDate(value) {
  if (!value) return '—';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return '—';

  return date.toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Display login information immediately.
  // The complete profile is fetched in the background.
  const [profile, setProfile] = useState(user || null);
  const [fullName, setFullName] = useState(user?.full_name || '');

  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [feedback, setFeedback] = useState(false);

  useEffect(() => {
    let active = true;

    const fetchProfile = async () => {
      try {
        const response = await api.get('/users/profile');
        const currentUser = response.data.data.user;

        if (active) {
          setProfile(currentUser);
          setFullName(currentUser.full_name);
        }
      } catch (err) {
        if (!active) return;

        if (err.response?.status === 401) {
          logout();
          navigate('/login', { replace: true });
          return;
        }

        setError(
          err.response?.data?.message ||
          'Unable to refresh your profile information.'
        );
      }
    };

    fetchProfile();

    return () => {
      active = false;
    };
  }, [logout, navigate]);

  const handleUpdate = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    const updatedName = fullName.trim();

    if (updatedName.length < 2 || updatedName.length > 120) {
      setError('Full name must contain 2 to 120 characters.');
      return;
    }

    try {
      setSaving(true);

      const response = await api.put('/users/profile', {
        full_name: updatedName,
      });

      const updatedUser = response.data.data.user;

      setProfile(updatedUser);
      setFullName(updatedUser.full_name);

      setMessage('Your profile has been updated successfully.');
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to update your profile.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      setError('');

      await api.delete('/users/profile');

      setDeleteConfirm(false);
      setFeedback(true);

      await new Promise((resolve) => {
        window.setTimeout(resolve, 1400);
      });

      logout();
      navigate('/signup', { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to delete your account.'
      );

      setDeleting(false);
      setDeleteConfirm(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const firstName =
    profile?.full_name?.trim().split(/\s+/)[0] ||
    user?.full_name?.trim().split(/\s+/)[0] ||
    'there';

  return (
    <main className="dashboard-page">
      <div className="dashboard-container">
        <header className="dashboard-topbar">
          <p className="brand-mark">ACCOUNT / PROFILE</p>

          <button
            type="button"
            className="logout-button"
            onClick={handleLogout}
          >
            Log out <span aria-hidden="true">↗</span>
          </button>
        </header>

        <section className="dashboard-intro">
          <p className="dashboard-eyebrow">YOUR PERSONAL SPACE</p>

          <h1>
            Welcome back, <span>{firstName}.</span>
          </h1>

          <p>
            Here is an overview of your account and personal information.
          </p>
        </section>

        {error && (
          <div className="error-message dashboard-message" role="alert">
            {error}
          </div>
        )}

        {message && (
          <div className="success-message dashboard-message" role="status">
            {message}
          </div>
        )}

        <section className="dashboard-grid">
          <article className="dashboard-card profile-overview">
            <div className="section-heading">
              <div>
                <p className="card-eyebrow">ACCOUNT INFORMATION</p>
                <h2>Your profile</h2>
              </div>

              <span className="account-status">
                <span /> Active
              </span>
            </div>

            <div className="profile-identity">
              <h3>{profile?.full_name || '—'}</h3>
              <p>{profile?.email || '—'}</p>
            </div>

            <div className="profile-metadata">
              <div className="metadata-item">
                <span>User ID</span>
                <strong>{profile?.id ?? '—'}</strong>
              </div>

              <div className="metadata-item">
                <span>Account created</span>
                <strong>{formatDate(profile?.created_at)}</strong>
              </div>
            </div>
          </article>

          <article className="dashboard-card profile-edit-card">
            <p className="card-eyebrow">PERSONAL DETAILS</p>
            <h2>Edit your profile</h2>

            <p className="card-description">
              Keep your account information up to date.
            </p>

            <form onSubmit={handleUpdate}>
              <label htmlFor="full_name">Full name</label>

              <input
                id="full_name"
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                minLength={2}
                maxLength={120}
                autoComplete="name"
                required
                disabled={saving || deleting}
              />

              <button type="submit" disabled={saving || deleting}>
                {saving ? 'Saving changes...' : 'Save changes'}
                {!saving && <span aria-hidden="true">→</span>}
              </button>
            </form>
          </article>
        </section>

        <section className="danger-zone">
          <div>
            <h2>Delete account</h2>
            <p>
              Permanently remove your account and associated profile.
              This action cannot be undone.
            </p>
          </div>

          <button
            type="button"
            className="delete-button"
            onClick={() => setDeleteConfirm(true)}
            disabled={deleting}
          >
            Delete account
          </button>
        </section>
      </div>

      {deleteConfirm && (
        <div
          className="confirm-backdrop"
          onMouseDown={(event) => {
            if (
              event.target === event.currentTarget &&
              !deleting
            ) {
              setDeleteConfirm(false);
            }
          }}
        >
          <section
            className="confirm-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            aria-describedby="delete-description"
          >
            <div className="confirm-symbol" aria-hidden="true">!</div>

            <h2 id="delete-title">Delete your account?</h2>

            <p id="delete-description">
              Your profile will be permanently deleted.
              You will no longer be able to access this account.
            </p>

            <div className="confirm-actions">
              <button
                type="button"
                className="cancel-button"
                onClick={() => setDeleteConfirm(false)}
                disabled={deleting}
              >
                Cancel
              </button>

              <button
                type="button"
                className="confirm-delete-button"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Yes, delete account'}
              </button>
            </div>
          </section>
        </div>
      )}

      <FeedbackOverlay
        open={feedback}
        title="Account deleted."
        message="Your account has been removed. Redirecting..."
      />
    </main>
  );
}
