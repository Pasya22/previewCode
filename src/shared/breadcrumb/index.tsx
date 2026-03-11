import { cn } from '@/core/utils/class.utils';
import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { BreadcrumbProps } from './types';
import { BreadcrumbItemVariants, BreadcrumbVariants } from './variants';

const BreadCrumbEID = ({ className, bordered, items, ...props }: BreadcrumbProps) => {
  if (items?.length === 1) {
    return (
      <div className={cn(BreadcrumbVariants({ bordered, className }))} {...props}>
        <Link
          to={items[0].path}
          className={cn(BreadcrumbItemVariants({ bordered, active: true }))}
          onClick={() => items[0].onClick?.()}
        >
          {items[0].label}
        </Link>
      </div>
    );
  }
  return (
    <div className={cn(BreadcrumbVariants({ bordered, className }))} {...props}>
      {items?.map((item, index) => (
        <Fragment key={`breadcrumb-${index}`}>
          <Link
            to={item.path}
            onClick={(e) => {
              if (item.disabled) e.preventDefault();
              item.onClick?.();
            }}
            className={cn(
              BreadcrumbItemVariants({
                active: index === items.length - 1,
                bordered, 
                
              }),
            )}
          >
            {item.label}
          </Link>
          {index === items.length - 1 ? null : (
            <p className={cn('text-grey-300 dark:text-neutral-50')}>{'>'}</p>
          )}
        </Fragment>
      ))}
    </div>
  );
};

export default BreadCrumbEID;
