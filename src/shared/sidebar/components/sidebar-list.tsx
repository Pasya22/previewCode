import { SidebarPropsContext } from '../hooks/use-sidebar-context';
import { SidebarListProps } from '../utils/models';
import SidebarContent from './sidebar-content';
import SidebarHeader from './sidebar-header';
import SidebarModals from './sidebar-modals';
import SidebarProvider from './sidebar-provider';
import { SidebarTooltip } from './sidebar-tooltip';
import SidebarWrapper from './sidebar-wrapper';

const SidebarList = ({
  isChild,
  children,
  item,
  level,
  permissions,
  isDescendant,
  isDropdown,
  ...props
}: SidebarListProps) => {
  return (
    <SidebarPropsContext.Provider
      value={{
        item,
        level,
        isChild,
        permissions,
        isDescendant,
        isDropdown,
      }}
    >
      <SidebarProvider>
        <SidebarWrapper {...props}>
          <SidebarTooltip>
            <SidebarHeader />
          </SidebarTooltip>
        </SidebarWrapper>
        <SidebarContent>{children}</SidebarContent>
        <SidebarModals />
      </SidebarProvider>
    </SidebarPropsContext.Provider>
  );
};

export default SidebarList;
