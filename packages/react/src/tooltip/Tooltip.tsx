import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import { type ComponentProps, forwardRef } from 'react';
import { cx } from '../internal/cx.js';
import { usePortalContainer } from '../internal/portal-context.js';

type WithClass<P> = Omit<P, 'className'> & { className?: string | undefined };

const Root = BaseTooltip.Root;
const Trigger = forwardRef<
  HTMLButtonElement,
  WithClass<ComponentProps<typeof BaseTooltip.Trigger>>
>(function TooltipTrigger({ className, ...props }, ref) {
  return (
    <BaseTooltip.Trigger ref={ref} className={cx('tact-tooltip-trigger', className)} {...props} />
  );
});

export type TooltipContentProps = WithClass<ComponentProps<typeof BaseTooltip.Popup>> & {
  side?: ComponentProps<typeof BaseTooltip.Positioner>['side'];
  align?: ComponentProps<typeof BaseTooltip.Positioner>['align'];
  sideOffset?: number | undefined;
};

/** Short hint shown on hover or focus. Keep the text to a few words. */
const Content = forwardRef<HTMLDivElement, TooltipContentProps>(function TooltipContent(
  { className, side = 'top', align = 'center', sideOffset = 6, ...props },
  ref,
) {
  const container = usePortalContainer();
  return (
    <BaseTooltip.Portal container={container}>
      <BaseTooltip.Positioner
        className="tact-positioner tact-tooltip-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
      >
        <BaseTooltip.Popup
          ref={ref}
          className={cx('tact-popup tact-tooltip', className)}
          {...props}
        />
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  );
});

export const Tooltip = { Root, Trigger, Content };
