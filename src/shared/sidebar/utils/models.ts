import { listVariants } from '@/core/variants/list.variants';
import { ISidebarServer } from '@/pages/layout/hooks/use-sidebar';
import { VariantProps } from 'class-variance-authority';
import { ForwardRefExoticComponent, HTMLAttributes, ReactNode, RefAttributes } from 'react';
import { IconProps } from '../../icon/types';

export interface ISidebar extends Partial<ISidebarServer> {
  Image?: ForwardRefExoticComponent<IconProps & RefAttributes<SVGSVGElement>>;
  role?: string;
}

export interface SidebarProps extends VariantProps<typeof listVariants> {
  item: ISidebar;
  isDropdown: boolean;
  isChild: boolean;
  level: number;
  isDescendant: boolean;
  permissions: string[];
}

export interface SidebarListProps
  extends Omit<HTMLAttributes<HTMLAnchorElement>, 'title' | 'role'>,
    SidebarProps {}

export interface SidebarChild extends Omit<ISidebar, 'role' | 'child'> {}

export interface SidebarState {
  show: boolean;
  isOpen: boolean;
  active: string[];
}

export interface SidebarTooltipProps {
  children: ReactNode;
}

export interface SidebarCompProps {
  item: ISidebar;
  level: number;
  dataSidebar: ISidebarServer;
  permissions: string[];
}

export interface SidebarWrapperProps extends HTMLAttributes<HTMLAnchorElement> {}
