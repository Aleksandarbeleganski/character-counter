import { useState } from 'react';
import './App.css';

const PRESETS = [
  { label: 'Short Bio (150)', limit: 150 },
  { label: 'Social Post (280)', limit: 280 },
  { label: 'LinkedIn Intro (600)', limit: 600 },
];

function App() {
  const [text, setText] = useState('');
  const [limit, setLimit] = useState(280);
  const [copied, setCopied] = useState(false);

  // Calculate live metrics
  const charCount = text.length;
  const remaining = limit - charCount;
  const isOverLimit = remaining < 0;

  // Count words accurately even if the user types multiple spaces
  const wordCount = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;

  const handleCopy = async () => {
    if (!text || isOverLimit) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setText('');
    setCopied(false);
  };

  return (
    <div className="container">
      <h1>Social Post & Character Counter</h1>
      <p className="subtitle">Pick a platform limit and draft your post below.</p>

      {/* Preset limit buttons */}
      <div className="presets">
        {PRESETS.map((preset) => (
          <button
            key={preset.limit}
            type="button"
            className={limit === preset.limit ? 'preset-btn active' : 'preset-btn'}
            onClick={() => setLimit(preset.limit)}
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Main text box */}
      <textarea
        rows="6"
        placeholder="Start typing or paste your post here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className={isOverLimit ? 'editor over-limit' : 'editor'}
      />

      {/* Live counters */}
      <div className="stats">
        <span>Characters: <strong>{charCount}</strong> / {limit}</span>
        <span>Words: <strong>{wordCount}</strong></span>
        <span className={isOverLimit ? 'remaining danger' : 'remaining'}>
          Remaining: <strong>{remaining}</strong>
        </span>
      </div>

      {/* Action buttons */}
      <div className="actions">
        <button
          type="button"
          className="copy-btn"
          onClick={handleCopy}
          disabled={!text.trim() || isOverLimit}
        >
          {copied ? 'Copied!' : 'Copy Text'}
        </button>
        <button
          type="button"
          className="clear-btn"
          onClick={handleClear}
          disabled={!text}
        >
          Clear
        </button>
      </div>
    </div>
  );
}

export default App;
