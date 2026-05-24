'use client';

import { useState } from 'react';

export default function VibeForm() {
  const [url, setUrl] = useState('');
  const [vibe, setVibe] = useState('professional');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, vibe }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went sideways.');
      }

      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8">
      <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl space-y-6">
        <div>
          <label htmlFor="url-input" className="block text-sm font-medium text-slate-300 mb-2">
            Article URL
          </label>
          <input
            id="url-input"
            type="text"
            placeholder="https://example.com/deep-dive-article"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
            required
          />
        </div>

        <div>
          <label htmlFor="vibe-select" className="block text-sm font-medium text-slate-300 mb-2">
            Select Your Vibe
          </label>
          <select
            id="vibe-select"
            value={vibe}
            onChange={(e) => setVibe(e.target.value)}
            className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all appearance-none cursor-pointer"
          >
            <option value="professional">💼 Professional</option>
            <option value="genz">🔥 Gen-Z / Slang</option>
            <option value="bullets">📊 Executive Bullet Points</option>
          </select>
        </div>

        {error && (
          <div className="p-4 bg-rose-950/50 border border-rose-800/50 text-rose-300 text-sm rounded-xl animate-fade-in">
            ⚠️ {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 px-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-indigo-500/20"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Analyzing Vibe...
            </span>
          ) : (
            'Generate Summary'
          )}
        </button>
      </form>

      {result && (
        <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl shadow-xl space-y-4 animate-slide-up">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-semibold tracking-wider text-violet-400 uppercase">
              Vibe Check Output
            </h3>
            <span className="text-xs text-slate-400 bg-slate-800 px-2.5 py-1 rounded-full">
              {vibe === 'genz' ? '🔥 Gen-Z' : vibe === 'bullets' ? '📊 Bullets' : '💼 Pro'}
            </span>
          </div>
          <p className="text-slate-200 leading-relaxed whitespace-pre-line text-lg">
            {result.summary}
          </p>
        </div>
      )}
    </div>
  );
}