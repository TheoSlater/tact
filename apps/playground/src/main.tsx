import '@tact-ui/react/styles.css';
import { applyColorScheme, type ColorScheme } from '@tact-ui/react';
import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';

const schemes: ColorScheme[] = ['system', 'light', 'dark'];

function App() {
  const [scheme, setScheme] = useState<ColorScheme>('system');

  const choose = (next: ColorScheme) => {
    setScheme(next);
    applyColorScheme(next);
  };

  return (
    <main style={{ padding: 'var(--tact-space-8)', display: 'grid', gap: 'var(--tact-space-4)' }}>
      <h1 style={{ margin: 0, fontSize: 'var(--tact-font-size-lg)' }}>Tact foundation</h1>
      <fieldset
        style={{ display: 'flex', gap: 'var(--tact-space-2)', border: 0, margin: 0, padding: 0 }}
      >
        <legend className="sr-only">Color scheme</legend>
        {schemes.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={scheme === s}
            onClick={() => choose(s)}
            style={{
              padding: 'var(--tact-space-2) var(--tact-space-3)',
              border: 'var(--tact-border-width) solid var(--tact-color-border-strong)',
              borderRadius: 'var(--tact-radius-md)',
              background: scheme === s ? 'var(--tact-color-primary)' : 'var(--tact-color-surface)',
              color:
                scheme === s
                  ? 'var(--tact-color-primary-foreground)'
                  : 'var(--tact-color-foreground)',
              font: 'inherit',
              cursor: 'pointer',
            }}
          >
            {s}
          </button>
        ))}
      </fieldset>
      <p style={{ color: 'var(--tact-color-muted)', margin: 0 }}>
        Tokens resolve through <code>light-dark()</code>. Switching scheme changes no React state
        beyond this button.
      </p>
      <div
        style={{
          padding: 'var(--tact-space-4)',
          background: 'var(--tact-color-surface-raised)',
          border: 'var(--tact-border-width) solid var(--tact-color-border)',
          borderRadius: 'var(--tact-radius-lg)',
          boxShadow: 'var(--tact-shadow-sm)',
        }}
      >
        <span style={{ color: 'var(--tact-color-accent)' }}>Accent</span> ·{' '}
        <span style={{ color: 'var(--tact-color-success)' }}>Success</span> ·{' '}
        <span style={{ color: 'var(--tact-color-warning)' }}>Warning</span> ·{' '}
        <span style={{ color: 'var(--tact-color-danger)' }}>Danger</span>
      </div>
    </main>
  );
}

const container = document.getElementById('root');
if (!container) throw new Error('Missing #root element');

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
