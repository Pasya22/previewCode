import { ISection } from '@/pages/layout/hooks/use-section';
import SidebarSectionContent from './sidebar-section-content';
import SidebarSectionHeader from './sidebar-section-header';
import SidebarSectionModals from './sidebar-section-modals';
import SidebarSectionProvider from './sidebar-section-provider';
import SidebarSectionWrapper from './sidebar-section-wrapper';

export interface SidebarSectionProps {
  section: ISection;
}

const SidebarSection = ({ section }: SidebarSectionProps) => {
  return (
    <SidebarSectionProvider section={section}>
      <SidebarSectionWrapper>
        <SidebarSectionHeader />
        <SidebarSectionContent />
      </SidebarSectionWrapper>
      <SidebarSectionModals />
    </SidebarSectionProvider>
  );
};

export default SidebarSection;
