import { cn } from '@/core/utils/class.utils';
import { FormLabelProps } from './types';

const FormLabel = ({ label, className }: FormLabelProps) => {
  return (
    <h6
      className={cn(
        'text-left text-sm font-bold whitespace-pre-line dark:text-neutral-50',
        className,
      )}
    >
      {label}
    </h6>
  );
};

export default FormLabel;
