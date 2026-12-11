import React from 'react';
import { createRoot } from 'react-dom/client';
import { Button, ThemeProvider, useColorScheme } from '@tact-ui/react';
import { theme } from './theme';
import '@tact-ui/react/styles.css';
import '@tact-ui/react/button.css';
import './style.css';

function Demo() {
  const { mode, setMode } = useColorScheme();
  return (
    <main>
      <h1>Tact theme playground</h1>
      <p>Theme tokens, CSS overrides and instance styles.</p>
      <nav aria-label="Colour scheme">
        {(['light', 'dark', 'system'] as const).map((value) => (
          <button key={value} onClick={() => setMode(value)} aria-pressed={mode === value}>{value}</button>
        ))}
      </nav>
      <section>
        <Button sx={{ borderRadius: 16, paddingInline: 24 }}>Instance sx</Button>
        <Button className="playground-button">CSS class override</Button>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<ThemeProvider theme={theme} defaultMode="system"><Demo /></ThemeProvider>);
