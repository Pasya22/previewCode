import SidebarSectionHeaderActionArrow from './sidebar-section-header-action-arrow';
// import SidebarSectionHeaderActionMenu from './sidebar-section-header-action-menu';

const SidebarSectionHeaderAction = () => {
  return (
    <div className="flex items-center gap-2">
      <SidebarSectionHeaderActionArrow />
      {/* <SidebarSectionHeaderActionMenu /> */}
    </div>
  );
};

export default SidebarSectionHeaderAction;
