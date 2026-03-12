import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/users/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok && data.id) {
        onLogin(data);
      } else {
        setError(data.error || 'Identifiants invalides');
      }
    } catch (err) {
      setError('Erreur de connexion au serveur');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', minWidth: '100vw', background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <form onSubmit={handleSubmit} style={{ background: 'white', borderRadius: 16, boxShadow: '0 4px 24px #0002', padding: 32, minWidth: 320, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <h2 style={{ color: '#1e3c72', margin: 0, textAlign: 'center' }}>Connexion</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={{ padding: 12, borderRadius: 8, border: '1px solid #ccc', fontSize: 16 }}
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          style={{ padding: 12, borderRadius: 8, border: '1px solid #ccc', fontSize: 16 }}
        />
        <button type="submit" disabled={loading} style={{ background: '#1e3c72', color: 'white', border: 'none', borderRadius: 8, padding: 12, fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
          {loading ? 'Connexion...' : 'Se connecter'}
        </button>
        {error && <div style={{ color: '#e74c3c', textAlign: 'center', fontWeight: 500 }}>{error}</div>}
      </form>
    </div>
  );
}

export default Login;
