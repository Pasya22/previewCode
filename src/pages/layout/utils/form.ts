import { ISidebar } from '@/shared/sidebar/utils/models';
import { ISidebarServer } from '../hooks/use-sidebar';
import { sidebarIcon } from './constant';

export const generateSidebar = (item: ISidebarServer): ISidebar => {
  return {
    ...item,
    Image: sidebarIcon[item.image],
    child: item.child.map((item) => ({
      ...item,
      Image: sidebarIcon[item.image!],
    })),
  };
};
