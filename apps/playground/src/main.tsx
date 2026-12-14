import '@tact-ui/react/styles.css';
import { Button } from '@tact-ui/react/button';
import { type ColorScheme, ThemeProvider, useColorScheme } from '@tact-ui/react/theme';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

const schemes: ColorScheme[] = ['system', 'light', 'dark'];

function SchemePicker() {
  const { scheme, setScheme } = useColorScheme();
  return (
    <fieldset
      style={{ display: 'flex', gap: 'var(--tact-space-2)', border: 0, margin: 0, padding: 0 }}
    >
      <legend className="sr-only">Color scheme</legend>
      {schemes.map((s) => (
        <Button
          key={s}
          variant={scheme === s ? 'primary' : 'secondary'}
          aria-pressed={scheme === s}
          onClick={() => setScheme(s)}
        >
          {s}
        </Button>
      ))}
    </fieldset>
  );
}

function App() {
  return (
    <ThemeProvider storageKey="tact-playground">
      <main
        style={{
          minHeight: '100vh',
          padding: 'var(--tact-space-8)',
          display: 'grid',
          gap: 'var(--tact-space-4)',
          background: 'var(--tact-color-background)',
          fontFamily: 'var(--tact-font-family)',
          color: 'var(--tact-color-foreground)',
        }}
      >
        <h1 style={{ margin: 0, fontSize: 'var(--tact-font-size-lg)' }}>Tact foundation</h1>
        <SchemePicker />

        <section style={{ display: 'grid', gap: 'var(--tact-space-3)', justifyItems: 'start' }}>
          <p style={{ color: 'var(--tact-color-muted)', margin: 0 }}>Button variants</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--tact-space-2)' }}>
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button disabled>Disabled</Button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--tact-space-2)' }}>
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
        </section>

        <ThemeProvider theme={{ colors: { primary: '#4f46e5', primaryForeground: '#ffffff' } }}>
          <section style={{ display: 'grid', gap: 'var(--tact-space-2)', justifyItems: 'start' }}>
            <p style={{ color: 'var(--tact-color-muted)', margin: 0 }}>Scoped theme override</p>
            <Button>Indigo primary</Button>
          </section>
        </ThemeProvider>
      </main>
    </ThemeProvider>
  );
}

const container = document.getElementById('root');
if (!container) throw new Error('Missing #root element');

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
