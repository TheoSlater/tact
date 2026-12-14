import { Select as BaseSelect } from '@base-ui/react/select';
import { type ComponentProps, forwardRef } from 'react';
import { cx } from '../internal/cx.js';
import { usePortalContainer } from '../internal/portal-context.js';

type WithClass<P> = Omit<P, 'className'> & { className?: string | undefined };

const Root = BaseSelect.Root;
const Value = BaseSelect.Value;

const Trigger = forwardRef<HTMLButtonElement, WithClass<ComponentProps<typeof BaseSelect.Trigger>>>(
  function SelectTrigger({ className, children, ...props }, ref) {
    return (
      <BaseSelect.Trigger ref={ref} className={cx('tact-select-trigger', className)} {...props}>
        {children}
        <svg
          className="tact-select-chevron"
          viewBox="0 0 12 12"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M3 4.5 6 7.5 9 4.5" />
        </svg>
      </BaseSelect.Trigger>
    );
  },
);

export type SelectContentProps = WithClass<ComponentProps<typeof BaseSelect.Popup>> & {
  sideOffset?: number | undefined;
};

/** The list of options. Renders inside the nearest ThemeProvider. */
const Content = forwardRef<HTMLDivElement, SelectContentProps>(function SelectContent(
  { className, sideOffset = 4, ...props },
  ref,
) {
  const container = usePortalContainer();
  return (
    <BaseSelect.Portal container={container}>
      <BaseSelect.Positioner className="tact-positioner" sideOffset={sideOffset}>
        <BaseSelect.Popup
          ref={ref}
          className={cx('tact-popup tact-select', className)}
          {...props}
        />
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  );
});

const Item = forwardRef<HTMLDivElement, WithClass<ComponentProps<typeof BaseSelect.Item>>>(
  function SelectItem({ className, children, ...props }, ref) {
    return (
      <BaseSelect.Item ref={ref} className={cx('tact-select-item', className)} {...props}>
        <BaseSelect.ItemText>{children}</BaseSelect.ItemText>
        <BaseSelect.ItemIndicator className="tact-select-indicator">
          <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
            <path d="M2.5 6.2 5 8.5 9.5 3.8" />
          </svg>
        </BaseSelect.ItemIndicator>
      </BaseSelect.Item>
    );
  },
);

/**
 * Pick one option from a list. The trigger shows the chosen value.
 * Use it when there are more than about five options; use Tabs or radio-like controls otherwise.
 */
export const Select = { Root, Value, Trigger, Content, Item };
