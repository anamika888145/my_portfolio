import { useEffect, useState } from 'react';

const API = '/api/admin';

export default function Admin() {
  const [token, setToken] = useState(() => sessionStorage.getItem('portfolio_admin_token') || '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) loadMessages(token);
    // Load saved admin session once when the dashboard opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function request(path, options = {}) {
    const response = await fetch(`${API}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}`, ...options.headers },
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || 'Request failed.');
    return data;
  }

  async function loadMessages(currentToken = token) {
    setLoading(true); setError('');
    try {
      const response = await fetch(`${API}/messages`, { headers: { Authorization: `Bearer ${currentToken}` } });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || 'Unable to load messages.');
      setMessages(data);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }

  async function login(event) {
    event.preventDefault(); setLoading(true); setError('');
    try {
      const response = await fetch(`${API}/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || 'Login failed.');
      sessionStorage.setItem('portfolio_admin_token', data.token); setToken(data.token); await loadMessages(data.token);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }

  async function markRead(id) {
    try { await request(`/messages/${id}/read`, { method: 'PATCH' }); await loadMessages(); }
    catch (err) { setError(err.message); }
  }
  async function removeMessage(id) {
    if (!window.confirm('Delete this message permanently?')) return;
    try { await request(`/messages/${id}`, { method: 'DELETE' }); await loadMessages(); }
    catch (err) { setError(err.message); }
  }
  function logout() { sessionStorage.removeItem('portfolio_admin_token'); setToken(''); setMessages([]); }

  return (
    <main className="min-h-screen bg-slate-950 text-white px-5 py-12">
      <div className="max-w-5xl mx-auto">
        <a href="/" className="text-teal-400 hover:text-teal-300">← Back to portfolio</a>
        <h1 className="text-3xl md:text-4xl font-black mt-8 mb-2">Portfolio Admin</h1>
        <p className="text-slate-400 mb-8">Manage messages sent through your portfolio contact form.</p>
        {error && <p role="alert" className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-300">{error}</p>}
        {!token ? (
          <form onSubmit={login} className="max-w-md rounded-2xl border border-white/10 bg-white/5 p-6 space-y-4">
            <label className="block text-sm text-slate-300">Admin email<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-lg bg-slate-900 border border-white/10 p-3 text-white" /></label>
            <label className="block text-sm text-slate-300">Password<input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 w-full rounded-lg bg-slate-900 border border-white/10 p-3 text-white" /></label>
            <button disabled={loading} className="w-full rounded-lg bg-teal-400 text-slate-950 font-bold p-3 disabled:opacity-60">{loading ? 'Please wait…' : 'Sign in'}</button>
          </form>
        ) : (
          <>
            <div className="flex items-center justify-between mb-5"><h2 className="text-xl font-bold">Contact messages ({messages.length})</h2><div className="flex gap-3"><button onClick={() => loadMessages()} className="rounded-lg border border-white/20 px-4 py-2">Refresh</button><button onClick={logout} className="rounded-lg bg-white/10 px-4 py-2">Log out</button></div></div>
            {loading && <p className="text-slate-400">Loading messages…</p>}
            {!loading && messages.length === 0 && <p className="rounded-xl border border-white/10 p-6 text-slate-400">No contact messages yet.</p>}
            <div className="space-y-4">{messages.map((message) => (
              <article key={message._id} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="flex flex-wrap justify-between gap-3"><div><h3 className="font-bold">{message.name} {!message.read && <span className="ml-2 text-xs text-teal-300">NEW</span>}</h3><a className="text-sm text-teal-300" href={`mailto:${message.email}`}>{message.email}</a></div><time className="text-xs text-slate-500">{new Date(message.createdAt).toLocaleString()}</time></div>
                <p className="whitespace-pre-wrap text-slate-300 my-4">{message.message}</p>
                <div className="flex gap-3">{!message.read && <button onClick={() => markRead(message._id)} className="text-sm text-teal-300">Mark as read</button>}<button onClick={() => removeMessage(message._id)} className="text-sm text-red-300">Delete</button></div>
              </article>
            ))}</div>
          </>
        )}
      </div>
    </main>
  );
}
