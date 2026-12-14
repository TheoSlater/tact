import { Popover as BasePopover } from '@base-ui/react/popover';
import { type ComponentProps, forwardRef } from 'react';
import { cx } from '../internal/cx.js';
import { usePortalContainer } from '../internal/portal-context.js';

type WithClass<P> = Omit<P, 'className'> & { className?: string | undefined };

const Root = BasePopover.Root;
const Trigger = forwardRef<
  HTMLButtonElement,
  WithClass<ComponentProps<typeof BasePopover.Trigger>>
>(function PopoverTrigger({ className, ...props }, ref) {
  return (
    <BasePopover.Trigger ref={ref} className={cx('tact-popover-trigger', className)} {...props} />
  );
});

export type PopoverContentProps = WithClass<ComponentProps<typeof BasePopover.Popup>> & {
  side?: ComponentProps<typeof BasePopover.Positioner>['side'];
  align?: ComponentProps<typeof BasePopover.Positioner>['align'];
  sideOffset?: number | undefined;
};

/** Portal, positioner and popup together. Renders inside the nearest ThemeProvider. */
const Content = forwardRef<HTMLDivElement, PopoverContentProps>(function PopoverContent(
  { className, side = 'bottom', align = 'center', sideOffset = 8, ...props },
  ref,
) {
  const container = usePortalContainer();
  return (
    <BasePopover.Portal container={container}>
      <BasePopover.Positioner
        className="tact-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
      >
        <BasePopover.Popup
          ref={ref}
          className={cx('tact-popup tact-popover', className)}
          {...props}
        />
      </BasePopover.Positioner>
    </BasePopover.Portal>
  );
});

const Title = forwardRef<HTMLHeadingElement, WithClass<ComponentProps<typeof BasePopover.Title>>>(
  function PopoverTitle({ className, ...props }, ref) {
    return (
      <BasePopover.Title ref={ref} className={cx('tact-popover-title', className)} {...props} />
    );
  },
);

const Description = forwardRef<
  HTMLParagraphElement,
  WithClass<ComponentProps<typeof BasePopover.Description>>
>(function PopoverDescription({ className, ...props }, ref) {
  return (
    <BasePopover.Description
      ref={ref}
      className={cx('tact-popover-description', className)}
      {...props}
    />
  );
});

const Close = forwardRef<HTMLButtonElement, WithClass<ComponentProps<typeof BasePopover.Close>>>(
  function PopoverClose({ className, ...props }, ref) {
    return (
      <BasePopover.Close ref={ref} className={cx('tact-popover-close', className)} {...props} />
    );
  },
);

/**
 * A floating panel anchored to a trigger, for small contextual content.
 * Closes on outside click and Escape. Focus returns to the trigger.
 */
export const Popover = { Root, Trigger, Content, Title, Description, Close };
