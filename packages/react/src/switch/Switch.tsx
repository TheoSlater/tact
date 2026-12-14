import { Switch as BaseSwitch } from '@base-ui/react/switch';
import { type ComponentProps, forwardRef } from 'react';
import { cx } from '../internal/cx.js';

export type SwitchProps = Omit<ComponentProps<typeof BaseSwitch.Root>, 'className'> & {
  className?: string | undefined;
};

/** On/off control. Use it for settings that take effect immediately. */
export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  { className, ...props },
  ref,
) {
  return (
    <BaseSwitch.Root ref={ref} className={cx('tact-switch', className)} {...props}>
      <BaseSwitch.Thumb className="tact-switch-thumb" />
    </BaseSwitch.Root>
  );
});
