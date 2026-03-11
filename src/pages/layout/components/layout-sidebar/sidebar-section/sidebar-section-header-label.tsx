import { useSectionContext } from '@/pages/layout/hooks/use-section-context';

const SidebarSectionActionLabel = () => {
  const { section } = useSectionContext();
  return (
    <h6 className="align-middle truncate text-sm font-regular text-green-500 dark:text-neutral-50">
      {section?.name.toUpperCase()}
    </h6>
  );
};

export default SidebarSectionActionLabel;
