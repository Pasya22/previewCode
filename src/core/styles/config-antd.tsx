import { ConfigProvider, theme } from 'antd';
import { ReactNode } from 'react';
import { useAppSelector } from '../store/hooks';

const { darkAlgorithm, defaultAlgorithm } = theme;

export default function ConfigProviderAntd({ children }: { children: ReactNode }) {
  const { isDarkMode } = useAppSelector((state) => state.darkMode);

  return (
    <ConfigProvider
      componentSize="middle"
      theme={{
        token: {
          fontFamily: 'Inter',
          colorPrimary: '#009B4C',
          colorError: '#f13535',
        },
        algorithm: isDarkMode ? darkAlgorithm : defaultAlgorithm,
        components: {
          Input: {
            activeBg: isDarkMode ? '#2C2D2F' : '#FBFBFB',
            colorBgContainer: isDarkMode ? '#2C2D2F' : '#FBFBFB',
            activeBorderColor: '#009B4C',
            hoverBorderColor: '#009B4C',
            colorBorder: isDarkMode ? '#595A5D' : '#D1D5DB',
            colorBgContainerDisabled: isDarkMode ? '#31353A' : '#FBFBFB',
            addonBg: isDarkMode ? '#2C2D2F' : '#F9F9F9',
            fontSize: 12,
            colorTextPlaceholder: isDarkMode ? '#747577' : '#9CA3AF',
          },
          Select: {
            optionActiveBg: isDarkMode ? '#1B1D20' : '#FBFBFB',
            colorBgContainer: isDarkMode ? '#2C2D2F' : '#FBFBFB',
            multipleItemBorderColor: '#009B4C',
            optionSelectedBg: '#009B4C10',
            optionPadding: 12,
            colorBorder: isDarkMode ? '#747577' : '#D1D5DB',
            colorBgContainerDisabled: isDarkMode ? '#31353A' : '#FBFBFB',
            fontSize: 12,
            fontSizeSM: 6,
            optionFontSize: 10,
          },
          InputNumber: {
            activeBg: isDarkMode ? '#1B1D20' : '#FBFBFB',
            colorBgContainer: isDarkMode ? '#232629' : '#FBFBFB',
            activeBorderColor: '#009B4C',
            hoverBorderColor: '#009B4C',
            colorBorder: isDarkMode ? '#747577' : '#D1D5DB',
            colorBgContainerDisabled: isDarkMode ? '#31353A' : '#FBFBFB',
            controlHeightLG: 50,
            fontSize: 12,
          },
          Message: {
            contentPadding: 0,
          },
          FloatButton: {
            colorFillContent: isDarkMode ? '#009B4C' : '#FBFBFB',
          },
          DatePicker: {
            // activeBg: isDarkMode ? '#1B1D20' : '#FBFBFB',
            colorBgContainer: isDarkMode ? '#232629' : '#F9F9F9',
            activeBorderColor: '#009B4C',
            hoverBorderColor: '#009B4C',
            colorBorder: isDarkMode ? '#747577' : '#D1D5DB',
            colorBgContainerDisabled: isDarkMode ? '#31353A' : '#F9F9F9',
            fontSize: 12,
          },
          Calendar: {
            colorBgContainer: isDarkMode ? '#1B1D20' : '#F9F9F9',
            fontSize: 12,
          },
          Modal: {
            contentBg: isDarkMode ? '#2C2D2F' : '#F9F9F9',
          },
          Checkbox: {
            colorBorder: isDarkMode ? '#747577' : '#009B4C',
            colorBgContainer: isDarkMode ? '#2C2D2F' : '#FBFBFB',
          },
          Form: {
            itemMarginBottom: 0,
            inlineItemMarginBottom: 0,
            verticalLabelMargin: 0,
            verticalLabelPadding: 2,
          },
          Popover: {
            padding: 0,
          },
          Collapse: {
            contentBg: '#2C2D2F',
          },
          Card: {
            bodyPadding: 8,
          },
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
}
