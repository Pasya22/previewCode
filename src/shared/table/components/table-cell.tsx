import { cn } from '@/core/utils/class.utils';
import { CommonTextColorVariants } from '@/core/variants/global.variant';
import { forwardRef } from 'react';
import { TableCellProps } from '../utils/models';

const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(
  ({ className, isSelect, children, isAction, actionClassName, isNumber, ...props }, ref) => (
    <td
      ref={ref}
      className={cn(
        CommonTextColorVariants(),
        'group-hover:bg-neutral-500 group-hover:dark:bg-grey-600 dark:text-grey-50 text-left px-3 py-3.5 text-sm [&:has([role=checkbox])]:pr-0',
        isNumber ? 'w-8' : '',
        isAction ? 'sticky text-center left-0 z-[998]' : '',
        isAction && isSelect ? 'sticky text-center left-0 z-[998]' : '',
        isSelect ? 'sticky left-0 z-[998]' : '',
        className,
      )}
      {...props}
    >
      {isAction ? (
        <div className={cn('w-full gap-3 flex justify-center', actionClassName)}>{children}</div>
      ) : (
        <div className="dark:text-grey-50 font-normal text-base">{children}</div>
      )}
    </td>
  ),
);
TableCell.displayName = 'TableCell';

export default TableCell;
