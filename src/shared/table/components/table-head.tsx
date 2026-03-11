import { cn } from '@/core/utils/class.utils';
import { CommonTextColorVariants } from '@/core/variants/global.variant';
import { forwardRef } from 'react';
import { TableHeadProps } from '../utils/models';

const TableHead = forwardRef<HTMLTableCellElement, TableHeadProps>(
  ({ className, isNumber, isAction, isSelect, ...props }, ref) => (
    <th
      ref={ref}
      className={cn(
        CommonTextColorVariants(),
        'sticky top-0 left-0 bg-neutral-500 dark:bg-grey-500 px-3 py-3.5 text-left text-base align-middle font-bold [&:has([role=checkbox])]:pr-0',
        isNumber ? 'w-8' : '',
        isAction ? 'text-center left-0 z-[999]' : '',
        isAction && isSelect ? 'text-center left-14 z-[999]' : '',
        isSelect ? 'left-0 z-[999]' : '',
        className,
      )}
      {...props}
    >
      <div className="dark:text-neutral-50 font-bold text-base">{props.children}</div>
    </th>
  ),
);
TableHead.displayName = 'TableHead';

export default TableHead;
