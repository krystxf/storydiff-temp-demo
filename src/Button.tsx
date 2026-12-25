import type { ComponentProps } from 'react';

type ButtonProps = ComponentProps<'button'> & { quiet?: boolean };

export const Button = ({ quiet = false, children, ...props }: ButtonProps) => (
  <button type="button" className={quiet ? 'button quiet' : 'button'} {...props}>
    <span aria-hidden="true">{children}</span>
  </button>
);
