import type { ComponentProps } from 'react';

type ButtonProps = ComponentProps<'button'> & { quiet?: boolean };

export const Button = ({ quiet = false, ...props }: ButtonProps) => (
  <button type="button" className={quiet ? 'button quiet' : 'button'} {...props} />
);
