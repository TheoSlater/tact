import { Button as BaseButton } from '@base-ui/react/button';
import type { ComponentProps } from 'react';
import styles from './Button.module.css';

export type ButtonProps = ComponentProps<typeof BaseButton>;

export function Button({ className, type = 'button', ...props }: ButtonProps) {
  return <BaseButton {...props} className={(state) => {
    const custom = typeof className === 'function' ? className(state) : className;
    return [styles.button, custom].filter(Boolean).join(' ');
  }} type={type} />;
}
