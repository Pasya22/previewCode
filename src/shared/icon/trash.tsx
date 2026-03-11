import { cn } from '@/core/utils/class.utils';
import { forwardRef } from 'react';
import { IconProps } from './types';
import { IconVariant } from './variants';

interface IconTrash extends IconProps {}

const IconTrash = forwardRef<SVGSVGElement, IconTrash>(({ mode, width, height, ...props }, ref) => {
  return (
    <svg
      ref={ref}
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width={width ?? 22}
      height={height ?? 23}
      viewBox="0 0 22 23"
      fill="none"
    >
      <path
        d="M15.4204 4.4271H19.841V6.19533H18.0728V19.4571C18.0728 19.6915 17.9796 19.9164 17.8138 20.0822C17.648 20.248 17.4231 20.3412 17.1886 20.3412H4.81104C4.57655 20.3412 4.35168 20.248 4.18587 20.0822C4.02007 19.9164 3.92692 19.6915 3.92692 19.4571V6.19533H2.15869V4.4271H6.57926V2.65887H15.4204V4.4271ZM8.34749 8.84768V15.9206H10.1157V8.84768H8.34749ZM11.884 8.84768V15.9206H13.6522V8.84768H11.884Z"
        className={cn(IconVariant({ mode }))}
      />
    </svg>
  );
});

export default IconTrash;
