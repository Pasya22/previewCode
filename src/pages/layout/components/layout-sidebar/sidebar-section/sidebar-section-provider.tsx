import useModal from '@/core/hooks/use-modal';
// import { useLayoutSidebarContext } from '@/pages/layout/hooks/use-layout-sidebar-context';
import { ISection } from '@/pages/layout/hooks/use-section';
import {
  SectionActionContext,
  SectionValueContext,
} from '@/pages/layout/hooks/use-section-context';
// import useSidebar from '@/pages/layout/hooks/use-sidebar';
import {
  // useEffect,
  ReactNode,
  useState,
} from 'react';

const SidebarSectionProvider = ({
  section,
  children,
}: {
  children: ReactNode;
  section: ISection;
}) => {
  // const { search } = useLayoutSidebarContext();
  const [openSection, setOpenSection] = useState(true);
  const {
    open: openAddMenu,
    closeModal: closeModalAddMenu,
    openModal: openModalAddMenu,
  } = useModal();
  const {
    open: openEditSection,
    closeModal: closeModalEditSection,
    openModal: openModalEditSection,
  } = useModal();
  const {
    open: openDeleteSection,
    closeModal: closeModalDeleteSection,
    openModal: openModalDeleteSection,
  } = useModal();

  // const { dataSidebar, refetchSidebar } = useSidebar({
  //   section_id: section?.id,
  //   dis: !!section?.id,
  //   search,
  // });
  // useEffect(() => {
  //   if ((dataSidebar?.length as number) > 0) setOpenSection(true);
  // }, [dataSidebar]);
  return (
    <SectionValueContext.Provider
      value={{
        section,
        openSection,
        dataSidebar: [],
        openAddMenu,
        openEditSection,
        openDeleteSection,
      }}
    >
      <SectionActionContext.Provider
        value={{
          setOpenSection,
          refetchSidebar: () => {},
          openModalAddMenu,
          closeModalAddMenu,
          openModalEditSection,
          closeModalEditSection,
          openModalDeleteSection,
          closeModalDeleteSection,
        }}
      >
        {children}
      </SectionActionContext.Provider>
    </SectionValueContext.Provider>
  );
};

export default SidebarSectionProvider;
