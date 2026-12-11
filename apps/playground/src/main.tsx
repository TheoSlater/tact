"use client"

import React from 'react';
import { createRoot } from 'react-dom/client';
import { Button } from '@tact-ui/react';
import '@tact-ui/react/styles.css';
import '@tact-ui/react/button.css';
import './style.css';

function App() {
  const [dark, setDark] = React.useState(false);
  return (
    <main data-theme={dark ? 'dark' : 'light'}>
      <Button onClick={() => setDark(!dark)}>
        Switch to {dark ? 'light' : 'dark'} theme
      </Button>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
