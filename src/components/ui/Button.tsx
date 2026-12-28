import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cx } from '../../lib/cx';
import styles from './Button.module.scss';

export type ButtonVariant = 'primary' | 'amber' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface SharedButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

interface ButtonAsButtonProps
  extends SharedButtonProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> {
  to?: undefined;
}

interface ButtonAsLinkProps extends SharedButtonProps {
  to: string;
  ariaLabel?: string;
  onClick?: () => void;
}

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    className,
    children,
  } = props;

  const classes = cx(
    styles.button,
    styles[variant],
    styles[size],
    fullWidth && styles.fullWidth,
    className,
  );

  if (typeof props.to === 'string') {
    return (
      <Link
        to={props.to}
        className={classes}
        aria-label={props.ariaLabel}
        onClick={props.onClick}
      >
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, fullWidth: _fw, className: _c, to: _to, ...buttonAttrs } = props;
  return (
    <button type={buttonAttrs.type ?? 'button'} className={classes} {...buttonAttrs}>
      {children}
    </button>
  );
}
