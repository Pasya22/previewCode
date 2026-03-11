import { useLayoutSidebarContext } from '@/pages/layout/hooks/use-layout-sidebar-context';
import { useSectionContext } from '@/pages/layout/hooks/use-section-context';
import useSectionMutation from '@/pages/layout/hooks/use-section-mutation';
import ModalDelete from '@/shared/modal/modal-delete';
import ModalConfigurationLayoutSidebar from '../../modal-configuration-layout-sidebar';
import ModalSection from '../../modal-section';

const SidebarSectionModals = () => {
  const { deleteSection } = useSectionMutation();
  const { refetchSection } = useLayoutSidebarContext();
  const {
    section,
    openAddMenu,
    openEditSection,
    openDeleteSection,
    closeModalAddMenu,
    closeModalEditSection,
    closeModalDeleteSection,
  } = useSectionContext();

  const onDeleteHandler = () => {
    deleteSection(section?.id as string)
      .then(() => refetchSection())
      .finally(() => closeModalDeleteSection?.());
  };

  return (
    <>
      <ModalConfigurationLayoutSidebar open={openAddMenu!} closeModal={closeModalAddMenu!} />
      <ModalDelete
        onOk={onDeleteHandler}
        open={openDeleteSection}
        onCancel={closeModalDeleteSection}
      />
      <ModalSection open={openEditSection!} closeModal={closeModalEditSection!} />
    </>
  );
};

export default SidebarSectionModals;
