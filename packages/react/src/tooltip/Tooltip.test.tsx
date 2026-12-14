import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Tooltip } from './Tooltip.js';

describe('Tooltip', () => {
  it('shows its content when the trigger is focused', async () => {
    render(
      <Tooltip.Root>
        <Tooltip.Trigger>Info</Tooltip.Trigger>
        <Tooltip.Content>Saved automatically</Tooltip.Content>
      </Tooltip.Root>,
    );
    expect(screen.queryByText('Saved automatically')).toBeNull();

    fireEvent.focus(screen.getByRole('button', { name: 'Info' }));
    expect(await screen.findByText('Saved automatically')).toHaveClass('tact-tooltip');
  });
});
