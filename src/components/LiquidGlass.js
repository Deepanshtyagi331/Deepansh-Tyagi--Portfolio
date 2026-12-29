import React from 'react';

/**
 * Reusable Apple-inspired Liquid Glass surface wrapper using native CSS.
 * Variants: "dark" | "light" | "cta"
 */
export default function LiquidGlass({
  as: Component = 'div',
  variant = 'dark',
  interactive = false,
  className = '',
  children,
  ...props
}) {
  const variantClass =
    variant === 'light'
      ? 'liquid-glass-light'
      : variant === 'cta'
      ? 'liquid-glass-cta'
      : `liquid-glass ${interactive ? 'liquid-glass-interactive' : ''}`;

  return (
    <Component className={`${variantClass} ${className}`.trim()} {...props}>
      {children}
    </Component>
  );
}
