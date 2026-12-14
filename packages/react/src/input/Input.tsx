import { Input as BaseInput } from '@base-ui/react/input';
import { type ComponentProps, forwardRef } from 'react';
import { cx } from '../internal/cx.js';

export type InputProps = Omit<ComponentProps<typeof BaseInput>, 'className'> & {
  className?: string | undefined;
};

/**
 * Text input. Inside a Field.Root it gets its label, description and error wiring automatically.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, ...props },
  ref,
) {
  return <BaseInput ref={ref} className={cx('tact-input', className)} {...props} />;
});
