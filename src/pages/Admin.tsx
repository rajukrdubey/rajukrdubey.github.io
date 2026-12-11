
import { useState, type FormEvent } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function Admin() {
  const { user, isAdmin, loading, signInGoogle, signInEmail, logout } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleEmailLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError('');

    try {
      await signInEmail(email.trim(), password);
      setPassword('');
    } catch {
      setError('Sign-in failed. Check your email and password.');
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleLogin = async () => {
    setBusy(true);
    setError('');

    try {
      await signInGoogle();
    } catch {
      setError('Google sign-in failed. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  if (loading) {
    return <main className="mx-auto max-w-xl p-8">Checking authentication...</main>;
  }

  if (user && isAdmin) {
    return (
      <main className="mx-auto max-w-4xl px-5 py-12">
        <h1 className="text-3xl font-semibold text-navy-900">Portfolio CMS</h1>
        <p className="mt-3 text-charcoal-soft">Administrator: {user.email}</p>
        <p className="mt-6 rounded border border-rule p-4">
          Your administrator access is verified. CMS publishing tools will be added next.
        </p>
        <button
          onClick={() => void logout()}
          className="mt-6 bg-navy-900 px-5 py-3 text-white"
        >
          Sign out
        </button>
      </main>
    );
  }

  if (user && !isAdmin) {
    return (
      <main className="mx-auto max-w-xl px-5 py-12">
        <h1 className="text-2xl font-semibold text-navy-900">Access not authorised</h1>
        <p className="mt-4 text-charcoal-soft">
          You are signed in, but this account does not have administrator permission.
        </p>
        <button
          onClick={() => void logout()}
          className="mt-6 bg-navy-900 px-5 py-3 text-white"
        >
          Sign out
        </button>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-xl px-5 py-12">
      <h1 className="text-3xl font-semibold text-navy-900">Portfolio Admin</h1>
      <p className="mt-3 text-charcoal-soft">
        Sign in to manage research papers, policy briefs and projects.
      </p>

      <form onSubmit={handleEmailLogin} className="mt-8 space-y-4">
        <label className="block text-sm font-medium">
          Email address
          <input
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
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

      <div className="my-5 text-center text-sm text-charcoal-soft">OR</div>

      <button
        type="button"
        disabled={busy}
        onClick={() => void handleGoogleLogin()}
        className="w-full border border-rule px-5 py-3 disabled:opacity-50"
      >
        Continue with Google
      </button>

      {error && (
        <p role="alert" className="mt-5 text-sm text-red-700">
          {error}
        </p>
      )}
    </main>
  );
}
