import { cva } from 'class-variance-authority';

export const IconVariant = cva('', {
  variants: {
    mode: {
      success: 'fill-green-500',
      danger: 'fill-red-500',
      info: 'fill-blue-500',
      warning: 'fill-yellow-600 dark:fill-yellow-500',
      default: 'fill-dark-100 dark:fill-dark-100',
      icon: 'fill-grey-400',
      yellow: 'fill-yellow-800 dark:fill-yellow-500',
      grey: 'fill-grey-500 dark:fill-grey-300',
      green: 'fill-green-500 dark:fill-green-400',
      blue: 'fill-blue-700 dark:fill-blue-400',
      indigo: 'fill-violet-700 dark:fill-violet-400',
      white: 'fill-white dark:fill-neutral-50 ',
      red: 'fill-red-500 dark:fill-red-300',
    },
    strokeMode: {
      success: 'stroke-green-500',
      danger: 'stroke-red-500',
      info: 'stroke-blue-500',
      warning: 'stroke-yellow-600 dark:stroke-yellow-500',
      default: 'stroke-dark-100 dark:stroke-dark-100',
      icon: 'stroke-grey-400',
      yellow: 'stroke-yellow-800 dark:stroke-yellow-500',
      grey: 'stroke-grey-500 dark:stroke-grey-300',
      green: 'stroke-green-500 dark:stroke-green-400',
      blue: 'stroke-blue-700 dark:stroke-blue-400',
      indigo: 'stroke-violet-700 dark:fill-violet-400',
      white: 'stroke-white dark:stroke-neutral-50',
      red: 'stroke-red-500 dark:stroke-red-300',
    },
  },
});
