import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Field } from '../field/index.js';
import { Input } from '../input/index.js';
import { Form } from './Form.js';

describe('Form', () => {
  it('blocks submit and shows field errors while a field is invalid', () => {
    const onSubmit = vi.fn();
    render(
      <Form onSubmit={onSubmit}>
        <Field.Root>
          <Field.Label>Name</Field.Label>
          <Input required />
          <Field.Error match="valueMissing">Name is required.</Field.Error>
        </Field.Root>
        <button type="submit">Save</button>
      </Form>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByText('Name is required.')).toBeInTheDocument();
  });
});
