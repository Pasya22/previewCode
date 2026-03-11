import { HTMLAttributes, ReactNode } from 'react';

export interface CardProps {
  className?: string;
  children: ReactNode;
}

export type EnhancedCardProps = CardProps & HTMLAttributes<HTMLDivElement>;
