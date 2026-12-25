import type { ReactNode } from 'react';

type BadgeProps = { children: ReactNode };

export const Badge = ({ children }: BadgeProps) => <span className="badge">{children}</span>;
