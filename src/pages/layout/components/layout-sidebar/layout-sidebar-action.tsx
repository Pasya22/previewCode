import useModal from '@/core/hooks/use-modal';
import InputSearch from '@/shared/form/input-search';
import IconPlus from '@/shared/icon/plus';
import { ChangeEvent } from 'react';
import { useLayoutSidebarContext } from '../../hooks/use-layout-sidebar-context';
import ModalSection from '../modal-section';

const LayoutSidebarAction = () => {
  const { openModal, open, closeModal } = useModal();
  const { search, setSearch } = useLayoutSidebarContext();
  const searchHandler = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };
  return (
    <div className="w-full flex justify-between items-center px-3">
      <InputSearch
        style={{
          borderColor: '#747577',
        }}
        searchHandler={searchHandler}
        className="w-4/5 py-1 bg-transparent text-green-500 border-2  border-green-500 dark:border-grey-200 dark:text-grey-300"
        value={search}
      />
      <IconPlus
        mode={'white'}
        onClick={openModal}
        className="cursor-pointer size-6 bg-transparent border-none"
      />
      <ModalSection closeModal={closeModal} open={open} />
    </div>
  );
};

export default LayoutSidebarAction;
