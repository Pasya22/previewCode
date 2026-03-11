import useFetchBrand from '@/core/hooks/slice/get-brand';
import useFetchCategory from '@/core/hooks/slice/get-category';
import useFetchProductById from '@/core/hooks/slice/get-product-by-id';
import useFetchSubCategory from '@/core/hooks/slice/get-subcategory';
import useUploadImage from '@/core/hooks/use-upload-image';
// import { CommonReadOnlyInputVariants } from '@/core/variants/global.variant';
import BreadCrumbEID from '@/shared/breadcrumb';
import FormFooter from '@/shared/form/footer';
import FormLabel from '@/shared/form/label';
import Label from '@/shared/header/label';
import { Form, Input, Select } from 'antd';
import { UploadChangeParam, UploadFile } from 'antd/es/upload';
import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import DetailEid from './components/detail';
import SpesificationEid from './components/spesification';
import UploadEid from './components/upload';
import useProductMutation from './hooks/use-mutation';
import { IProduct } from './utils/model';

interface FormProduct {
  customername?: string;
  isView?: boolean;
}

interface IFormProductBody {
  id?: string;
  name: string;
  key: string;
  brandId: string;
  categoryId: string;
  subCategoryId: string;
  spesifikasi: string[];
  detail: { title: string; content: string }[];
  imagePaths: string[];
}

const CreateProduct = ({ isView }: FormProduct) => {
  const navigate = useNavigate();
  const formEdit: { state: boolean } = useLocation();
  const isEdit = !!formEdit?.state;
  const [form] = Form.useForm<IProduct>();
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  // const file_name = Form.useWatch('file_name', form);
  // const download_file_name = Form.useWatch('download_file_name', form);
  // const file_video_name = Form.useWatch('file_video_name', form);
  const [fileUpload, setFileUpload] = useState<UploadFile[]>([]);
  const { dataBrand } = useFetchBrand();
  const file = Form.useWatch('file_path', form);
  const { uploadImage } = useUploadImage();
  const [storeImage, setStoreImage] = useState<string[]>([]);
  const [brandId, setBrandId] = useState<string>();
  const [categoryId, setCategoryId] = useState<string>();
  const [subCategoryId, setSubCategory] = useState<string>();
  const { dataCategory } = useFetchCategory(brandId);
  const { dataSubCategory } = useFetchSubCategory(categoryId);
  const { addProduct, editProduct } = useProductMutation();
  const { id } = useParams();
  const { dataProductById } = useFetchProductById(id ?? '');
  const [specifications, setSpecifications] = useState<string[]>(['']);
  const [details, setDetails] = useState([{ title: '', content: '' }]);
  const { deleteImage } = useUploadImage();

  const handleAddSpecification = () => {
    setSpecifications([...specifications, '']);
  };

  const handleRemoveSpecification = (index: number) => {
    setSpecifications(specifications.filter((_, i) => i !== index));
  };

  const handleSpecificationChange = (index: number, value: string) => {
    const updatedSpecs = [...specifications];
    updatedSpecs[index] = value;
    setSpecifications(updatedSpecs);
  };

  const addDetail = () => {
    setDetails([...details, { title: '', content: '' }]);
  };

  const removeDetail = (index: number) => {
    setDetails(details.filter((_, i) => i !== index));
  };

  const updateTitle = (index: number, value: string) => {
    const updatedDetails = [...details];
    updatedDetails[index].title = value;
    setDetails(updatedDetails);
  };

  const updateContent = (index: number, value: string) => {
    const updatedDetails = [...details];
    updatedDetails[index].content = value;
    setDetails(updatedDetails);
  };

  const onFinish = async (values: IProduct) => {
    try {
      const uploadPromises =
        file?.map(async (f: UploadChangeParam['file']) => {
          const formData = new FormData();
          if (f.originFileObj) {
            formData.append('Images', f.originFileObj);
          }
          return uploadImage(formData).then((res) => res.data.data[0]);
        }) ?? [];

      //! Menunggu semua gambar selesai diunggah
      const uploadedImages = await Promise.all(uploadPromises);

      //! Menyimpan hasil upload ke state
      setStoreImage([...storeImage, ...uploadedImages]);
      const imagePaths = [...storeImage, ...uploadedImages];

      // membuat payload untuk file download
      const data: IFormProductBody = {
        name: values.name,
        key: values.series,
        brandId: brandId,
        categoryId: categoryId,
        subCategoryId: subCategoryId,
        spesifikasi: specifications,
        detail: details,
        imagePaths,
      };
      if (isEdit) {
        data.id = values.id;
        editProduct(data).then(() => {
          navigate('/product');
        });
      } else {
        addProduct(data).then(() => {
          navigate('/product');
        });
      }
    } catch {
      throw new Error('Upload Failed');
    }
  };

  useEffect(() => {
    if (isEdit && dataProductById) {
      form.setFieldsValue({
        id: dataProductById?.id,
        name: dataProductById?.name,
        series: dataProductById?.series,
        brandName: dataProductById?.brandId,
        categoryName: dataProductById?.categoryId,
        subCategoryName: dataProductById?.subCategoryId,
      });
    }
  }, [dataProductById]);
  useEffect(() => {
    if (dataProductById) {
      setBrandId(dataProductById?.brandId);
      setCategoryId(dataProductById?.categoryId);
      setSubCategory(dataProductById?.subCategoryId);
      setSpecifications(dataProductById?.spesifikasi);
      setDetails(dataProductById?.detail);
      setStoreImage(dataProductById?.imagePaths);
    }
  }, [dataProductById]);

  return (
    <div className="w-full h-full max-h-[80vh] space-y-3">
      <BreadCrumbEID
        items={[
          {
            label: 'Product',
            path: '/product',
          },
          {
            label: isEdit ? `Edit Product` : `Add Product`,
            path: '#',
          },
        ]}
      />
      <div className="relative h-full mb-24 max-h-[80vh] bg-white overflow-auto rounded-[4px] p-[16px]">
        <div className="w-full flex justify-between items-center pb-[10px] pr-5">
          <Label
            title={isEdit ? 'Edit New Resource' : `Add New Resource`}
            subTitle={isEdit ? 'Edit data resource' : 'Insert new resource '}
          />
        </div>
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
            <Input size="middle" className="w-full" placeholder="Input product name" />
          </Form.Item>
          <div className="flex w-full gap-[12px]">
            <Form.Item name={'key'} label={<FormLabel label="Product Series" />} className="w-full">
              <Input size="middle" className="w-full" placeholder="Input product series" />
            </Form.Item>
            <Form.Item label={<FormLabel label="Brand" />} className="w-full" name={'brandName'}>
              <Select
                showSearch
                placeholder="Select brand"
                size="middle"
                className="w-full"
                onChange={(id: string) => setBrandId(id)}
                options={dataBrand?.map((item) => ({
                  label: item.name,
                  value: item.id,
                }))}
              />
            </Form.Item>
          </div>
          <div className="flex w-full gap-[12px]">
            <Form.Item
              label={<FormLabel label="Category" />}
              className="w-full"
              name={'categoryName'}
            >
              <Select
                showSearch
                placeholder="Select Category"
                size="middle"
                className="w-full"
                onChange={(id) => setCategoryId(id)}
                options={dataCategory?.map((item) => ({
                  label: item.name,
                  value: item.id,
                }))}
              />
            </Form.Item>
            <Form.Item
              label={<FormLabel label="Sub Category" />}
              className="w-full"
              name={'subCategoryName'}
            >
              <Select
                placeholder="Select Sub category"
                showSearch
                size="middle"
                className="w-full"
                onChange={(id) => setSubCategory(id)}
                options={dataSubCategory?.map((item) => ({
                  label: item.name,
                  value: item.id,
                }))}
              />
            </Form.Item>
          </div>
          <UploadEid
            type="image"
            name="file_path"
            nameFile={'file_name'}
            accept=".jpg, .png"
            label="Images"
            multiple
            isView={isView}
            storeImage={storeImage}
            setStoreImage={setStoreImage}
            fileUpload={fileUpload}
            setFileUpload={setFileUpload}
            fileList={fileList}
            setFileList={setFileList}
            deleteListFileFunc={deleteImage}
            note="File must be less than 3MB (.jpg, .png)"
          />

          <SpesificationEid
            handleAddSpecification={handleAddSpecification}
            handleRemoveSpecification={handleRemoveSpecification}
            handleSpecificationChange={handleSpecificationChange}
            specifications={specifications}
          />

          <DetailEid
            addDetail={addDetail}
            details={details}
            removeDetail={removeDetail}
            updateContent={updateContent}
            updateTitle={updateTitle}
          />
          <div className={` w-full py-3 mt-10 relative bottom-0 `}>
            <FormFooter
              className="border-grey-400"
              onCancel={() => navigate('/product')}
              submitText={isEdit ? 'Edit Resource' : 'Save Resource'}
            />
          </div>
        </Form>
      </div>
    </div>
  );
};

export default CreateProduct;
