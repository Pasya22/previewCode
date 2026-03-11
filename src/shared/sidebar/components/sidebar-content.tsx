import { cn } from '@/core/utils/class.utils';
import { DropdownVariants } from '@/core/variants/list.variants';
import useSidebarChild from '@/pages/layout/hooks/use-sidebar-child';
import { ReactNode } from 'react';
import { useSidebarContext } from '../hooks/use-sidebar-context';
import SidebarList from './sidebar-list';

const SidebarContent = ({ children }: { children?: ReactNode }) => {
  const { item, level, show, isDropdown } = useSidebarContext();
  const { id, is_have_component, is_parent } = item!;
  const { dataSidebarChild } = useSidebarChild({
    parent_id: id!,
    is_parent: is_parent!,
  });
  return is_parent || isDropdown ? (
    <div className={cn(DropdownVariants({ show: !!show }))}>
      <div className="overflow-hidden flex flex-col gap-1">
        {id && is_have_component ? (
          <SidebarList
            item={{
              ...item,
              child: undefined,
              Image: undefined,
              image: undefined,
              is_parent: undefined,
            }}
            permissions={[]}
            isChild
            level={level! + 1}
            isDescendant
            isDropdown={false}
          />
        ) : null}
        {id
          ? dataSidebarChild?.map((item, index) => (
              <SidebarList
                key={`sidebar-list-${index}-${id}`}
                item={{
                  ...item,
                  child: undefined,
                  Image: undefined,
                  image: undefined,
                }}
                isChild
                isDropdown={false}
                level={level! + 1}
                isDescendant={false}
                permissions={[]}
              />
            ))
          : null}
        {children}
      </div>
    </div>
  ) : null;
};

export default SidebarContent;
