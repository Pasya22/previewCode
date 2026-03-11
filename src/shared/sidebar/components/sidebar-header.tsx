import { cn } from '@/core/utils/class.utils';
import { CSSProperties } from 'react';
import { useSidebarContext } from '../hooks/use-sidebar-context';
import SidebarAction from './sidebar-action';
import SidebarLabel from './sidebar-label';

const SidebarHeader = () => {
  const { isActive, level, isChild, item } = useSidebarContext();
  const style: CSSProperties = {
    paddingLeft: level ? `${18 + level * 9}px` : '',
  };

  const hasChildren = item.child && item.child.length > 0;
  const parent = hasChildren && !isChild;
  return (
    <div
      style={style}
      className={cn(
        'flex w-full items-center justify-between px-3 py-1.5 rounded',
        parent ? '' : isActive ? 'bg-green-600 dark:bg-green-500' : '',
      )}
    >
      <SidebarLabel />
      <SidebarAction />
    </div>
  );
};

export default SidebarHeader;
