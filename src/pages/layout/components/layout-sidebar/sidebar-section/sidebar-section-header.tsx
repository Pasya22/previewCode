import SidebarSectionHeaderAction from './sidebar-section-header-action';
import SidebarSectionHeaderLabel from './sidebar-section-header-label';
import SidebarSectionHeaderWrapper from './sidebar-section-header-wrapper';

const SidebarSectionHeader = () => {
  return (
    <SidebarSectionHeaderWrapper>
      <SidebarSectionHeaderLabel />
      <SidebarSectionHeaderAction />
    </SidebarSectionHeaderWrapper>
  );
};

export default SidebarSectionHeader;
