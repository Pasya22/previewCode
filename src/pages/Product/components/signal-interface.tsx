import iconDelete from '@/assets/icons/delete-red.svg';
import iconPlus from '@/assets/icons/plus.svg';
import ButtonEID from '@/shared/button';
import FormLabel from '@/shared/form/label';
import { Form, Input, InputRef } from 'antd';
import { useEffect, useRef } from 'react';
import { useCreateProductContext } from '../hooks/create-product-context';
import { TECHNICAL_DATA_TABS, useTechnicalDataContext } from './form-create/technical-data';

const SignalInterface = () => {
  const { activeTab } = useCreateProductContext();
  const { activeTab: technicalActiveTab } = useTechnicalDataContext();
  const ref = useRef<InputRef>(null);

  useEffect(() => {
    let timeOut: NodeJS.Timeout;
    if (activeTab === '4' && technicalActiveTab === TECHNICAL_DATA_TABS.SIGNAL_INTERFACE) {
      timeOut = setTimeout(() => {
        ref?.current?.focus();
      }, 10);
    }
    return () => clearTimeout(timeOut);
  }, [activeTab, technicalActiveTab]);
  return (
    <Form.List name={'signalInterface'} initialValue={[{ title: '', list: [{ value: '' }] }]}>
      {(fields, { add, remove }) => (
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center w-full">
            <span className="text-[16px] font-bold border-l-2 h-5 px-[8px] text-center border-green-600">
              Signal Interface
            </span>
            <ButtonEID
              type="button"
              size="small"
              variant="primary"
              className="w-[20px] h-[26px]"
              onClick={() => add()}
            >
              <img src={iconPlus} alt="plus" className="h-[16px]" />
            </ButtonEID>
          </div>

          {fields.map(({ key, name }) => (
            <div
              key={`field-${key}`}
              className="flex flex-col gap-[8px] justify-center items-center w-full border border-neutral-700 rounded-lg p-3"
            >
              <div className="w-full flex gap-2 items-end">
                <Form.Item
                  className="w-full"
                  label={<FormLabel label="Title" />}
                  name={[name, 'title']}
                >
                  <Input
                    ref={ref}
                    size="middle"
                    allowClear
                    className="w-full"
                    placeholder="Input measurement"
                  />
                </Form.Item>
                <img
                  src={iconDelete}
                  className="w-[20px] h-[20px] cursor-pointer"
                  alt="delete"
                  onClick={() => remove(name)}
                />
              </div>

              <Form.List name={[name, 'list']} initialValue={[{ value: '' }]}>
                {(listFields, { add, remove }) => (
                  <div className="w-full flex flex-col gap-2">
                    {listFields.map(({ key: listKey, name: listName }) => (
                      <div
                        key={`list-field-${listKey}`}
                        className="flex gap-2 justify-center items-end w-full"
                      >
                        <Form.Item
                          name={[listName, 'data']}
                          className="w-full"
                          label={<FormLabel label="Data" />}
                        >
                          <Input
                            size="middle"
                            allowClear
                            className="w-full"
                            placeholder="Input value"
                          />
                        </Form.Item>
                        <Form.Item
                          name={[listName, 'value']}
                          className="w-full"
                          label={<FormLabel label="Value" />}
                        >
                          <Input
                            size="middle"
                            allowClear
                            className="w-full"
                            placeholder="Input value"
                          />
                        </Form.Item>
                        <img
                          src={iconDelete}
                          className="w-[20px] h-[20px] cursor-pointer"
                          alt="delete"
                          onClick={() => remove(listName)}
                        />
                      </div>
                    ))}
                    <ButtonEID
                      type="button"
                      size="small"
                      variant="primary"
                      className="text-sm"
                      onClick={() => add()}
                    >
                      <img src={iconPlus} alt="plus" className="h-[16px]" />
                      Add Submenu
                    </ButtonEID>
                  </div>
                )}
              </Form.List>
            </div>
          ))}
        </div>
      )}
    </Form.List>
  );
};

export default SignalInterface;
