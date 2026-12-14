import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Form } from '../form/index.js';
import { Input } from '../input/index.js';
import { Field } from './Field.js';

describe('Field', () => {
  it('links the label and description to the control', () => {
    render(
      <Field.Root>
        <Field.Label>Email</Field.Label>
        <Input type="email" />
        <Field.Description>We never share it.</Field.Description>
      </Field.Root>,
    );
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAccessibleDescription('We never share it.');
    expect(input).toHaveClass('tact-input');
  });

  it('shows the error after a submit with the control empty', () => {
    render(
      <Form>
        <Field.Root>
          <Field.Label>Name</Field.Label>
          <Input required />
          <Field.Error match="valueMissing">Name is required.</Field.Error>
        </Field.Root>
        <button type="submit">Save</button>
      </Form>,
    );
    expect(screen.queryByText('Name is required.')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(screen.getByText('Name is required.')).toHaveClass('tact-field-error');
    expect(screen.getByLabelText('Name')).toHaveAttribute('data-invalid');
  });
});
