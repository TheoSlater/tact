import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Input } from './Input.js';

describe('Input', () => {
  it('renders a text input with the base class', () => {
    render(<Input aria-label="Name" />);
    const input = screen.getByRole('textbox', { name: 'Name' });
    expect(input).toHaveClass('tact-input');
  });

  it('reports value changes', () => {
    const onValueChange = vi.fn();
    render(<Input aria-label="Name" onValueChange={onValueChange} />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Ada' } });
    expect(onValueChange).toHaveBeenCalledWith('Ada', expect.anything());
  });

  it('forwards the ref to the input element', () => {
    const ref = { current: null as HTMLInputElement | null };
    render(<Input aria-label="Name" ref={ref} />);
    expect(ref.current).toBe(screen.getByRole('textbox'));
  });
});
