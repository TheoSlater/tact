import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { type ComponentProps, forwardRef } from 'react';
import { cx } from '../internal/cx.js';

type WithClass<P> = Omit<P, 'className'> & { className?: string | undefined };

const Root = forwardRef<HTMLDivElement, WithClass<ComponentProps<typeof BaseTabs.Root>>>(
  function TabsRoot({ className, ...props }, ref) {
    return <BaseTabs.Root ref={ref} className={cx('tact-tabs', className)} {...props} />;
  },
);

const List = forwardRef<HTMLDivElement, WithClass<ComponentProps<typeof BaseTabs.List>>>(
  function TabsList({ className, ...props }, ref) {
    return <BaseTabs.List ref={ref} className={cx('tact-tabs-list', className)} {...props} />;
  },
);

const Tab = forwardRef<HTMLButtonElement, WithClass<ComponentProps<typeof BaseTabs.Tab>>>(
  function TabsTab({ className, ...props }, ref) {
    return <BaseTabs.Tab ref={ref} className={cx('tact-tab', className)} {...props} />;
  },
);

const Panel = forwardRef<HTMLDivElement, WithClass<ComponentProps<typeof BaseTabs.Panel>>>(
  function TabsPanel({ className, ...props }, ref) {
    return <BaseTabs.Panel ref={ref} className={cx('tact-tabs-panel', className)} {...props} />;
  },
);

/**
 * Tabs for switching between related views. Arrow keys move between tabs.
 * The active underline is a transform, so switching never triggers layout.
 */
export const Tabs = { Root, List, Tab, Panel };
