import iconDelete from '@/assets/icons/delete-red.svg';
import iconPlus from '@/assets/icons/plus.svg';
import ButtonEID from '@/shared/button';
import { Form, Input } from 'antd';

const Specification = () => {
  return (
    <Form.List
      name="specification"
      initialValue={[
        {
          specification: '',
        },
      ]}
    >
      {(fields, { add, remove }) => (
        <>
          <div className="flex justify-between items-center w-full">
            <span className="text-[16px] font-bold border-l-2 h-5 px-[8px] text-center border-green-600">
              Specification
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
            <div key={`field-${key}`} className="flex gap-[8px] justify-center items-center w-full">
              <Form.Item className="w-full" name={[name, 'name']}>
                <Input
                  size="middle"
                  allowClear
                  className="w-full"
                  placeholder="Input specification"
                />
              </Form.Item>

              <img
                src={iconDelete}
                className="w-[20px] h-[20px] cursor-pointer"
                alt="delete"
                onClick={() => remove(name)}
              />
            </div>
          ))}
        </>
      )}
    </Form.List>
  );
};

export default Specification;
