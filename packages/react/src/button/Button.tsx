import { Button as BaseButton } from '@base-ui/react/button';
import { type ComponentProps, forwardRef } from 'react';
import { cx } from '../internal/cx.js';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export type ButtonProps = Omit<ComponentProps<typeof BaseButton>, 'className'> & {
  /** @default 'primary' */
  variant?: ButtonVariant | undefined;
  /** @default 'md' */
  size?: ButtonSize | undefined;
  className?: string | undefined;
};

/**
 * A button for actions. Built on Base UI for focus, disabled and press behavior.
 * Styled only with `--tact-*` tokens, so it follows the theme it is placed in.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', className, ...props },
  ref,
) {
  return (
    <BaseButton
      ref={ref}
      className={cx('tact-button', className)}
      data-variant={variant}
      data-size={size}
      {...props}
    />
  );
});
