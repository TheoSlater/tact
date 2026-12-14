import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ThemeProvider } from '../theme/index.js';
import { Dialog } from './Dialog.js';

function Example() {
  return (
    <Dialog.Root>
      <Dialog.Trigger>Delete</Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Title>Delete project?</Dialog.Title>
        <Dialog.Description>This cannot be undone.</Dialog.Description>
        <Dialog.Close>Cancel</Dialog.Close>
      </Dialog.Content>
    </Dialog.Root>
  );
}

describe('Dialog', () => {
  it('opens as a modal dialog with its title', async () => {
    render(<Example />);
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));

    const dialog = await screen.findByRole('dialog', { name: 'Delete project?' });
    expect(dialog).toHaveClass('tact-dialog', 'tact-popup');
    expect(screen.getByText('This cannot be undone.')).toBeInTheDocument();
  });

  it('closes on Escape', async () => {
    render(<Example />);
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    await screen.findByRole('dialog');

    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  });

  it('renders inside the nearest ThemeProvider', async () => {
    const { container } = render(
      <ThemeProvider scheme="dark">
        <Example />
      </ThemeProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    const dialog = await screen.findByRole('dialog');
    expect(container.querySelector('[data-theme="dark"]')?.contains(dialog)).toBe(true);
  });
});
