import useCDN from '@/core/hooks/use-cdn';
import FormFooter from '@/shared/form/footer';
import { Form, Input, UploadFile } from 'antd';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateProductContext } from '../../hooks/create-product-context';
import useUploadVideoMutation from '../../hooks/use-upload-video-mutation';
import { IProductUploadVideoBody, IProductUploadVideoForm } from '../../utils/model';
import UploadEid from '../upload';

const UploadVideo = () => {
  const navigate = useNavigate();
  const { product } = useCreateProductContext();
  const [form] = Form.useForm<IProductUploadVideoForm>();
  const fileVideo = Form.useWatch('fileVideo', form);
  const { uploadFile, deleteFile } = useCDN();
  const { addVideoUpload, editVideoUpload, isPendingUploadVideo, isPendingAddVideoUpload } =
    useUploadVideoMutation();
  const isEdit = !!product?.productVideo?.filePath;
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [fileUpload, setFileUpload] = useState<UploadFile[]>([]);
  const [storeImage, setStoreImage] = useState<string[]>([]);

  const onFinish = async (values: IProductUploadVideoForm) => {
    if (!fileVideo) return;
    try {
      const formData = new FormData();
      formData.append('doc', fileVideo[0].originFileObj);
      const res = await uploadFile(formData);

      const filePath = res.data.file_url;
      const body: IProductUploadVideoBody = {
        productId: product.id,
        filePath,
      };

      if (isEdit) {
        body.id = values.id;
        editVideoUpload(body).then(() => {
          onCancel();
        });
      } else {
        addVideoUpload(body).then(() => {
          onCancel();
        });
      }
    } catch {
      throw new Error('Error uploading video');
    }
  };

  const onCancel = () => {
    navigate('/product');
    form.resetFields();
  };

  useEffect(() => {
    if (isEdit && product?.productVideo) {
      form.setFieldValue('id', product.productVideo.id);
      setStoreImage([product.productVideo?.filePath]);
    }
  }, [isEdit, product]);
  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onFinish}
      className="w-full flex flex-col gap-3 items-start"
    >
      <Form.Item hidden name={'id'}>
        <Input hidden />
      </Form.Item>
      <UploadEid
        type="doc"
        name="fileVideo"
        nameFile="fileVideoName"
        accept=".mp4, .avi, .mov, .mkv, .webmp"
        label="Upload Video"
        isView={false}
        multiple={false}
        maxCount={1}
        size={10_000_000}
        fileList={fileList}
        fileUpload={fileUpload}
        storeImage={storeImage}
        setFileList={setFileList}
        setFileUpload={setFileUpload}
        setStoreImage={setStoreImage}
        deleteListFileFunc={deleteFile}
        note="File must be less than 10MB (.mp4, .avi, .mov, .mkv, .webmp)"
      />
      <FormFooter
        disabled={!fileVideo}
        submitText={isEdit ? 'Edit Video' : 'Save Video'}
        isLoading={isPendingAddVideoUpload || isPendingUploadVideo}
        onCancel={onCancel}
      />
    </Form>
  );
};

export default UploadVideo;
