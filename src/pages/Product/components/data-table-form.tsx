import useCDN from '@/core/hooks/use-cdn';
import FormLabel from '@/shared/form/label';
import { Form, Input, InputRef, UploadFile } from 'antd';
import TextArea from 'antd/es/input/TextArea';
import { useEffect, useRef, useState } from 'react';
import { useCreateProductContext } from '../hooks/create-product-context';
import { TECHNICAL_DATA_TABS, useTechnicalDataContext } from './form-create/technical-data';
import UploadEid from './upload';

const DataTableForm = () => {
  const ref = useRef<InputRef>(null);
  const form = Form.useFormInstance();
  const filePath = Form.useWatch('filePath', form);
  const { activeTab } = useCreateProductContext();
  const { activeTab: technicalActiveTab } = useTechnicalDataContext();
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [fileUpload, setFileUpload] = useState<UploadFile[]>([]);
  const [storeImage, setStoreImage] = useState<string[]>([]);
  const { deleteFile } = useCDN();

  useEffect(() => {
    let timeOut: NodeJS.Timeout;
    if (activeTab === '4' && technicalActiveTab === TECHNICAL_DATA_TABS.DATA_TABLE) {
      timeOut = setTimeout(() => {
        ref?.current?.focus();
      }, 10);
    }
    return () => clearTimeout(timeOut);
  }, [activeTab, technicalActiveTab]);

  useEffect(() => {
    if (filePath) {
      setStoreImage((storeImage) => [...storeImage, filePath]);
    }
  }, [filePath]);
  return (
    <div className="flex flex-col">
      <Form.Item name={'menuTitle'} label={<FormLabel label="Menu Title" />}>
        <Input ref={ref} placeholder="Input Menu Title" allowClear />
      </Form.Item>
      <UploadEid
        accept=".csv, .xls, .xlsx"
        label="File CSV"
        name="file_csv"
        type="doc"
        nameFile="name_file_csv"
        maxCount={1}
        multiple={false}
        note="File must be less than 3MB"
        fileList={fileList}
        fileUpload={fileUpload}
        storeImage={storeImage}
        setFileList={setFileList}
        setFileUpload={setFileUpload}
        setStoreImage={setStoreImage}
        deleteListFileFunc={deleteFile}
      />
      <Form.Item name={'notes'} label={<FormLabel label="Note" />}>
        <TextArea placeholder="Input Notes" rows={5} />
      </Form.Item>
    </div>
  );
};

export default DataTableForm;
