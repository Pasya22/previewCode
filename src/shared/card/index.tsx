import { cn } from '@/core/utils/class.utils';
import { BackgroundVariants } from '@/core/variants/global.variant';
import { forwardRef } from 'react';
import { EnhancedCardProps } from './types';

const CardEID = forwardRef<HTMLDivElement, EnhancedCardProps>(({ children, className }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        'w-full h-full flex flex-col gap-3 overflow-auto p-4',
        BackgroundVariants(),
        className,
      )}
    >
      {children}
    </div>
  );
});

export default CardEID;
