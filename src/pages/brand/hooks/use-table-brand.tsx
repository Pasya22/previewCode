import { useTableParams } from '@/core/models/use-table.Types';
import ButtonDelete from '@/shared/button/components/button-delete';
import ButtonEdit from '@/shared/button/components/button-edit';
import {
  createColumnHelper,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { Checkbox } from 'antd';
import { useMemo } from 'react';
import { IMasterBrand } from '../utils/model';

const columnHelper = createColumnHelper<IMasterBrand>();

export default function useTableBrand({
  deleteHandler,
  editHandler,
  dataSource,
}: useTableParams<IMasterBrand[]>) {
  const data = useMemo(() => {
    return dataSource ?? [];
  }, [dataSource]);

  const columns = useMemo(() => {
    return [
      columnHelper.display({
        id: 'select',
        header: ({ table }) => (
          <div className="w-5 flex gap-2 items-center justify-center">
            <Checkbox
              checked={table.getIsAllPageRowsSelected()}
              indeterminate={table.getIsSomePageRowsSelected()}
              onChange={(value) => table.toggleAllPageRowsSelected(value.target.checked)}
              aria-label="Select all"
            />
          </div>
        ),
        cell: ({ row }) => (
          <div className="w-5 flex gap-2 items-center justify-center">
            <Checkbox
              checked={row?.getIsSelected()}
              onChange={(value) => {
                row.toggleSelected(value.target.checked);
              }}
              aria-label="Select row"
            />
          </div>
        ),
      }),
      columnHelper.accessor((row) => row.name, {
        id: 'Brand Name',
        header: () => 'Brand Name',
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
    getCoreRowModel: getCoreRowModel<IMasterBrand[]>(),
    getSortedRowModel: getSortedRowModel<IMasterBrand[]>(),
  });

  const isTableData = useMemo(() => {
    return table.getRowModel().rows.length > 0;
  }, [dataSource]);

  return { table, isTableData };
}
