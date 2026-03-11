import IconFormula from '@/shared/icon/formula';
import IconMasterData from '@/shared/icon/master-data';
import IconDetail from '@/shared/icon/sidebar/detail';
import IconUserRole from '@/shared/icon/user-role';
import { ISidebar } from '@/shared/sidebar/utils/models';

export const LIST_SIDEBAR: ISidebar[] = [
  {
    name: 'Product',
    Image: IconDetail,
    path: '/product',
  },
  {
    name: 'Master Data',
    Image: IconMasterData,
    path: '/',
    child: [
      {
        name: 'Brand',
        path: '/master-data/brand',
      },
      {
        name: 'Category',
        path: '/master-data/category',
      },
    ],
  },
];

export const LIST_SIDEBAR_USER_MANAGEMENT: ISidebar[] = [
  {
    name: 'User Role',
    Image: IconUserRole,
    path: '/management/user-role',
  },
];

export const LIST_SIDEBAR_MASTER_DATA: ISidebar[] = [
  {
    name: 'Device',
    Image: IconMasterData,
    path: '/master-data/device',
  },
  {
    name: 'Parameter',
    Image: IconMasterData,
    path: '/master-data/parameter',
  },
  {
    name: 'Dynamic Data',
    Image: IconMasterData,
    path: '/master-data/dynamic-data',
  },
];

export const LIST_SIDEBAR_REPORT: ISidebar[] = [
  {
    name: 'Report Data',
    Image: IconFormula,
    path: '/report-data',
  },
  {
    name: 'Setting',
    Image: IconMasterData,
    path: '/setting',
    child: [
      {
        name: 'Setting Threshold',
        path: '/setting/threshold',
      },
      {
        name: 'Setting Co2',
        path: '/setting/co2',
      },
    ],
  },
];
