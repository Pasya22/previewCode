import useFetchBrand from '@/core/hooks/slice/get-brand';
import useFetchCategory from '@/core/hooks/slice/get-category';
import useFetchSubCategory from '@/core/hooks/slice/get-subcategory';
import useCDN from '@/core/hooks/use-cdn';
import FormFooter from '@/shared/form/footer';
import FormLabel from '@/shared/form/label';
import { Form, Input, InputRef, Select, UploadFile } from 'antd';
import { UploadChangeParam } from 'antd/es/upload';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateProductContext } from '../../hooks/create-product-context';
import useBasicInfoMutation from '../../hooks/use-basic-info-mutation';
import { IBasicInfoProductBody, IBasicInfoProductForm } from '../../utils/model';
import Specification from '../specification-v2';
import UploadEid from '../upload';

const BasicInfo = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm<IBasicInfoProductForm>();
  const { isEdit, activeTab, setActiveTab, product, refetchProductById } =
    useCreateProductContext();
  const brandId = Form.useWatch('brandId', form);
  const categoryId = Form.useWatch('categoryId', form);
  const file = Form.useWatch('file_path', form);
  const inputRef = useRef<InputRef>(null);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [fileUpload, setFileUpload] = useState<UploadFile[]>([]);
  const [storeImage, setStoreImage] = useState<string[]>([]);

  const { dataBrand } = useFetchBrand();
  const { dataCategory } = useFetchCategory(brandId);
  const { dataSubCategory } = useFetchSubCategory(categoryId);
  const { uploadFile, deleteFile } = useCDN();
  const { addBasicInfo, editBasicInfo } = useBasicInfoMutation();

  const onFinish = async (values: IBasicInfoProductForm) => {
    try {
      const uploadPromises =
        file?.map(async (f: UploadChangeParam['file']) => {
          const formData = new FormData();
          if (f.originFileObj) {
            formData.append('doc', f.originFileObj);
          }
          return uploadFile(formData).then((res) => res.data.file_url);
        }) ?? [];

      //! Menunggu semua gambar selesai diunggah
      const uploadedImages = await Promise.all(uploadPromises);

      //! Menyimpan hasil upload ke state
      const imagePaths = [...storeImage, ...uploadedImages];
      const body: IBasicInfoProductBody = {
        name: values.name,
        series: values.series,
        brandId: values.brandId,
        categoryId: values.categoryId,
        subCategoryId: values.subCategoryId,
        spesifikasi: values.specification.map((item) => item.name),
        imagePaths,
      };

      const next = () => {
        form.resetFields();
        setActiveTab('2');
        refetchProductById();
      };

      if (isEdit) {
        body.id = values.id;
        editBasicInfo(body).then(() => {
          next();
        });
      } else {
        addBasicInfo(body).then((res) => {
          next();
          navigate(`/product-create/${res.data.data.id}`, {
            state: {
              state: true,
            },
          });
        });
      }
    } catch {
      throw new Error('Upload failed');
    }
  };

  const onCancel = () => {
    navigate('/product');
    form.resetFields();
  };

  useEffect(() => {
    let timeOut: NodeJS.Timeout;
    if (activeTab === '1') {
      timeOut = setTimeout(() => {
        inputRef.current?.input?.focus();
      }, 10);
    }
    return () => clearTimeout(timeOut);
  }, [activeTab]);

  useEffect(() => {
    if (isEdit) {
      form.resetFields();
      setFileList([]);
      setFileUpload([]);
      setStoreImage([]);
      form.setFieldsValue({
        id: product?.id,
        name: product?.name,
        series: product?.series,
        brandId: product?.brandId,
        categoryId: product?.categoryId,
        subCategoryId: product?.subCategoryId,
        specification: product?.spesifikasi.map((item) => ({ name: item })) ?? [],
      });
      setStoreImage(product?.imagePaths ?? []);
    }
  }, [isEdit, product]);

  return (
    <Form
      form={form}
      onFinish={onFinish}
      layout="vertical"
      className="w-full flex  flex-col gap-[12px] items-start h-fit"
    >
      <Form.Item name={'id'} hidden>
        <Input hidden />
      </Form.Item>
      <Form.Item name={'name'} label={<FormLabel label="Product Name" />} className="w-full">
        <Input ref={inputRef} size="middle" className="w-full" placeholder="Input product name" />
      </Form.Item>
      <div className="flex w-full gap-[12px]">
        <Form.Item name={'series'} label={<FormLabel label="Product Series" />} className="w-full">
          <Input size="middle" className="w-full" placeholder="Input product series" />
        </Form.Item>
        <Form.Item label={<FormLabel label="Brand" />} className="w-full" name={'brandId'}>
          <Select
            showSearch
            placeholder="Select brand"
            size="middle"
            className="w-full"
            options={dataBrand?.map((item) => ({
              label: item.name,
              value: item.id,
            }))}
          />
        </Form.Item>
      </div>
      <div className="flex w-full gap-[12px]">
        <Form.Item label={<FormLabel label="Category" />} className="w-full" name={'categoryId'}>
          <Select
            showSearch
            placeholder="Select Category"
            size="middle"
            className="w-full"
            options={dataCategory?.map((item) => ({
              label: item.name,
              value: item.id,
            }))}
          />
        </Form.Item>
        <Form.Item
          label={<FormLabel label="Sub Category" />}
          className="w-full"
          name={'subCategoryId'}
        >
          <Select
            placeholder="Select Sub category"
            showSearch
            size="middle"
            className="w-full"
            options={dataSubCategory?.map((item) => ({
              label: item.name,
              value: item.id,
            }))}
          />
        </Form.Item>
      </div>
      <UploadEid
        multiple
        type="image"
        name="file_path"
        nameFile={'file_name'}
        accept=".jpg, .png, .svg"
        label="Images"
        fileList={fileList}
        fileUpload={fileUpload}
        storeImage={storeImage}
        setFileList={setFileList}
        setFileUpload={setFileUpload}
        setStoreImage={setStoreImage}
        deleteListFileFunc={deleteFile}
        note="File must be less than 3MB (.jpg, .png, .svg)"
      />

      <Specification />

      <FormFooter
        className="border-grey-400"
        onCancel={onCancel}
        submitText={isEdit ? 'Edit Data' : 'Save Data'}
      />
    </Form>
  );
};

export default BasicInfo;
