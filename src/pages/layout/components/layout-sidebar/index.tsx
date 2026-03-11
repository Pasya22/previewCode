// import LayoutSidebarAction from './layout-sidebar-action';
import LayoutSidebarContent from './layout-sidebar-content';
import LayoutSidebarLogo from './layout-sidebar-logo';
import LayoutSidebarLogout from './layout-sidebar-logout';
import LayoutSidebarWrapper from './layout-sidebar-wrapper';

const LayoutSidebar = () => {
  return (
    <LayoutSidebarWrapper>
      <LayoutSidebarLogo />
      {/* <LayoutSidebarAction /> */}
      <LayoutSidebarContent />
      <LayoutSidebarLogout />
    </LayoutSidebarWrapper>
  );
};

export default LayoutSidebar;
