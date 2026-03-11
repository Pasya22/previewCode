import { cn } from '@/core/utils/class.utils';
import { ButtonMode } from '@/shared/button/utils/model';
import { forwardRef } from 'react';
import ButtonEID from '../button';
import Check from '../icon/check';
import IconX from '../icon/x';
import { AlertProps } from './types';
import { AlertTextVariants, AlertVariants } from './variants';

const AlertEID = forwardRef<HTMLDivElement, AlertProps>(
  ({ className, title, message, mode = 'default', action, onClose, ...props }, ref) => {
    return (
      <div ref={ref} {...props} className={cn(AlertVariants({ mode, className }))}>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-1">
            <Check mode={mode} />
            <p className={cn(AlertTextVariants({ mode }), 'font-bold')}>{title}</p>
          </div>
          <IconX mode={mode} onClick={onClose} className="hover:cursor-pointer" />
        </div>
        {message ? <p className={cn(AlertTextVariants({ mode }))}>{message}</p> : null}
        {action ? (
          <ButtonEID
            onClick={action}
            variant={mode === 'default' ? 'secondary' : (mode as ButtonMode)}
          >
            View More
          </ButtonEID>
        ) : null}
      </div>
    );
  },
);

export default AlertEID;
