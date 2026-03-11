import { cn } from '@/core/utils/class.utils';
import { forwardRef } from 'react';
import { TableHeaderProps } from '../utils/models';

const TableHeader = forwardRef<HTMLTableSectionElement, TableHeaderProps>(
  ({ className, ...props }, ref) => (
    <thead
      ref={ref}
      className={cn(
        '[&_tr]:border-b [&_tr]:border-b-neutral-600 [&_tr]:dark:border-b-grey-400',
        className,
      )}
      {...props}
    />
  ),
);
TableHeader.displayName = 'TableHeader';

export default TableHeader;
