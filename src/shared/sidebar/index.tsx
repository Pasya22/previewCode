import SidebarList from './components/sidebar-list';
import { SidebarCompProps } from './utils/models';

const SidebarComp = ({ item, dataSidebar, level = 0 }: SidebarCompProps) => {
  const hasChildren = item.child && item.child.length > 0;

  if (hasChildren) {
    return (
      <SidebarList
        isChild={level === 0 ? false : true}
        item={item}
        level={level}
        isDropdown={true}
        permissions={dataSidebar?.permissions as string[]}
        isDescendant={false}
      >
        {item.child?.map((item) => (
          <SidebarComp
            key={item.path}
            item={item}
            level={level + 1}
            dataSidebar={dataSidebar}
            permissions={dataSidebar?.permissions as string[]}
          />
        ))}
      </SidebarList>
    );
  } else {
    return (
      <SidebarList
        permissions={dataSidebar?.permissions as string[]}
        level={level}
        item={item}
        isChild={level === 0 ? false : true}
        isDescendant={false}
        isDropdown={false}
      />
    );
  }
};

export default SidebarComp;
