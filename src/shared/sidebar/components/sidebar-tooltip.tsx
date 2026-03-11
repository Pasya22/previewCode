import { Tooltip } from 'antd';
import { useSidebarContext } from '../hooks/use-sidebar-context';
import { SidebarTooltipProps } from '../utils/models';

export const SidebarTooltip = ({ children }: SidebarTooltipProps) => {
  const { item } = useSidebarContext();
  const name = item?.name;
  if ((name?.length as number) > 15) {
    return (
      <Tooltip className="w-full" title={name}>
        {children}
      </Tooltip>
    );
  }
  return <>{children}</>;
};
