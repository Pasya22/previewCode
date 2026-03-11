import { createContext, Dispatch, SetStateAction, useContext } from 'react';
import { SidebarProps } from '../utils/models';

export interface ISidebarPropsContext extends Omit<SidebarProps, 'isActive' | 'isOpen'> {}

export interface ISidebarValueContext {
  isActive: boolean;
  show: boolean;
  openConfirm: boolean;
  openConfiguration: boolean;
}

export interface ISidebarActionContext {
  setShow: Dispatch<SetStateAction<boolean>>;
  openModalConfirm: VoidFunction;
  closeModalConfirm: VoidFunction;
  openModalConfiguration: VoidFunction;
  closeModalConfiguration: VoidFunction;
}

export const SidebarPropsContext = createContext<ISidebarPropsContext | null>(null);
export const SidebarValueContext = createContext<ISidebarValueContext | null>(null);
export const SidebarActionContext = createContext<ISidebarActionContext | null>(null);

export const useSidebarContext = () => {
  const sidebarPropsContext = useContext(SidebarPropsContext);
  const sidebarValueContext = useContext(SidebarValueContext);
  const sidebarActionContext = useContext(SidebarActionContext);
  if (!sidebarPropsContext && !sidebarValueContext && !sidebarActionContext) {
    throw new Error('Sidebar Context must be used within a Sidebar Provider');
  }
  return {
    ...sidebarPropsContext,
    ...sidebarValueContext,
    ...sidebarActionContext,
  };
};
