import { ModalActionProps } from '@/shared/modal/types';
import { ISidebar } from '@/shared/sidebar/utils/models';
import { COLOR_THEME } from './constant';

export interface ModalConfigurationProps extends ModalActionProps {
  item?: ISidebar;
}

export interface ColorThemeProps {
  name: COLOR_THEME;
  color: string;
}
