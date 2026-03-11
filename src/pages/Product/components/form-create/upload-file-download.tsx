import iconDelete from '@/assets/icons/delete-red.svg';
import iconPlus from '@/assets/icons/plus.svg';
import useCDN from '@/core/hooks/use-cdn';
import ButtonEID from '@/shared/button';
import FormFooter from '@/shared/form/footer';
import FormLabel from '@/shared/form/label';
import { Form, Input, InputRef, UploadFile } from 'antd';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateProductContext } from '../../hooks/create-product-context';
import useFileDownloadMutation from '../../hooks/use-file-download-mutation';
import { IProductUploadFileBody, IProductUploadFileForm, UploadFileBody } from '../../utils/model';
import UploadEid from '../upload';

const UploadFileDownload = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm<IProductUploadFileForm>();
  const { activeTab, setActiveTab, product, refetchProductById } = useCreateProductContext();
  const inputRef = useRef<InputRef>(null);
  const editMode = product?.downloads.length > 0;

  const { addFileUpload, editFileUpload } = useFileDownloadMutation();
  const { uploadFile } = useCDN();

  const onFinish = async (values: IProductUploadFileForm) => {
    if (values.fileDownload.length === 0) {
      return;
    }
    const body: IProductUploadFileBody = {
      downloads: [],
    };

    const nextTab = () => {
      form.resetFields();
      setActiveTab('6');
      refetchProductById();
    };
    try {
      for (const file of values.fileDownload) {
        const temp: Partial<UploadFileBody> = {
          productId: product.id,
          title: file.title,
          description: file.description,
        };

        if (!file.downloadFile || file.downloadFile.length === 0) {
          temp.filePath = file.filePath;
        } else {
          const formData = new FormData();
          formData.append('doc', file.downloadFile[0].originFileObj);
          const res = await uploadFile(formData);
          temp.filePath = res.data.file_url;
        }

        if (editMode && file.id) {
          temp.id = file.id;
        }

        body.downloads.push(temp as UploadFileBody);
      }

      if (editMode) {
        editFileUpload(body).then(() => {
          nextTab();
        });
      } else {
        addFileUpload(body).then(() => {
          nextTab();
        });
      }
    } catch {
      throw new Error('Error uploading file');
    }
  };
  const onCancel = () => {
    navigate('/product');
    form.resetFields();
  };

  useEffect(() => {
    let timeOut: NodeJS.Timeout;
    if (activeTab === '5') {
      timeOut = setTimeout(() => {
        inputRef.current?.input?.focus();
      }, 10);
    }
    return () => clearTimeout(timeOut);
  }, [activeTab]);

  useEffect(() => {
    if (product?.downloads && product?.downloads.length > 0) {
      const initialValues: IProductUploadFileForm = {
        fileDownload: product.downloads.map((download) => ({
          id: download.id,
          title: download.title,
          description: download.description,
          filePath: download.filePath,
          downloadFile: [],
        })),
      };
      form.setFieldsValue(initialValues);
    }
  }, [product]);
  return (
    <div className="flex flex-col gap-2">
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        className="w-full flex flex-col gap-3 items-start"
      >
        <Form.List name={'fileDownload'} initialValue={[{ title: '', description: '' }]}>
          {(fields, { add, remove }) => (
            <div className="w-full flex flex-col gap-2">
              <div className="flex justify-between items-center w-full">
                <span className="text-[16px] font-bold border-l-2 h-5 px-[8px] text-center border-green-600">
                  File Download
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
                  key={`file-${key}`}
                  className="flex flex-col gap-2 w-full h-fit !bg-white border border-neutral-700 rounded-lg p-3"
                >
                  <div className="flex flex-col">
                    <div className="flex gap-2 items-center">
                      <Form.Item name={[name, 'id']} hidden>
                        <Input hidden />
                      </Form.Item>
                      <Form.Item
                        className="w-1/2"
                        label={<FormLabel label="Title" />}
                        name={[name, 'title']}
                      >
                        <Input ref={inputRef} />
                      </Form.Item>
                      <Form.Item
                        className="w-1/2"
                        label={<FormLabel label="Description" />}
                        name={[name, 'description']}
                      >
                        <Input />
                      </Form.Item>
                    </div>
                    <UploadFileComponent
                      order={name}
                      name={[name, 'downloadFile']}
                      nameFile={[name, 'nameDownloadFile']}
                    />
                  </div>

                  <ButtonEID variant="outline-danger" onClick={() => remove(name)}>
                    <img className="size-4" src={iconDelete} alt="button-delete" />
                    Remove
                  </ButtonEID>
                </div>
              ))}
            </div>
          )}
        </Form.List>
        <FormFooter onCancel={onCancel} submitText={editMode ? 'Edit File' : 'Save File'} />
      </Form>
    </div>
  );
};

interface UploadFileComponent {
  order?: number;
  name: string | (string | number)[];
  nameFile: string | (string | number)[];
}

const UploadFileComponent = ({ name, nameFile, order }: UploadFileComponent) => {
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [fileUpload, setFileUpload] = useState<UploadFile[]>([]);
  const [storeImage, setStoreImage] = useState<string[]>([]);
  const form = Form.useFormInstance<IProductUploadFileForm>();
  const filePath = Form.useWatch(['fileDownload', order, 'filePath'], form);
  const { deleteFile } = useCDN();

  useEffect(() => {
    if (filePath) {
      setStoreImage([filePath]);
    }
  }, [filePath]);

  return (
    <>
      <UploadEid
        name={name}
        nameFile={nameFile}
        accept=".pdf, .docs, .xlsx, .jpg, .png, .zip, .rar, .dwg, .X_T, .stp"
        label="Download File"
        isView={false}
        maxCount={1}
        type="doc"
        size={1024 * 1024 * 10} // 3MB
        multiple={false}
        fileList={fileList}
        fileUpload={fileUpload}
        storeImage={storeImage}
        setFileList={setFileList}
        setFileUpload={setFileUpload}
        setStoreImage={setStoreImage}
        deleteListFileFunc={deleteFile}
        note="File must be less than 10MB (.pdf, .docs, .xlsx, .jpg, .png, .zip, .rar, .dwg, .X_T, .stp)"
      />
      <Form.Item name={[order, 'filePath']} hidden>
        <Input hidden />
      </Form.Item>
    </>
  );
};

export default UploadFileDownload;
