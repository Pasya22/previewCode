import iconDelete from '@/assets/icons/delete-red.svg';
import iconPlus from '@/assets/icons/plus.svg';
import ButtonEID from '@/shared/button';
import { Form, Input } from 'antd';

interface SpesificationProps {
  handleAddSpecification: () => void;
  specifications: string[];
  handleSpecificationChange: (index: number, value: string) => void;
  handleRemoveSpecification: (index: number) => void;
}

const SpesificationEid = ({
  handleAddSpecification,
  specifications,
  handleSpecificationChange,
  handleRemoveSpecification,
}: SpesificationProps) => {
  return (
    <div className="w-full flex flex-col justify-center gap-[8px]">
      <div className="flex justify-between items-center w-full">
        <span className="text-[16px] font-bold border-l-2 h-5 px-[8px] text-center border-green-600">
          Specification
        </span>
        <ButtonEID
          type="button"
          size="small"
          variant="primary"
          className="w-[20px] h-[26px]"
          onClick={handleAddSpecification}
        >
          <img src={iconPlus} alt="plus" className="h-[16px]" />
        </ButtonEID>
      </div>

      {specifications?.map((spec, index) => (
        <div key={index} className="flex gap-[8px] justify-center items-center   w-full">
          <Form.Item className="w-full">
            <Input
              size="middle"
              allowClear
              className="w-full"
              placeholder="Input specification"
              value={spec}
              onChange={(e) => handleSpecificationChange(index, e.target.value)}
            />
          </Form.Item>

          <img
            src={iconDelete}
            className="w-[20px] h-[20px] cursor-pointer"
            alt="delete"
            onClick={() => handleRemoveSpecification(index)}
          />
        </div>
      ))}
    </div>
  );
};

export default SpesificationEid;
