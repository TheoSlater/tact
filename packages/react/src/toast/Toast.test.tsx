import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Toast, useToast } from './Toast.js';

// useToast must run inside Toast.Provider, so the buttons are children of it.
function Notifier({ title, description }: { title: string; description?: string | undefined }) {
  const toast = useToast();
  return (
    <>
      <button type="button" onClick={() => toast.add({ title, description })}>
        Add {title}
      </button>
      <button type="button" onClick={() => toast.close()}>
        Clear
      </button>
    </>
  );
}

function App({ title, description }: { title: string; description?: string | undefined }) {
  return (
    <Toast.Provider>
      <Notifier title={title} description={description} />
      <Toast.Viewport />
    </Toast.Provider>
  );
}

describe('Toast', () => {
  it('shows a toast with its title and description when added', async () => {
    render(<App title="Saved" description="Your changes are live." />);
    fireEvent.click(screen.getByRole('button', { name: 'Add Saved' }));

    expect(await screen.findByText('Saved')).toHaveClass('tact-toast-title');
    expect(screen.getByText('Your changes are live.')).toHaveClass('tact-toast-description');
  });

  it('dismisses a toast from its close button', async () => {
    render(<App title="Saved" />);
    fireEvent.click(screen.getByRole('button', { name: 'Add Saved' }));
    // Base UI hides the close button from assistive tech until the toast is focused or hovered.
    const toast = await screen.findByRole('dialog');
    fireEvent.focus(toast);
    fireEvent.click(await screen.findByRole('button', { name: 'Dismiss' }));

    await waitFor(() => expect(screen.queryByText('Saved')).toBeNull());
  });

  it('closes every toast through the close method', async () => {
    render(<App title="One" />);
    fireEvent.click(screen.getByRole('button', { name: 'Add One' }));
    await screen.findByText('One');

    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
    });
    await waitFor(() => expect(screen.queryByText('One')).toBeNull());
  });
});
