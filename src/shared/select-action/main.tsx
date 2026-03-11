import { PlusOutlined } from '@ant-design/icons';
import { Divider, Select, Space } from 'antd';
import debounce from 'lodash.debounce';
import React, { ReactNode, useCallback } from 'react';
import Button from '../../shared/button';
import ButtonEID from '../../shared/button';

interface SelectProps {
  dataOption: { label: string; value: string }[] | undefined;
  placeholder: string;
  handleAdd?: () => void;
  onlySearch?: boolean;
  handleCancel?: () => void;
  onChange?: (e: string) => void;
  handleSearch?: (e: string) => void;
  value?: string;
  defaultValue?: string | null;
  labelAdd?: string;
  disabeld?: boolean;
  component?: ReactNode;
  className?: string;
}

const SelectAction = ({
  handleAdd,
  dataOption,
  placeholder,
  onChange,
  value,
  defaultValue = '',
  labelAdd,
  handleSearch,
  disabeld,
  handleCancel,
  component,
  className,
}: SelectProps) => {
  const debouncedSearch = useCallback(
    debounce((value: string) => {
      if (handleSearch) {
        handleSearch(value);
      }
    }, 500),
    [handleSearch],
  );

  const onInputChange = (event: string) => {
    debouncedSearch(event);
  };

  return (
    <Select
      dropdownStyle={{ backgroundColor: '#fff' }}
      placeholder={`${placeholder}`}
      onChange={onChange}
      value={value}
      showSearch
      allowClear
      onSearch={onInputChange}
      defaultValue={defaultValue}
      optionFilterProp="label"
      disabled={disabeld}
      className={className}
      dropdownRender={(menu) => (
        <>
          {menu}
          <Divider style={{ borderColor: '#a0a2a4', margin: '8px 0' }} />
          {component}
          <div className="flex items-center w-auto">
            {handleAdd && (
              <Space style={{ padding: '0 6px 2px' }} className="flex justify-start">
                <ButtonEID
                  className="w-full border gap-2 px-3 items-center h-8 text-white bg-blue-500 hover:bg-blue-300 font-semibold rounded"
                  onClick={handleAdd}
                >
                  <PlusOutlined />
                  {labelAdd || 'Add Item'}
                </ButtonEID>
              </Space>
            )}
            {handleCancel && (
              <Space style={{ padding: '0 6px 2px' }} className="flex justify-start">
                <Button
                  className="border border-red-700 h-8 text-red-500 font-semibold"
                  variant="outline-danger"
                  onClick={handleCancel}
                >
                  Cancel
                </Button>
              </Space>
            )}
          </div>
        </>
      )}
      options={dataOption?.map((option) => ({
        label: option.label,
        value: option.value,
      }))}
    />
  );
};

export default SelectAction;
