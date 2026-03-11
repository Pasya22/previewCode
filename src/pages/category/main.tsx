import IconPlus from '@/assets/icons/plus.svg';
import useAllBrands from '@/core/hooks/fetching/use-all-brands';
import useModal from '@/core/hooks/use-modal';
import useSelectedRow from '@/core/hooks/use-selected-row';
import { cn } from '@/core/utils/class.utils';
import ButtonEID from '@/shared/button';
import ButtonAdd from '@/shared/button/components/button-add';
import { ButtonDeleteAll } from '@/shared/button/components/button-delete-all';
import ButtonDeleteOutlined from '@/shared/button/components/button-delete-outlined';
import CardEID from '@/shared/card';
import InputSearch from '@/shared/form/input-search';
import FormLabel from '@/shared/form/label';
import LabelEID from '@/shared/header/label-eid';
import { ModalEID } from '@/shared/modal';
import ModalDelete from '@/shared/modal/modal-delete';
import { Table } from '@/shared/table';
import { flexRender } from '@tanstack/react-table';
import { Form, Input, RefSelectProps, Select } from 'antd';
import { ChangeEvent, useEffect, useRef, useState } from 'react';
import useMasterCategory from './hooks/use-master-category';
import useMasterCategoryMutation from './hooks/use-master-category-mutation';
import useTableCategory from './hooks/use-table-category';
import { IMasterCategory, IMasterCategoryForm } from './utils/model';

const Category = () => {
  const inputRef = useRef<RefSelectProps>(null);
  const [form] = Form.useForm<IMasterCategoryForm>();
  const { open, openModal, closeModal } = useModal();
  const {
    pagination,
    dataMasterCategory,
    refetchMasterCategory,
    filters: { setPageNumber, setPageSize, setSearchTerm },
  } = useMasterCategory();
  const {
    addCategory,
    isPendingAddCategory,
    editCategory,
    isPendingEditCategory,
    deleteCategory,
    isPendingDeleteCategory,
    deleteManyCategory,
    isPendingDeleteManyCategory,
  } = useMasterCategoryMutation();
  const { dataAllBrands, refetchAllBrands } = useAllBrands();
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
  const addHandler = () => {
    openModal();
    refetchAllBrands();
  };
  const editHandler = (data: IMasterCategory) => {
    setEdit(true);
    openModal();
    refetchAllBrands();
    form.setFieldsValue(data);
  };
  const deleteHandler = (data: IMasterCategory) => {
    setMessage(`Are you sure want to delete CATEGORY: "${data.name}"?`);
    openModalDelete();
    setId(data.id);
  };
  const cancelHandler = () => {
    closeModal();
    form.resetFields();
    setEdit(false);
    setId('');
  };
  const deleteManyHandler = () => {
    if (selectedRow.length > 0) {
      setMessageDeleteMany(`Are you sure want to delete ${selectedRow.length} items?`);
      openModalDeleteMany();
    }
  };

  const okHandler = (values: IMasterCategoryForm) => {
    if (edit) {
      editCategory(values)
        .then(() => {
          refetchMasterCategory();
        })
        .finally(() => {
          cancelHandler();
        });
    } else {
      addCategory(values)
        .then(() => {
          refetchMasterCategory();
        })
        .finally(() => {
          cancelHandler();
        });
    }
  };

  const onDeleteHandler = () => {
    deleteCategory(id)
      .then(() => {
        refetchMasterCategory();
        table.resetRowSelection();
      })
      .finally(() => {
        setId('');
        closeModalDelete();
      });
  };

  const { isTableData, table } = useTableCategory({
    deleteHandler,
    editHandler,
    dataSource: dataMasterCategory,
  });

  const selectedRow = useSelectedRow(table);

  const cancelDeleteManyHandler = () => {
    table.resetRowSelection();
    closeModalDeleteMany();
  };

  const onDeleteManyHandler = () => {
    if (selectedRow.length > 0) {
      const body = selectedRow.map((item) => item.id);
      deleteManyCategory(body)
        .then(() => {
          refetchMasterCategory();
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
        inputRef.current?.focus();
      }, 0);
    }
  }, [open]);

  return (
    <CardEID>
      <div className="w-full flex items-center justify-between">
        <LabelEID title="Category" subTitle="List of data category" />
        <div className="w-fit flex items-center gap-2">
          {dataAllBrands?.length > 0 ? (
            <ButtonDeleteAll disabled={selectedRow.length === 0} onClick={deleteManyHandler}>
              Delete All
            </ButtonDeleteAll>
          ) : null}
          <InputSearch className="w-80" searchHandler={searchHandler} size="middle" />
          {dataAllBrands?.length > 0 ? (
            <ButtonAdd size="small" label="Add Data" className="py-2 px-3" onClick={addHandler} />
          ) : null}
        </div>
      </div>
      <Table
        pagination={pagination}
        setPageSize={setPageSize}
        setPageNumber={setPageNumber}
        selectedRow={selectedRow?.length}
      >
        <Table.Header>
          {table.getHeaderGroups().map((headerGroup) => (
            <Table.Row key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <Table.Head
                  // isNumber={header.id === 'no'}
                  isAction={header.id === 'action'}
                  isSelect={header.id === 'select'}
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
            <Table.Blank addDataHandler={addHandler} singular="category" plural="categories" />
          )}
        </Table.Body>
      </Table>
      <ModalEID
        open={open}
        onCancel={cancelHandler}
        okText={edit ? 'Update' : 'Create'}
        isLoading={isPendingAddCategory || isPendingEditCategory}
      >
        <ModalEID.Header
          title={edit ? 'Edit Category Data ' : 'Create New Category'}
          subtitle={
            edit
              ? 'Modify this form to update category data'
              : 'Fill up this form to create new category data'
          }
        />
        <Form layout="vertical" form={form} onFinish={okHandler}>
          <ModalEID.Body>
            <Form.Item name="brandId" label={<FormLabel label="Brand Name" />}>
              <Select
                ref={inputRef}
                allowClear
                showSearch
                optionFilterProp="label"
                placeholder="Select brand name"
                options={dataAllBrands?.map((brand) => ({
                  label: brand.name,
                  value: brand.id,
                }))}
              />
            </Form.Item>
            <Form.Item name="name" label={<FormLabel label="Category Name" />}>
              <Input placeholder="Input category name" allowClear />
            </Form.Item>
            <Form.List name="subCategories" initialValue={['']}>
              {(fields, { add, remove }) => (
                <div className="w-full flex flex-col gap-2 py-4">
                  <div className="flex item-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-5 bg-green-500 rounded-full" />
                      <h6 className="text-md">Sub Category</h6>
                    </div>
                    <ButtonEID
                      type="button"
                      size={'icon'}
                      variant={'primary'}
                      className={cn('size-8 rounded')}
                      onClick={() => add()}
                    >
                      <img src={IconPlus} width={20} height={20} />
                    </ButtonEID>
                  </div>
                  {fields.map(({ key, name, ...restField }) => (
                    <div className="w-full flex items-center gap-3.5" key={key}>
                      <Form.Item {...restField} name={[name, 'name']} className={'w-full'}>
                        <Input className="w-full" placeholder="Input sub category" allowClear />
                      </Form.Item>

                      <ButtonDeleteOutlined onClick={() => remove(name)} />
                    </div>
                  ))}
                </div>
              )}
            </Form.List>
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
        isLoading={isPendingDeleteCategory}
      />
      <ModalDelete
        message={messageDeleteMany}
        open={openDeleteMany}
        onCancel={cancelDeleteManyHandler}
        onOk={onDeleteManyHandler}
        isLoading={isPendingDeleteManyCategory}
      />
    </CardEID>
  );
};

export default Category;
