import { createContext, useContext } from 'react';

/**
 * The element overlays portal into. ThemeProvider sets it to its own subtree, so popups inherit
 * the scheme and token overrides. Null means "use document.body".
 *
 * Lives in internal/ (not theme/) so overlay bundles do not pull in the theme provider.
 */
export const PortalContainerContext = createContext<HTMLElement | null>(null);

export function usePortalContainer(): HTMLElement | undefined {
  return useContext(PortalContainerContext) ?? undefined;
}
