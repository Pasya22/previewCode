import useFetchCategory from '@/core/hooks/slice/get-category';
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
import { IMasterCategory } from '../utils/model';

const columnHelper = createColumnHelper<IMasterCategory>();

type BrandNameCellProps = {
  brandId: string;
};

const BrandNameCell = ({ brandId }: BrandNameCellProps) => {
  const { dataCategory, isLoadingCategory, isErrorCategory } = useFetchCategory(brandId);

  if (isLoadingCategory) return <span>Loading...</span>;
  if (isErrorCategory) return <span>Error</span>;

  const matchingBrand = dataCategory.find((item) => item.brandId === brandId);

  return <span>{matchingBrand ? matchingBrand.brandName : 'Unknown Brand'}</span>;
};

export default function useTableCategory({
  deleteHandler,
  editHandler,
  dataSource,
  // bulkActionHandler,
}: useTableParams<IMasterCategory[]>) {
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
        id: 'Category Name',
        header: () => 'Category Name',
        cell: (info) => info.getValue(),
        footer: (info) => info.column.id,
      }),
      columnHelper.accessor((row) => row.brandId, {
        id: 'brandId',
        header: () => 'Brand Name',
        cell: (info) => <BrandNameCell brandId={info.getValue()} />,
        footer: (info) => info.column.id,
      }),
      columnHelper.accessor((row) => row.subCategories, {
        id: 'Sub Category',
        header: () => 'Sub Category',
        cell: (info) => {
          return (
            <ul className="w-full list-disc">
              {info.getValue().map((item, index) => (
                <li key={`sub-category-${index}`} className="w-full">
                  {item.name}
                </li>
              ))}
            </ul>
          );
        },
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
    getCoreRowModel: getCoreRowModel<IMasterCategory[]>(),
    getSortedRowModel: getSortedRowModel<IMasterCategory[]>(),
  });

  const isTableData = useMemo(() => {
    return table.getRowModel().rows.length > 0;
  }, [dataSource]);

  return { table, isTableData };
}
