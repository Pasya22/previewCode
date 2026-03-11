import { cn } from '@/core/utils/class.utils';
import { forwardRef } from 'react';
import { TableRowProps } from '../utils/models';

const TableRow = forwardRef<HTMLTableRowElement, TableRowProps>(({ className, ...props }, ref) => (
  <tr
    ref={ref}
    className={cn(
      'group transition-colors border-b border-neutral-600 dark:border-b-grey-400 last:border-b-0',
      className,
    )}
    {...props}
  />
));
TableRow.displayName = 'TableRow';

export default TableRow;
