import { Field as BaseField } from '@base-ui/react/field';
import { type ComponentProps, forwardRef } from 'react';
import { cx } from '../internal/cx.js';

type WithClass<P> = Omit<P, 'className'> & { className?: string | undefined };

type RootProps = WithClass<ComponentProps<typeof BaseField.Root>>;
type LabelProps = WithClass<ComponentProps<typeof BaseField.Label>>;
type DescriptionProps = WithClass<ComponentProps<typeof BaseField.Description>>;
type ErrorProps = WithClass<ComponentProps<typeof BaseField.Error>>;

const Root = forwardRef<HTMLDivElement, RootProps>(function FieldRoot(
  { className, ...props },
  ref,
) {
  return <BaseField.Root ref={ref} className={cx('tact-field', className)} {...props} />;
});

const Label = forwardRef<HTMLLabelElement, LabelProps>(function FieldLabel(
  { className, ...props },
  ref,
) {
  return <BaseField.Label ref={ref} className={cx('tact-field-label', className)} {...props} />;
});

const Description = forwardRef<HTMLParagraphElement, DescriptionProps>(function FieldDescription(
  { className, ...props },
  ref,
) {
  return (
    <BaseField.Description
      ref={ref}
      className={cx('tact-field-description', className)}
      {...props}
    />
  );
});

const FieldError = forwardRef<HTMLDivElement, ErrorProps>(function FieldError(
  { className, ...props },
  ref,
) {
  return <BaseField.Error ref={ref} className={cx('tact-field-error', className)} {...props} />;
});

/**
 * Groups a label, control, description and error. Controls inside it are linked to the label
 * and error automatically, and validation state flows to them.
 */
export const Field = { Root, Label, Description, Error: FieldError };
export type { RootProps as FieldRootProps };
