import { useAppSelector } from '@/core/store/hooks';
import { cn } from '@/core/utils/class.utils';
import { listChildVariants } from '@/core/variants/list.variants';
import { useSidebarContext } from '../hooks/use-sidebar-context';

const SidebarImage = () => {
  const { isOpen } = useAppSelector((state) => state.sidebar);
  const { item, isActive, isChild, isDropdown } = useSidebarContext();
  const Image = item?.Image;
  return Image ? (
    <div className="w-fit">
      <Image
        width={16}
        height={16}
        mode={isActive ? 'white' : 'green'}
        className={cn(
          listChildVariants({
            isOpen: !isChild ? true : isOpen ? true : false,
            isActive,
          }),
        )}
      />
    </div>
  ) : isDropdown ? null : (
    <div
      className={cn(
        listChildVariants({
          isOpen: !isChild ? true : isOpen ? true : false,
          isActive,
        }),
        'w-2 h-2 rounded-full bg-white',
        isActive ? 'bg-grey-50' : 'bg-green-600',
      )}
    ></div>
  );
};

export default SidebarImage;
