import { VariantProps } from 'class-variance-authority';
import { HTMLAttributes } from 'react';
import { BreadcrumbVariants } from './variants';

export interface BreadcrumbItem {
  label: string;
  path: string;
  onClick?: () => void;
  disabled?: boolean;
}

export interface BreadcrumbProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof BreadcrumbVariants> {
  items?: BreadcrumbItem[];
}
