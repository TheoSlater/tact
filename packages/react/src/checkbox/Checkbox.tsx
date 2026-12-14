import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import { type ComponentProps, forwardRef } from 'react';
import { cx } from '../internal/cx.js';

export type CheckboxProps = Omit<ComponentProps<typeof BaseCheckbox.Root>, 'className'> & {
  className?: string | undefined;
};

/**
 * Checkbox. Wrap it in a <label> with text to make the whole row clickable.
 */
export const Checkbox = forwardRef<HTMLButtonElement, CheckboxProps>(function Checkbox(
  { className, ...props },
  ref,
) {
  return (
    <BaseCheckbox.Root ref={ref} className={cx('tact-checkbox', className)} {...props}>
      <BaseCheckbox.Indicator className="tact-checkbox-indicator">
        <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
          <path className="tact-checkbox-check" d="M2.5 6.2 5 8.5 9.5 3.8" />
          <path className="tact-checkbox-dash" d="M3 6h6" />
        </svg>
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );
});
