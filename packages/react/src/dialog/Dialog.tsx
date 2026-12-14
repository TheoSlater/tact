import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { type ComponentProps, forwardRef } from 'react';
import { cx } from '../internal/cx.js';
import { usePortalContainer } from '../internal/portal-context.js';

type WithClass<P> = Omit<P, 'className'> & { className?: string | undefined };

const Root = BaseDialog.Root;
const Trigger = forwardRef<HTMLButtonElement, WithClass<ComponentProps<typeof BaseDialog.Trigger>>>(
  function DialogTrigger({ className, ...props }, ref) {
    return (
      <BaseDialog.Trigger ref={ref} className={cx('tact-dialog-trigger', className)} {...props} />
    );
  },
);

export type DialogContentProps = WithClass<ComponentProps<typeof BaseDialog.Popup>>;

/**
 * Modal dialog with a backdrop. Focus moves inside it, Escape and the backdrop close it,
 * and focus returns to the trigger.
 */
const Content = forwardRef<HTMLDivElement, DialogContentProps>(function DialogContent(
  { className, ...props },
  ref,
) {
  const container = usePortalContainer();
  return (
    <BaseDialog.Portal container={container}>
      <BaseDialog.Backdrop className="tact-dialog-backdrop" />
      <BaseDialog.Popup ref={ref} className={cx('tact-popup tact-dialog', className)} {...props} />
    </BaseDialog.Portal>
  );
});

const Title = forwardRef<HTMLHeadingElement, WithClass<ComponentProps<typeof BaseDialog.Title>>>(
  function DialogTitle({ className, ...props }, ref) {
    return <BaseDialog.Title ref={ref} className={cx('tact-dialog-title', className)} {...props} />;
  },
);

const Description = forwardRef<
  HTMLParagraphElement,
  WithClass<ComponentProps<typeof BaseDialog.Description>>
>(function DialogDescription({ className, ...props }, ref) {
  return (
    <BaseDialog.Description
      ref={ref}
      className={cx('tact-dialog-description', className)}
      {...props}
    />
  );
});

const Close = forwardRef<HTMLButtonElement, WithClass<ComponentProps<typeof BaseDialog.Close>>>(
  function DialogClose({ className, ...props }, ref) {
    return <BaseDialog.Close ref={ref} className={cx('tact-dialog-close', className)} {...props} />;
  },
);

export const Dialog = { Root, Trigger, Content, Title, Description, Close };
