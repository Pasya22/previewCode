import { ReactNode } from 'react';

const LayoutWrapper = ({ children }: { children: ReactNode }) => {
  return <div className="relative bg-blue-50 w-full min-h-screen flex flex-col">{children}</div>;
};

export default LayoutWrapper;
