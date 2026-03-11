import { useMessageContext } from '@/core/hooks/use-message-context';
import useModal from '@/core/hooks/use-modal';
import useSelectedRow from '@/core/hooks/use-selected-row';
import ButtonAdd from '@/shared/button/components/button-add';
import { ButtonDeleteAll } from '@/shared/button/components/button-delete-all';
import CardEID from '@/shared/card';
import InputSearch from '@/shared/form/input-search';
import LabelEID from '@/shared/header/label-eid';
import ModalDelete from '@/shared/modal/modal-delete';
import { Table } from '@/shared/table';
import { flexRender } from '@tanstack/react-table';
import { ChangeEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useFetchProduct from './hooks/use-fetch';
import useProductMutation from './hooks/use-mutation';
import useTableProduct from './hooks/use-table';
import { IProduct } from './utils/model';

const Product = () => {
  const {
    open: openDelete,
    openModal: openModalDelete,
    closeModal: closeModalDelete,
    message,
    setMessage,
  } = useModal();
  const {
    open: openDeleteMany,
    openModal: openModalDeleteMany,
    closeModal: closeModalDeleteMany,
    message: messageDeleteMany,
    setMessage: setMessageDeleteMany,
  } = useModal();
  // const [edit, setEdit] = useState(false)
  const { deleteProduct, deleteManyProduct } = useProductMutation();
  const {
    dataProduct,
    refetchProduct,
    pagination,
    filter: { setPageNumber, setPageSize, setSearchTerm },
  } = useFetchProduct();
  const [selectedId, setSelectedId] = useState('');
  const navigate = useNavigate();
  const { openMessage } = useMessageContext();

  const searchHandler = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };
  const addHandler = () => navigate('/product-create');
  const editHandler = (data: IProduct) => {
    navigate(`/product-create/${data.id}`, {
      state: true,
    });
  };

  const deleteManyHandler = () => {
    setMessageDeleteMany(`Are you sure want to delete ${selectedRow.length} selected data?`);
    openModalDeleteMany();
  };

  const deleteHandler = (data: IProduct) => {
    setMessage(`Are you sure want to delete PRODUCT: "${data.name}"?`);
    openModalDelete();
    setSelectedId(data.id);
  };
  const onDeleteHandler = () => {
    deleteProduct({ id: selectedId })
      .then(() => {
        closeModalDelete();
        refetchProduct();
        table.resetRowSelection();
      })
      .catch(() => {
        openMessage({
          mode: 'danger',
          title: 'Delete',
          message: 'Delete Success',
        });
      });

    closeModalDelete(); // Menutup modal setelah semua penghapusan selesai
  };

  const onDeleteManyHandler = () => {
    deleteManyProduct({ productIds: selectedRow.map((row) => row.id) })
      .then(() => {
        closeModalDeleteMany();
        refetchProduct();
        table.resetRowSelection();
      })
      .catch(() => {
        openMessage({
          mode: 'danger',
          title: 'Delete',
          message: 'Delete Success',
        });
      });

    closeModalDeleteMany(); // Menutup modal setelah semua penghapusan selesai
  };

  const { isTableData, table } = useTableProduct({
    deleteHandler,
    editHandler,
    dataSource: dataProduct,
  });

  const selectedRow = useSelectedRow(table);
  return (
    <CardEID>
      <div className="w-full flex items-center justify-between">
        <LabelEID title="Product" subTitle="List of data product" />

        <div className="w-fit flex items-center gap-2">
          {dataProduct?.length > 0 ? (
            <ButtonDeleteAll disabled={selectedRow.length === 0} onClick={deleteManyHandler}>
              Delete All
            </ButtonDeleteAll>
          ) : null}
          <InputSearch className="w-80" searchHandler={searchHandler} size="middle" />
          {dataProduct?.length > 0 ? (
            <ButtonAdd size="small" label="Add Data" className="py-2 px-3" onClick={addHandler} />
          ) : null}
        </div>
      </div>
      <Table
        pagination={pagination}
        setPageSize={setPageSize}
        selectedRow={selectedRow?.length}
        setPageNumber={setPageNumber}
      >
        <Table.Header>
          {table.getHeaderGroups().map((headerGroup) => (
            <Table.Row key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <Table.Head
                  isSelect={header.id === 'select'}
                  isAction={header.id === 'action'}
                  key={header.id}
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext())}
                </Table.Head>
              ))}
            </Table.Row>
          ))}
        </Table.Header>
        <Table.Body>
          {isTableData ? (
            table.getRowModel().rows.map((row) => (
              <Table.Row key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <Table.Cell
                    isNumber={cell.column.id === 'no'}
                    isAction={cell.column.id === 'action'}
                    key={cell.id}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </Table.Cell>
                ))}
              </Table.Row>
            ))
          ) : (
            <Table.Blank addDataHandler={addHandler} singular="Product" plural="Products" />
          )}
        </Table.Body>
      </Table>
      <ModalDelete
        message={message}
        open={openDelete}
        onOk={onDeleteHandler}
        onCancel={closeModalDelete}
      />
      <ModalDelete
        message={messageDeleteMany}
        open={openDeleteMany}
        onOk={onDeleteManyHandler}
        onCancel={closeModalDeleteMany}
      />
    </CardEID>
  );
};

export default Product;
