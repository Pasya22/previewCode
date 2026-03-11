import useModal from '@/core/hooks/use-modal';
import useSelectedRow from '@/core/hooks/use-selected-row';
import ButtonAdd from '@/shared/button/components/button-add';
import { ButtonDeleteAll } from '@/shared/button/components/button-delete-all';
import CardEID from '@/shared/card';
import InputSearch from '@/shared/form/input-search';
import FormLabel from '@/shared/form/label';
import LabelEID from '@/shared/header/label-eid';
import { ModalEID } from '@/shared/modal';
import ModalDelete from '@/shared/modal/modal-delete';
import { Table } from '@/shared/table';
import { flexRender } from '@tanstack/react-table';
import { Form, Input, InputRef } from 'antd';
import { ChangeEvent, useEffect, useRef, useState } from 'react';
import useMasterBrand from './hooks/use-master-brand';
import useMasterBrandMutation from './hooks/use-master-brand-mutation';
import useTableBrand from './hooks/use-table-brand';
import { IMasterBrand, IMasterBrandForm } from './utils/model';

const Brand = () => {
  const inputRef = useRef<InputRef>(null);
  const [form] = Form.useForm<IMasterBrandForm>();
  const {
    pagination,
    dataMasterBrand,
    refetchMasterBrand,
    filters: { setPageNumber, setPageSize, setSearchTerm },
  } = useMasterBrand();
  const {
    addBrand,
    isPendingAddBrand,
    editBrand,
    isPendingEditBrand,
    deleteBrand,
    isPendingDeleteBrand,
    deleteManyBrand,
    isPendingDeleteManyBrand,
  } = useMasterBrandMutation();
  const { open, openModal, closeModal } = useModal();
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
  const [edit, setEdit] = useState(false);
  const [id, setId] = useState('');
  const searchHandler = (e: ChangeEvent) => {
    const value = (e.target as HTMLInputElement).value;
    setSearchTerm(value);
  };

  const addHandler = () => openModal();
  const editHandler = (data: IMasterBrand) => {
    setEdit(true);
    openModal();
    form.setFieldsValue(data);
  };

  const deleteHandler = (data: IMasterBrand) => {
    setMessage(`Are you sure want to delete BRAND: "${data.name}"?`);
    openModalDelete();
    setId(data.id);
  };
  const cancelHandler = () => {
    closeModal();
    setEdit(false);
    form.resetFields();
  };
  const deleteManyHandler = () => {
    if (selectedRow.length > 0) {
      setMessageDeleteMany(`Are you sure want to delete ${selectedRow.length} items?`);
      openModalDeleteMany();
    }
  };

  const okHandler = (values: IMasterBrandForm) => {
    if (edit) {
      editBrand(values)
        .then(() => {
          refetchMasterBrand();
        })
        .finally(() => {
          cancelHandler();
        });
    } else {
      addBrand(values)
        .then(() => {
          refetchMasterBrand();
        })
        .finally(() => {
          cancelHandler();
        });
    }
  };

  const onDeleteHandler = () => {
    deleteBrand(id)
      .then(() => {
        refetchMasterBrand();
        table.resetRowSelection();
      })
      .finally(() => {
        setId('');
        closeModalDelete();
      });
  };

  const { isTableData, table } = useTableBrand({
    deleteHandler,
    editHandler,
    dataSource: dataMasterBrand,
  });

  const selectedRow = useSelectedRow(table);

  const cancelDeleteManyHandler = () => {
    table.resetRowSelection();
    closeModalDeleteMany();
  };

  const onDeleteManyHandler = () => {
    if (selectedRow.length > 0) {
      const body = selectedRow.map((item) => item.id);
      deleteManyBrand(body)
        .then(() => {
          refetchMasterBrand();
          table.resetRowSelection();
        })
        .finally(() => {
          cancelDeleteManyHandler();
        });
    }
  };

  useEffect(() => {
    if (open) {
      setTimeout(() => {
        inputRef.current?.input?.focus();
      }, 0);
    }
  }, [open]);

  return (
    <CardEID>
      <div className="w-full flex items-center justify-between">
        <LabelEID title="Brand" subTitle="List of data brand" />
        <div className="w-fit flex items-center gap-2">
          {dataMasterBrand?.length > 0 ? (
            <ButtonDeleteAll disabled={selectedRow.length === 0} onClick={deleteManyHandler}>
              Delete All
            </ButtonDeleteAll>
          ) : null}
          <InputSearch className="w-80" searchHandler={searchHandler} size="middle" />
          {dataMasterBrand?.length > 0 ? (
            <ButtonAdd size="small" label="Add Data" className="py-2 px-3" onClick={addHandler} />
          ) : null}
        </div>
      </div>
      <Table
        selectedRow={selectedRow?.length}
        pagination={pagination}
        setPageNumber={setPageNumber}
        setPageSize={setPageSize}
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
                    isSelect={cell.column.id === 'select'}
                    key={cell.id}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </Table.Cell>
                ))}
              </Table.Row>
            ))
          ) : (
            <Table.Blank addDataHandler={addHandler} singular="brand" plural="brands" />
          )}
        </Table.Body>
      </Table>
      <ModalEID
        open={open}
        onCancel={cancelHandler}
        okText={edit ? 'Update' : 'Create'}
        isLoading={isPendingAddBrand || isPendingEditBrand}
      >
        <ModalEID.Header
          title={edit ? 'Edit Brand Data ' : 'Create New Brand'}
          subtitle={
            edit
              ? 'Modify this form to update brand data'
              : 'Fill up this form to create new brand data'
          }
        />
        <Form layout="vertical" form={form} onFinish={okHandler}>
          <ModalEID.Body>
            <Form.Item name="name" label={<FormLabel label="Brand Name" />}>
              <Input ref={inputRef} placeholder="Input brand name" allowClear />
            </Form.Item>
            <Form.Item name="id" hidden>
              <Input hidden />
            </Form.Item>
          </ModalEID.Body>
          <ModalEID.Footer />
        </Form>
      </ModalEID>
      <ModalDelete
        message={message}
        open={openDelete}
        onCancel={closeModalDelete}
        onOk={onDeleteHandler}
        isLoading={isPendingDeleteBrand}
      />
      <ModalDelete
        message={messageDeleteMany}
        open={openDeleteMany}
        onCancel={cancelDeleteManyHandler}
        onOk={onDeleteManyHandler}
        isLoading={isPendingDeleteManyBrand}
      />
    </CardEID>
  );
};

export default Brand;
