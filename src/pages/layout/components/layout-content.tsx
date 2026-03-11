import { useAppSelector } from '@/core/store/hooks';
import { cn } from '@/core/utils/class.utils';
import Loader from '@/shared/loader';
import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';

const LayoutContent = () => {
  const { isOpen, show } = useAppSelector((state) => state.sidebar);
  const { showNavbar } = useAppSelector((state) => state.navbar);
  return (
    <div
      className={cn(
        `px-2.5 relative transition-all duration-500 flex flex-col`,
        show ? (isOpen ? 'ml-[14.9%]' : 'ml-[10%]') : 'ml-0',
        showNavbar ? 'mt-[78px] h-[calc(100vh-100px)]' : 'mt-2 h-[98vh]',
      )}
    >
      <Suspense fallback={<Loader />}>
        <Outlet />
      </Suspense>
    </div>
  );
};

export default LayoutContent;
