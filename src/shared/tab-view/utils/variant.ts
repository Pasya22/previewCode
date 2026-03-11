import { cva, VariantProps } from 'class-variance-authority';

export const TabViewVariant = cva(
  'flex flex-shrink-0 items-center gap-x-1.5 hover:cursor-pointer',
  {
    variants: {
      mode: {
        default:
          'first:rounded-l-md last:rounded-r-md border-r last:border-r-0 border-r-blue-200 py-2.5 px-8',
        transparent: 'rounded-md py-2.5 px-4',
        pill: 'rounded-md px-4 py-2.5',
        subTitle: 'px-4 py-3 min-w-[300px] rounded dark:bg-grey-700 min-h-full',
      },
      isActive: {
        true: 'dark:bg-blue-950 hover:dark:bg-blue-900 hover:bg-blue-500',
        false: 'bg-transparent hover:dark:bg-grey-600 hover:bg-blue-600',
      },
    },
    compoundVariants: [
      {
        mode: 'default',
        isActive: true,
        class: 'dark:bg-grey-600 bg-blue-300',
      },
      {
        mode: 'pill',
        isActive: true,
        class: 'dark:bg-grey-600 bg-neutral-600',
      },
      {
        mode: 'subTitle',
        isActive: true,
        class: 'dark:bg-grey-800 bg-neutral-50 hover:dark:bg-blue-600',
      },
    ],
    defaultVariants: {
      isActive: false,
    },
  },
);

export const TabViewTitleVariant = cva('font-bold', {
  variants: {
    isActive: {
      true: 'dark:text-blue-500 text-neutral-50',
      false: 'dark:text-neutral-300 hover:text-neutral-50 text-grey-400',
    },
  },
  defaultVariants: {
    isActive: false,
  },
});

export const TabViewHeaderContainerVariant = cva('overflow-x-auto flex items-center max-w-fit', {
  variants: {
    mode: {
      default: 'gap-0 rounded-md dark:bg-blue-700 bg-neutral-100',
      transparent: 'gap-x-1.5',
      pill: 'gap-8 rounded-md dark:bg-grey-700 p-2 bg-neutral-500',
      subTitle: 'gap-x-1.5 bg-neutral-500 dark:bg-transparent',
    },
  },
});

export const TabViewSubTitleVariant = cva('text-sm', {
  variants: {
    isActive: {
      true: 'dark:text-blue-300',
      false: 'dark:text-neutral-400',
    },
  },
});

export type TabViewMode = VariantProps<typeof TabViewVariant>['mode'];
