import { Form as BaseForm } from '@base-ui/react/form';
import { type ComponentProps, forwardRef } from 'react';
import { cx } from '../internal/cx.js';

export type FormProps = Omit<ComponentProps<typeof BaseForm>, 'className'> & {
  className?: string | undefined;
};

/**
 * Coordinates validation for the Fields inside it. Errors appear on submit by default.
 * Use it around any group of Field.Root elements.
 */
export const Form = forwardRef<HTMLFormElement, FormProps>(function Form(
  { className, ...props },
  ref,
) {
  return <BaseForm ref={ref} className={cx('tact-form', className)} {...props} />;
});
