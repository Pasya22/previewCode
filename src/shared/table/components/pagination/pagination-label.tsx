import { useTableContext } from '../../hooks/table-context';

const PaginationLabel = () => {
  const {
    selectedRow,
    pagination: { PageNumber, PageSize, TotalCount },
  } = useTableContext();
  const isSelect = selectedRow || selectedRow === 0;

  const totalCountLeft = TotalCount - PageSize * (PageNumber - 1);
  const totalDisplay = totalCountLeft > PageSize ? PageSize : totalCountLeft;
  return isSelect ? (
    <div className="flex gap-2 items-center">
      <p className="text-grey-500 text-sm dark:text-grey-100 font-bold">Selected: </p>
      <p className="text-grey-500 text-sm dark:text-grey-100 font-bold">
        {selectedRow} of {totalDisplay} data
      </p>
    </div>
  ) : (
    <div />
  );
};

export default PaginationLabel;
