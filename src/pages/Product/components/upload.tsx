import useMessage from '@/core/hooks/use-message';
import { cn } from '@/core/utils/class.utils';
import { normFile } from '@/core/utils/download.utils';
import FormLabel from '@/shared/form/label';
import IconX from '@/shared/icon/x';
import { UseMutateAsyncFunction } from '@tanstack/react-query';
import { Badge, Form, Image, Input, Upload, UploadFile } from 'antd';
import { RcFile, UploadProps } from 'antd/es/upload';
import { UploadRef } from 'antd/es/upload/Upload';
import { Dispatch, forwardRef, SetStateAction } from 'react';
import CsvPreviewCard from './card-review';

interface UploadEidProps {
  name: string | (string | number)[];
  nameFile: string | (string | number)[];
  label: string;
  accept: string;
  isView?: boolean;
  size?: number;
  note?: string;
  type: 'image' | 'doc';
  multiple?: boolean;
  maxCount?: number;
  fileList: UploadFile[];
  fileUpload: UploadFile[];
  storeImage: string[];
  setFileList: Dispatch<SetStateAction<UploadFile[]>>;
  setFileUpload: Dispatch<SetStateAction<UploadFile[]>>;
  setStoreImage: Dispatch<SetStateAction<string[]>>;
  deleteListFileFunc: UseMutateAsyncFunction<unknown, unknown, string, unknown>;
}

const UploadEid = forwardRef<UploadRef, UploadEidProps>(
  (
    {
      name,
      nameFile,
      size = 3_000_000,
      label,
      type,
      accept,
      isView = false,
      multiple = false,
      maxCount,
      note = 'File must be less than 3MB',
      fileList,
      setFileList,
      storeImage,
      setStoreImage,
      fileUpload,
      setFileUpload,
      deleteListFileFunc,
    },
    ref,
  ) => {
    const { openMessage } = useMessage();
    const handleBeforeUpload = (file: RcFile) => {
      if (file.size > size) {
        openMessage({
          title: 'Error',
          message: 'File size should be less than 3 MB',
          mode: 'danger',
        });
      }
      setFileUpload((pre) => [...pre, file]);

      return false;
    };

    const handleChange: UploadProps['onChange'] = (info) => {
      let newFileList = [...info.fileList];

      newFileList = newFileList.map((file) => {
        if (file.response) {
          file.url = file.response.url;
        }
        file.status = 'done';
        return file;
      });
      setFileList(newFileList);
    };

    const handleRemove = (file: UploadFile) => {
      const index = fileUpload.indexOf(file);
      const newFileList = fileUpload.slice();
      newFileList.splice(index, 1);
      setFileUpload(newFileList);
    };

    const handleRemoveFile = (imageUrl: string) => {
      const urls = imageUrl.split('/');
      const fileName = urls[urls.length - 1];
      deleteListFileFunc(fileName).then(() => {
        setStoreImage(storeImage.filter((item) => item !== imageUrl));
      });
    };
    return (
      <div className="w-full flex flex-col gap-[8px]">
        <div className="flex flex-row gap-6 items-center">
          {storeImage?.map((item, index) => (
            <div className="w-[100px] mt-3 relative" key={`image-${index}`}>
              <Badge
                className={cn(
                  'absolute border border-red-500 rounded-md hover:bg-red-50 hover:border-red-300 cursor-pointer transition-colors duration-200',
                  {
                    '-right-4': type === 'image',
                    '-right-9': type === 'doc',
                  },
                )}
                status="error"
                size="default"
                onClick={() => handleRemoveFile(item)}
                count={<IconX mode="danger" />}
              />
              {type === 'image' ? (
                <Image key={index} width={100} src={'http://' + item} />
              ) : (
                <CsvPreviewCard fileUrl={'http://' + item} />
              )}
            </div>
          ))}
        </div>

        <Form.Item
          name={name}
          className="w-full m-0"
          label={<FormLabel label={label} />}
          valuePropName={isView ? '' : 'filelist'}
          getValueFromEvent={normFile}
        >
          {isView ? (
            <>
              <Form.Item name={nameFile} hidden>
                <Input hidden size="middle" readOnly />
              </Form.Item>
            </>
          ) : (
            <>
              <Upload
                disabled={storeImage.length === maxCount && maxCount !== 0}
                ref={ref}
                className="flex flex-col"
                accept={accept}
                beforeUpload={handleBeforeUpload}
                onChange={handleChange}
                onRemove={handleRemove}
                fileList={fileList}
                multiple={multiple}
                maxCount={maxCount}
              >
                <Form.Item className="m-0" name={nameFile}>
                  <Input
                    disabled={storeImage.length === maxCount && maxCount !== 0}
                    addonBefore={
                      <div className="w-full h-[27px] flex items-center hover:cursor-pointer">
                        Choose Files
                      </div>
                    }
                    size="middle"
                    className="w-full"
                    value={''}
                    readOnly
                  />
                </Form.Item>
                <span className="text-xs text-grey-300">{note}</span>
              </Upload>
            </>
          )}
        </Form.Item>
      </div>
    );
  },
);

export default UploadEid;
