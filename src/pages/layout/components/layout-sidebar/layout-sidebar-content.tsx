import { LIST_SECTION } from '@/core/constant/section.constant';
import SidebarSection from './sidebar-section';

const SidebarContent = () => {
  return (
    <div className="w-full h-[76%] overflow-y-auto">
      {LIST_SECTION.map((section, index) => {
        return <SidebarSection section={section} key={`section-${index} -${section.id}`} />;
      })}
    </div>
  );
};

export default SidebarContent;
