import { useSidebarContext } from '../hooks/use-sidebar-context';
import SidebarArrow from './sidebar-arrow';
import SidebarMenu from './sidebar-menu';

const SidebarAction = () => {
  const { item, isDescendant, isDropdown } = useSidebarContext();

  const id = item?.id;
  const is_parent = item?.is_parent;

  return id || isDropdown ? (
    <div className="flex items-center gap-2">
      {is_parent || isDropdown ? <SidebarArrow /> : null}
      {!isDescendant && id ? <SidebarMenu /> : null}
    </div>
  ) : null;
};

export default SidebarAction;
