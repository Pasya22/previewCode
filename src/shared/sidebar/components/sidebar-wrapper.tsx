import { useAppSelector } from '@/core/store/hooks';
import { cn } from '@/core/utils/class.utils';
import { HoverMode, listVariants } from '@/core/variants/list.variants';
import { MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { useSidebarContext } from '../hooks/use-sidebar-context';
import { SidebarWrapperProps } from '../utils/models';

const SidebarWrapper = ({ className, children, onClick, ...props }: SidebarWrapperProps) => {
  const { isOpen } = useAppSelector((state) => state.sidebar);
  const { item, setShow, isDropdown, isActive, isChild } = useSidebarContext();
  const { is_parent, path } = item!;
  const linkHandler = (e: MouseEvent<HTMLAnchorElement>) => {
    if (is_parent || isDropdown) {
      e.preventDefault();
      e.stopPropagation();
      setShow?.((prev) => !prev);
    }
    onClick?.(e);
  };

  const hasChildren = item.child && item.child.length > 0;
  const parent = hasChildren && !isChild;

  return (
    <Link
      to={path!}
      onClick={linkHandler}
      className={cn(
        listVariants({ isOpen }),
        HoverMode({ mode: 'primary' }),
        'w-full px-3 flex items-center justify-between',
        Image ? 'text-base' : 'text-sm',
        className,
      )}
      {...props}
    >
      {parent ? null : isActive ? (
        <div className="absolute left-0 h-full w-[5px] rounded-full bg-green-600" />
      ) : null}

      {children}
    </Link>
  );
};

export default SidebarWrapper;
