import { cva } from 'class-variance-authority';

export const AlertVariants = cva('flex flex-col gap-1 p-3 w-[700px] rounded-lg', {
  variants: {
    mode: {
      success: 'bg-green-100 dark:bg-green-900 border border-green-300 dark:border-green-500',
      danger: 'bg-red-100 dark:bg-red-900 border border-red-300 dark:border-red-500',
      info: 'bg-blue-100 dark:bg-blue-900 border border-blue-300 dark:border-blue-500',
      warning: 'bg-yellow-100 dark:bg-yellow-900 border border-yellow-300 dark:border-yellow-500',
      default: 'bg-neutral-600 dark:bg-grey-700 border border-grey-300 dark:border-neutral-800',
    },
  },
  defaultVariants: {
    mode: 'default',
  },
});

export const AlertTextVariants = cva('text-left dark:text-neutral-50', {
  variants: {
    mode: {
      success: 'text-green-700',
      danger: 'text-red-500',
      info: 'text-blue-500',
      warning: 'text-yellow-700',
      default: 'text-grey-500',
    },
  },
});
