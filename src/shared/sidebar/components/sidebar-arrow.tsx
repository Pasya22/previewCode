import { useAppSelector } from '@/core/store/hooks';
import { cn } from '@/core/utils/class.utils';
import { listChildVariants } from '@/core/variants/list.variants';
import Arrow from '@/shared/icon/arrow';
import { MouseEvent } from 'react';
import { useSidebarContext } from '../hooks/use-sidebar-context';

const SidebarArrow = () => {
  const { isOpen } = useAppSelector((state) => state.sidebar);
  const { setShow, show, isActive } = useSidebarContext();
  const arrowHandler = (event: MouseEvent) => {
    event.stopPropagation();
    event.preventDefault();
    setShow?.((prev) => !prev);
  };
  return (
    <Arrow
      width={16}
      height={16}
      onClick={arrowHandler}
      mode={isActive ? 'white' : 'green'}
      className={cn(
        `transition-all duration-300`,
        !show && 'rotate-180',
        listChildVariants({ isOpen, isActive }),
      )}
    />
  );
};

export default SidebarArrow;
