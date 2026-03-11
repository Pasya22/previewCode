import { useAppSelector } from '@/core/store/hooks';
import { cn } from '@/core/utils/class.utils';
import React from 'react';

const NavbarWrapper = ({ children }: { children: React.ReactNode }) => {
  const { show } = useAppSelector((state) => state.sidebar);
  const { showNavbar } = useAppSelector((state) => state.navbar);
  return (
    <div
      className={cn(
        `fixed z-[1000] px-5 h-[68px] bg-neutral-100 dark:bg-grey-600 dark:border-b-grey-500 transition-all duration-500 flex justify-between items-center flex-shrink-0`,
        show ? 'ml-[15.5%] w-[85%] rounded-[4px]' : 'ml-0 w-full',
        showNavbar ? 'translate-y-0' : '-translate-y-full',
      )}
    >
      {children}
    </div>
  );
};

export default NavbarWrapper;
