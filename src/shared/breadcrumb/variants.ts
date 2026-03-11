import { cva } from 'class-variance-authority';

export const BreadcrumbVariants = cva('w-fit z-50 flex items-center gap-3 rounded', {
  variants: {
    bordered: {
      true: 'w-full py-2 pl-4 bg-neutral-100 dark:bg-grey-800 rounded',
      false: 'bg-transparent',
    },
  },
  defaultVariants: {
    bordered: true,
  },
});

export const BreadcrumbItemVariants = cva('font-bold', {
  variants: {
    active: {
      true: 'text-grey-600 dark:text-neutral-50',
      false: 'text-neutral-800 dark:text-neutral-800 hover:underline',
    },
    bordered: {
      true: 'bg-neutral-100 dark:bg-grey-600',
      false: '',
    },
  },
  defaultVariants: {
    active: false,
    bordered: true,
  },
});
