import { Button as BaseButton } from '@base-ui/react/button';
import type { ComponentProps, CSSProperties } from 'react';
import styles from './Button.module.css';
import { useButtonDefaults, useTheme } from '../theme';
import { installRule, stableId } from '../styleRule';

export type SxProps = Record<string, unknown> | ((theme: ReturnType<typeof useTheme>) => Record<string, unknown>);
export type ButtonProps = ComponentProps<typeof BaseButton> & { sx?: SxProps };

export function Button({ className, type, sx, ...props }: ButtonProps) {
  const defaults=useButtonDefaults();
  const theme=useTheme();
  const sxObject=typeof sx==='function'?sx(theme):sx;
  const sxClass=sxObject?`tact-sx-${stableId(sxObject)}`:undefined;
  if(sxObject&&sxClass) installRule(`sx-${sxClass}`,`.${sxClass}`,sxObject);
  const overrideProps={...defaults,...props,type:type ?? defaults.type ?? 'button'};
  return <BaseButton className={(state) => {
    const custom = typeof className === 'function' ? className(state) : className;
    return [styles.button,'tact-button',sxClass,custom].filter(Boolean).join(' ');
  }} {...overrideProps} type={type ?? defaults.type ?? 'button'} />;
}
