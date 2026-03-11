import { useAppSelector } from '@/core/store/hooks';
import { cn } from '@/core/utils/class.utils';
import { listChildVariants } from '@/core/variants/list.variants';
import { useSidebarContext } from '../hooks/use-sidebar-context';

const SidebarName = () => {
  const { isActive, item } = useSidebarContext();
  const { isOpen } = useAppSelector((state) => state.sidebar);
  return (
    <h6 className={cn('w-full truncate', listChildVariants({ isOpen, isActive }))}>{item?.name}</h6>
  );
};

export default SidebarName;
