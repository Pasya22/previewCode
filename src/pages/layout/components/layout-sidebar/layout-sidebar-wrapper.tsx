import usePath from '@/core/hooks/use-path';
import { useAppDispatch, useAppSelector } from '@/core/store/hooks';
import { setActive } from '@/core/store/slice/sidebar.slice';
import { cn } from '@/core/utils/class.utils';
import { ReactNode, useEffect } from 'react';
import SidebarProvider from './layout-sidebar-provider';

const SidebarWrapper = ({ children }: { children: ReactNode }) => {
  const dispatch = useAppDispatch();
  const path = usePath();
  const { isOpen, show } = useAppSelector((state) => state.sidebar);
  useEffect(() => {
    dispatch(setActive(path));
  }, [path]);
  return (
    <SidebarProvider>
      <div
        className={cn(
          isOpen ? 'w-[15%]' : 'w-[10%]',
          show ? '' : '-translate-x-full',
          'fixed h-screen flex flex-col transition-all duration-[500ms]',
        )}
      >
        <div className="relative h-screen flex flex-col gap-4 items-start bg-white dark:bg-grey-500">
          {children}
        </div>
      </div>
    </SidebarProvider>
  );
};

export default SidebarWrapper;
