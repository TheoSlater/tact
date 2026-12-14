import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Select } from './Select.js';

function Example({ onValueChange }: { onValueChange?: (value: string | null) => void }) {
  return (
    <Select.Root
      defaultValue="sm"
      items={[
        { value: 'sm', label: 'Small' },
        { value: 'lg', label: 'Large' },
      ]}
      onValueChange={onValueChange}
    >
      <Select.Trigger aria-label="Size">
        <Select.Value />
      </Select.Trigger>
      <Select.Content>
        <Select.Item value="sm">Small</Select.Item>
        <Select.Item value="lg">Large</Select.Item>
      </Select.Content>
    </Select.Root>
  );
}

describe('Select', () => {
  it('shows the default value on the trigger', () => {
    render(<Example />);
    expect(screen.getByRole('combobox', { name: 'Size' })).toHaveTextContent('Small');
  });

  it('chooses an option and reports the change', async () => {
    const onValueChange = vi.fn();
    render(<Example onValueChange={onValueChange} />);

    fireEvent.click(screen.getByRole('combobox', { name: 'Size' }));
    const option = await screen.findByRole('option', { name: 'Large' });
    // A mouse selection is a press followed by a click.
    fireEvent.pointerDown(option);
    fireEvent.click(option);

    expect(onValueChange).toHaveBeenCalledWith('lg', expect.anything());
    expect(screen.getByRole('combobox', { name: 'Size' })).toHaveTextContent('Large');
  });
});
