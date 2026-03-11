import { cn } from '@/core/utils/class.utils';
import { LabelProps } from './types';

const Label = ({ subTitle, title, className }: LabelProps) => {
  return (
    <div className={cn('w-full flex flex-col gap-1', className)}>
      <h5 className="dark:text-neutral-50 text-[18px] font-bold">{title}</h5>
      <p className="dark:text-grey-300 text-[14px]">{subTitle}</p>
    </div>
  );
};

export default Label;
