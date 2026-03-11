import { cva } from 'class-variance-authority';

export const BadgeVariant = cva(
  'w-fit flex items-center gap-1 rounded-md border font-bold py-0.5',
  {
    variants: {
      theme: {
        grey: 'bg-neutral-500 dark:bg-grey-700 border-grey-100 dark:border-grey-500 text-grey-800 dark:text-grey-100',
        danger: 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800 text-red-500',
        yellow:
          'bg-yellow-100 dark:bg-yellow-950 border-yellow-300 dark:border-yellow-800 text-yellow-800 dark:text-yellow-500',
        green:
          'bg-green-50 border-green-300 text-green-700 dark:bg-green-950 dark:border-green-800 dark:text-green-400',
        blue: 'bg-blue-100 border-blue-400 text-blue-700 dark:bg-blue-950 dark:border-blue-800 dark:text-blue-400',
        indigo:
          'bg-violet-100 border-violet-300 text-violet-700 dark:bg-violet-950 dark:border-violet-800 dark:text-violet-400',
      },
      size: {
        small: 'px-2.5 text-md',
        large: 'px-4 text-lg',
      },
    },
    defaultVariants: {
      theme: 'grey',
      size: 'small',
    },
  },
);
