import { useSectionContext } from '@/pages/layout/hooks/use-section-context';
import { MouseEvent, ReactNode } from 'react';

const SidebarSectionActionWrapper = ({ children }: { children: ReactNode }) => {
  const { setOpenSection } = useSectionContext();
  const sectionHandler = (event: MouseEvent) => {
    event.stopPropagation();
    event.preventDefault();
    setOpenSection?.((prev) => !prev);
  };
  return (
    <div
      onClick={sectionHandler}
      className="max-w-4/5 flex items-center justify-between px-3 hover:cursor-pointer"
    >
      {children}
    </div>
  );
};

export default SidebarSectionActionWrapper;
