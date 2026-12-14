import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Checkbox } from './Checkbox.js';

describe('Checkbox', () => {
  it('toggles on click and reports the new value', () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox aria-label="Accept" onCheckedChange={onCheckedChange} />);
    const box = screen.getByRole('checkbox', { name: 'Accept' });

    expect(box).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(box);
    expect(box).toHaveAttribute('aria-checked', 'true');
    expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything());
  });

  it('is labelled by a wrapping label', () => {
    render(
      // biome-ignore lint/a11y/noLabelWithoutControl: Checkbox is a Base UI control the rule cannot see
      <label>
        <Checkbox /> Accept terms
      </label>,
    );
    const box = screen.getByRole('checkbox');
    expect(box).toHaveClass('tact-checkbox');
    expect(box.closest('label')).toHaveTextContent('Accept terms');
  });
});
