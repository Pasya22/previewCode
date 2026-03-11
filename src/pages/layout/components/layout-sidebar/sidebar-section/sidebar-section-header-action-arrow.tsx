import { cn } from '@/core/utils/class.utils';
import { listChildVariants } from '@/core/variants/list.variants';
import { useSectionContext } from '@/pages/layout/hooks/use-section-context';
import Arrow from '@/shared/icon/arrow';
import { MouseEvent } from 'react';

const SidebarSectionHeaderActionArrow = () => {
  const { openSection, setOpenSection } = useSectionContext();
  const arrowHandler = (event: MouseEvent) => {
    event.stopPropagation();
    setOpenSection?.((prev) => !prev);
  };
  return (
    <Arrow
      width={16}
      height={16}
      mode={'white'}
      onClick={arrowHandler}
      className={cn(
        `transition-all duration-300 hover:cursor-pointer ease-in-out`,
        !openSection && 'rotate-180',
        listChildVariants({ isOpen: true }),
      )}
    />
  );
};

export default SidebarSectionHeaderActionArrow;
