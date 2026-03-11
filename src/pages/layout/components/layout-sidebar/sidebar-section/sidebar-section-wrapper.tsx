import { ReactNode } from 'react';

const SidebarSectionWrapper = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex flex-col py-3 border-b border-b-green-500 dark:border-b-grey-400">
      {children}
    </div>
  );
};

export default SidebarSectionWrapper;
