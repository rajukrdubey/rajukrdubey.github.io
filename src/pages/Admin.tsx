
import { useState, type FormEvent } from 'react';
import { getFunctions, httpsCallable } from 'firebase/functions';
import { useAuth } from '../auth/AuthContext';
import { firebaseApp } from '../lib/firebase';

const ADMIN_EMAIL = 'rajukr.self@gmail.com';

interface ClaimAdminResponse {
  success: boolean;
  message: string;
}

export default function Admin() {
  const {
    user,
    isAdmin,
    loading,
    signInGoogle,
    signInEmail,
    logout,
  } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const handleEmailLogin = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    setNotice('');

    try {
      await signInEmail(email.trim(), password);
      setPassword('');
    } catch (err) {
      console.error('Email sign-in failed:', err);
      setError('Sign-in failed. Check your email and password.');
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleLogin = async () => {
    setBusy(true);
    setError('');
    setNotice('');

    try {
      await signInGoogle();
    } catch (err) {
      console.error('Google sign-in failed:', err);
      setError('Google sign-in failed. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const handleActivateAdmin = async () => {
    if (!user) {
      setError('Please sign in before activating administrator access.');
      return;
    }

    if (user.email?.toLowerCase() !== ADMIN_EMAIL) {
      setError('This account is not authorised for administrator activation.');
      return;
    }

    if (!user.emailVerified) {
      setError('Please verify your email address before continuing.');
      return;
    }

    setBusy(true);
    setError('');
    setNotice('');

    try {
      const functions = getFunctions(firebaseApp, 'asia-south1');

      const claimAdmin = httpsCallable<
        void,
        ClaimAdminResponse
      >(functions, 'claimPortfolioAdmin');

      const result = await claimAdmin();

      // Refresh the Firebase ID token to retrieve the new admin claim.
      await user.getIdToken(true);

      // Reload the page so AuthContext rechecks the updated token.
      setNotice(result.data.message);
      window.location.reload();
    } catch (err) {
      console.error('Administrator activation failed:', err);

      setError(
        'Administrator activation failed. Please check your connection and try again.',
      );
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    setBusy(true);
    setError('');
    setNotice('');

    try {
      await logout();
    } catch (err) {
      console.error('Sign-out failed:', err);
      setError('Unable to sign out. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  if (loading) {
    return (
      <main className="mx-auto max-w-xl p-8">
        Checking authentication...
      </main>
    );
  }

  // Administrator dashboard
  if (user && isAdmin) {
    return (
      <main className="mx-auto max-w-4xl px-5 py-12">
        <h1 className="text-3xl font-semibold text-navy-900">
          Portfolio CMS
        </h1>

        <p className="mt-3 text-charcoal-soft">
          Administrator: {user.email}
        </p>

        <div className="mt-6 rounded border border-rule p-4">
          <h2 className="font-semibold">
            Administrator access verified
          </h2>

          <p className="mt-2 text-charcoal-soft">
            Your administrator permissions are active.
            CMS publishing tools will be added next.
          </p>
        </div>

        <button
          type="button"
          disabled={busy}
          onClick={() => void handleLogout()}
          className="mt-6 bg-navy-900 px-5 py-3 text-white disabled:opacity-50"
        >
          {busy ? 'Signing out...' : 'Sign out'}
        </button>

        {error && (
          <p role="alert" className="mt-5 text-sm text-red-700">
            {error}
          </p>
        )}
      </main>
    );
  }

  // Signed-in account without administrator permissions
  if (user && !isAdmin) {
    const isAllowedEmail =
      user.email?.toLowerCase() === ADMIN_EMAIL;

    return (
      <main className="mx-auto max-w-xl px-5 py-12">
        <h1 className="text-2xl font-semibold text-navy-900">
          Administrator activation
        </h1>

        <p className="mt-4 text-charcoal-soft">
          Signed in as: {user.email}
        </p>

        {isAllowedEmail ? (
          <>
            {user.emailVerified ? (
              <>
                <p className="mt-4 text-sm text-charcoal-soft">
                  Your email is verified. You can now request
                  administrator activation.
                </p>

                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleActivateAdmin()}
                  className="mt-6 w-full bg-navy-900 px-5 py-3 text-white disabled:opacity-50"
                >
                  {busy
                    ? 'Activating administrator access...'
                    : 'Activate administrator access'}
                </button>
              </>
            ) : (
              <p className="mt-4 text-sm text-red-700">
                Your email is not verified. Verify your email
                before activating administrator access.
              </p>
            )}
          </>
        ) : (
          <p className="mt-4 text-sm text-red-700">
            This account does not have administrator permission.
          </p>
        )}

        {notice && (
          <p role="status" className="mt-5 text-sm text-green-700">
            {notice}
          </p>
        )}

        {error && (
          <p role="alert" className="mt-5 text-sm text-red-700">
            {error}
          </p>
        )}

        <button
          type="button"
          disabled={busy}
          onClick={() => void handleLogout()}
          className="mt-6 border border-rule px-5 py-3 disabled:opacity-50"
        >
          Sign out
        </button>
      </main>
    );
  }

  // Login page
  return (
    <main className="mx-auto max-w-xl px-5 py-12">
      <h1 className="text-3xl font-semibold text-navy-900">
        Portfolio Admin
      </h1>

      <p className="mt-3 text-charcoal-soft">
        Sign in to manage research papers, policy briefs and projects.
      </p>

      <form
        onSubmit={handleEmailLogin}
        className="mt-8 space-y-4"
      >
        <label className="block text-sm font-medium">
          Email address

          <input
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            disabled={busy}
            className="mt-2 w-full rounded border border-rule p-3"
          />
        </label>

        <label className="block text-sm font-medium">
          Password

          <input
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            disabled={busy}
            className="mt-2 w-full rounded border border-rule p-3"
          />
        </label>

        <button
          type="submit"
          disabled={busy}
          className="w-full bg-navy-900 px-5 py-3 text-white disabled:opacity-50"
        >
          {busy ? 'Signing in...' : 'Sign in with email'}
        </button>
      </form>

      <div className="my-5 text-center text-sm text-charcoal-soft">
        OR
      </div>

      <button
        type="button"
        disabled={busy}
        onClick={() => void handleGoogleLogin()}
        className="w-full border border-rule px-5 py-3 disabled:opacity-50"
      >
        {busy ? 'Please wait...' : 'Continue with Google'}
      </button>

      {error && (
        <p role="alert" className="mt-5 text-sm text-red-700">
          {error}
        </p>
      )}
    </main>
  );
}
