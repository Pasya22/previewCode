import { ReactNode, useEffect } from 'react';
import { useTableContext } from '../../hooks/table-context';

const PaginationWrapper = ({ children }: { children: ReactNode }) => {
  const { pagination, setPageNumber } = useTableContext();

  const { PageSize, PageNumber, TotalPage } = pagination;

  useEffect(() => {
    if (TotalPage > 0) {
      if (TotalPage < PageNumber) {
        setPageNumber?.(TotalPage);
      }
    }
  }, [PageNumber, PageSize, TotalPage, setPageNumber]);
  return (
    <div className="w-full dark:bg-grey-600 flex justify-between items-center py-2 mt-5 px-3">
      {children}
    </div>
  );
};

export default PaginationWrapper;
