import iconDelete from '@/assets/icons/delete-red.svg';
import iconPlus from '@/assets/icons/plus.svg';
import ButtonEID from '@/shared/button';
import TextEditorEid from '@/shared/editor/rich-text';
import FormLabel from '@/shared/form/label';
import { Collapse, Form, Input } from 'antd';
import React from 'react';

interface DetailProps {
  addDetail: () => void;
  details: { title: string; content: string }[];
  removeDetail: (index: number) => void;
  updateTitle: (index: number, value: string) => void;
  updateContent: (index: number, value: string) => void;
}

const DetailEid = ({
  addDetail,
  details,
  removeDetail,
  updateTitle,
  updateContent,
}: DetailProps) => {
  return (
    <div className="w-full flex flex-col justify-center gap-2 mt-5">
      <div className="flex justify-between items-center w-full">
        <span className="text-[16px] font-bold border-l-2 h-5 px-[8px] text-center border-green-600">
          Detail
        </span>
        <ButtonEID
          type="button"
          size="small"
          variant="primary"
          className="w-[20px] h-[26px]"
          onClick={addDetail}
        >
          <img src={iconPlus} alt="plus" className="h-[16px]" />
        </ButtonEID>
      </div>

      {details?.map((detail, index) => (
        <div key={index} className="flex gap-2 w-full h-fit !bg-white">
          <Collapse
            collapsible="header"
            className="w-full h-fit !bg-white"
            defaultActiveKey={[index.toString()]}
            items={[
              {
                key: index.toString(),
                extra: (
                  <img
                    src={iconDelete}
                    className="w-[20px] h-[20px] cursor-pointer"
                    alt="delete"
                    onClick={() => removeDetail(index)}
                  />
                ),
                label: `Detail ${details?.[index].title ? '|' : ''}  ${details?.[index].title} `,
                children: (
                  <div className="h-fit min-h-[320px] !bg-white">
                    <Form.Item className="w-full" label={<FormLabel label="Title" />}>
                      <Input
                        size="middle"
                        className="w-full"
                        placeholder="Application"
                        value={detail.title}
                        onChange={(e) => updateTitle(index, e.target.value)}
                      />
                    </Form.Item>
                    <Form.Item className="w-full m-0" label={<FormLabel label="Content" />}>
                      <TextEditorEid
                        value={detail.content}
                        getData={(e) => updateContent(index, e)}
                      />
                    </Form.Item>
                  </div>
                ),
              },
            ]}
          />
        </div>
      ))}
    </div>
  );
};

export default DetailEid;
