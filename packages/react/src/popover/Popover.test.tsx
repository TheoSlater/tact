import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ThemeProvider } from '../theme/index.js';
import { Popover } from './Popover.js';

function Example() {
  return (
    <Popover.Root>
      <Popover.Trigger>Open</Popover.Trigger>
      <Popover.Content>
        <Popover.Title>Share</Popover.Title>
        <Popover.Description>Anyone with the link can view.</Popover.Description>
        <Popover.Close>Done</Popover.Close>
      </Popover.Content>
    </Popover.Root>
  );
}

describe('Popover', () => {
  it('opens from the trigger and shows its content', async () => {
    render(<Example />);
    expect(screen.queryByText('Share')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Open' }));
    expect(await screen.findByText('Share')).toHaveClass('tact-popover-title');
    expect(screen.getByText('Anyone with the link can view.')).toBeInTheDocument();
  });

  it('closes from the close button', async () => {
    render(<Example />);
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Done' }));
    await waitFor(() => expect(screen.queryByText('Share')).toBeNull());
  });

  it('portals into the nearest ThemeProvider so the scheme applies', async () => {
    const { container } = render(
      <ThemeProvider scheme="dark">
        <Example />
      </ThemeProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));
    const popup = (await screen.findByText('Share')).closest('.tact-popup');
    const themed = container.querySelector('[data-theme="dark"]');
    expect(themed).not.toBeNull();
    expect(themed?.contains(popup ?? null)).toBe(true);
  });
});
