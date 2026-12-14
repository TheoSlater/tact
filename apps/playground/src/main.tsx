import '@tact-ui/react/styles.css';
import { Button } from '@tact-ui/react/button';
import { Checkbox } from '@tact-ui/react/checkbox';
import { Field } from '@tact-ui/react/field';
import { Form } from '@tact-ui/react/form';
import { Input } from '@tact-ui/react/input';
import { Switch } from '@tact-ui/react/switch';
import { Tabs } from '@tact-ui/react/tabs';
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

const heading = { margin: 0, fontSize: 'var(--tact-font-size-md)', fontWeight: 500 } as const;
const muted = { margin: 0, color: 'var(--tact-color-muted)' } as const;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ display: 'grid', gap: 'var(--tact-space-3)', justifyItems: 'start' }}>
      <p style={muted}>{title}</p>
      {children}
    </section>
  );
}

function App() {
  return (
    <ThemeProvider storageKey="tact-playground">
      <main
        style={{
          minHeight: '100vh',
          boxSizing: 'border-box',
          padding: 'var(--tact-space-8)',
          display: 'grid',
          gap: 'var(--tact-space-6)',
          alignContent: 'start',
          background: 'var(--tact-color-background)',
          color: 'var(--tact-color-foreground)',
          fontFamily: 'var(--tact-font-family)',
        }}
      >
        <h1 style={heading}>Tact</h1>
        <SchemePicker />

        <Section title="Button">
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
        </Section>

        <Section title="Form">
          <Form style={{ display: 'grid', gap: 'var(--tact-space-4)', width: 'min(320px, 100%)' }}>
            <Field.Root>
              <Field.Label>Email</Field.Label>
              <Input type="email" required placeholder="you@example.com" />
              <Field.Description>We never share it.</Field.Description>
              <Field.Error match="valueMissing">Email is required.</Field.Error>
            </Field.Root>
            {/* biome-ignore lint/a11y/noLabelWithoutControl: Checkbox is a Base UI control the rule cannot see */}
            <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--tact-space-2)' }}>
              <Checkbox defaultChecked /> Remember me
            </label>
            {/* biome-ignore lint/a11y/noLabelWithoutControl: Switch is a Base UI control the rule cannot see */}
            <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--tact-space-2)' }}>
              <Switch defaultChecked /> Email updates
            </label>
            <Button type="submit">Sign in</Button>
          </Form>
        </Section>

        <Section title="Tabs">
          <Tabs.Root defaultValue="overview" style={{ width: 'min(420px, 100%)' }}>
            <Tabs.List>
              <Tabs.Tab value="overview">Overview</Tabs.Tab>
              <Tabs.Tab value="usage">Usage</Tabs.Tab>
              <Tabs.Tab value="billing">Billing</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel value="overview">Your project at a glance.</Tabs.Panel>
            <Tabs.Panel value="usage">Requests and storage this month.</Tabs.Panel>
            <Tabs.Panel value="billing">Plan and invoices.</Tabs.Panel>
          </Tabs.Root>
        </Section>

        <Section title="Scoped theme override">
          <ThemeProvider theme={{ colors: { primary: '#4f46e5', primaryForeground: '#ffffff' } }}>
            <Button>Indigo primary</Button>
          </ThemeProvider>
        </Section>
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
