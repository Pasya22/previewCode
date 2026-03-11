import { createContext, useContext } from 'react';
import { ISection } from './use-section';

export interface LayoutSidebarContext {
  search: string;
  setSearch: (value: string) => void;
  dataSection: ISection[];
  refetchSection: () => void;
}

export const LayoutSidebarContext = createContext<LayoutSidebarContext | null>(null);

export const useLayoutSidebarContext = () => {
  const context = useContext(LayoutSidebarContext);
  if (!context) {
    throw new Error('LayoutSidebar Context must be used within a Layout Sidebar Provider');
  }
  return context;
};
