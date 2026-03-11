import { cn } from '@/core/utils/class.utils';
import { forwardRef } from 'react';
import LoaderEID from '../loader/main';
import { ButtonProps } from './utils/model';
import { ButtonVariants } from './utils/variants';

const ButtonEID = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, isLoading, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        {...props}
        disabled={disabled || isLoading}
        className={cn(
          ButtonVariants({ size, variant }),
          className,
          'flex items-center justify-center relative disabled:cursor-not-allowed',
        )}
      >
        {isLoading && (
          <div className="mr-3">
            <LoaderEID size="button" color="blue" />
          </div>
        )}
        {props.children}
      </button>
    );
  },
);

export default ButtonEID;
