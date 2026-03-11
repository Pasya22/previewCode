import { useTableParams } from '@/core/models/use-table.Types';
import ButtonDelete from '@/shared/button/components/button-delete';
import ButtonEdit from '@/shared/button/components/button-edit';
import SortingHeader from '@/shared/table/components/sorting-header';
import {
  createColumnHelper,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { Checkbox } from 'antd';
import { useMemo } from 'react';
import { IProduct } from '../utils/model';

const columnHelper = createColumnHelper<IProduct>();

export default function useTableProduct({
  deleteHandler,
  editHandler,
  dataSource,
}: useTableParams<IProduct[]>) {
  const data = useMemo(() => {
    return dataSource ?? [];
  }, [dataSource]);

  const columns = useMemo(() => {
    return [
      columnHelper.display({
        id: 'select',
        header: ({ table }) => (
          <div className="w-5 flex items-center gap-3">
            <Checkbox
              checked={table.getIsAllPageRowsSelected()}
              onChange={(value) => {
                table.toggleAllPageRowsSelected(value.target.checked);
              }}
              aria-label="Select all"
            />
          </div>
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row?.getIsSelected()}
            onChange={(value) => {
              row.toggleSelected(value.target.checked);
            }}
            aria-label="Select row"
          />
        ),
      }),
      columnHelper.accessor((row) => row.name, {
        id: 'name',
        header: ({ column }) => (
          <SortingHeader
            label="Product Name"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          />
        ),
        cell: (info) => info.getValue(),
        footer: (info) => info.column.id,
      }),
      columnHelper.accessor((row) => row.series, {
        id: 'Product key',
        header: ({ column }) => (
          <SortingHeader
            label="Seri"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          />
        ),
        cell: (info) => info.getValue(),
        footer: (info) => info.column.id,
      }),
      columnHelper.accessor((row) => row.brandName, {
        id: 'brand',
        header: ({ column }) => (
          <SortingHeader
            label="Brand"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          />
        ),
        cell: (info) => info.getValue(),
        footer: (info) => info.column.id,
      }),
      columnHelper.accessor((row) => row.categoryName, {
        id: 'categoryName',
        header: ({ column }) => (
          <SortingHeader
            label="Category"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          />
        ),
        cell: (info) => info.getValue(),
        footer: (info) => info.column.id,
      }),
      columnHelper.accessor((row) => row.subCategoryName, {
        id: 'subCategoryName',
        header: ({ column }) => (
          <SortingHeader
            label="Sub Category"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          />
        ),
        cell: (info) => info.getValue(),
        footer: (info) => info.column.id,
      }),
      columnHelper.display({
        id: 'action',
        header: 'Action',
        cell: ({ cell }) => (
          <>
            <ButtonEdit onClick={() => editHandler?.(cell.row.original)} />
            <ButtonDelete onClick={() => deleteHandler?.(cell.row.original)} />
          </>
        ),
      }),
    ];
  }, []);

  const table = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel<IProduct[]>(),
    getSortedRowModel: getSortedRowModel<IProduct[]>(),
  });

  const isTableData = useMemo(() => {
    return table.getRowModel().rows.length > 0;
  }, [dataSource]);

  return { table, isTableData };
}
