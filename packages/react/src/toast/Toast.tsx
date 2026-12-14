import { Toast as BaseToast } from '@base-ui/react/toast';
import { type ReactNode, useMemo } from 'react';
import { usePortalContainer } from '../internal/portal-context.js';

export type ToastOptions = {
  title?: ReactNode;
  description?: ReactNode;
  /** Milliseconds before auto-dismiss. Base UI's default applies when omitted. */
  timeout?: number | undefined;
};

/** Wrap the app once. Toasts are rendered by Toast.Viewport and created with useToast(). */
const Provider = BaseToast.Provider;

function CloseIcon() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <path d="M3 3 9 9M9 3 3 9" />
    </svg>
  );
}

/**
 * Renders the stack of active toasts, portaled into the nearest ThemeProvider.
 * Place it once, inside Toast.Provider.
 */
function Viewport({ className }: { className?: string | undefined }) {
  const { toasts } = BaseToast.useToastManager();
  const container = usePortalContainer();
  return (
    <BaseToast.Portal container={container}>
      <BaseToast.Viewport className={`tact-toast-viewport${className ? ` ${className}` : ''}`}>
        {toasts.map((toast) => (
          <BaseToast.Root key={toast.id} toast={toast} className="tact-toast">
            <BaseToast.Content className="tact-toast-content">
              {toast.title ? (
                <BaseToast.Title className="tact-toast-title">{toast.title}</BaseToast.Title>
              ) : null}
              {toast.description ? (
                <BaseToast.Description className="tact-toast-description">
                  {toast.description}
                </BaseToast.Description>
              ) : null}
            </BaseToast.Content>
            <BaseToast.Close className="tact-toast-close" aria-label="Dismiss">
              <CloseIcon />
            </BaseToast.Close>
          </BaseToast.Root>
        ))}
      </BaseToast.Viewport>
    </BaseToast.Portal>
  );
}

/** Show and dismiss toasts from anywhere inside Toast.Provider. */
function useToast() {
  const { add, close } = BaseToast.useToastManager();
  return useMemo(
    () => ({
      add: (options: ToastOptions) => add(options),
      close: (id?: string) => close(id),
    }),
    [add, close],
  );
}

export const Toast = { Provider, Viewport };
export { useToast };
