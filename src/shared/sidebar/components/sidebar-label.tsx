import SidebarImage from './sidebar-image';
import SidebarName from './sidebar-name';

const SidebarLabel = () => {
  return (
    <div className="max-w-[80%] flex gap-2 items-center">
      <SidebarImage />
      <SidebarName />
    </div>
  );
};

export default SidebarLabel;
