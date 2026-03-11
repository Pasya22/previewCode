import useFetchProductById from '@/core/hooks/slice/get-product-by-id';
import BreadCrumbEID from '@/shared/breadcrumb';
import Label from '@/shared/header/label';
import { Tabs, TabsProps } from 'antd';
import { useMemo, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import Application from './components/form-create/application';
import BasicInfo from './components/form-create/basic-info';
import Description from './components/form-create/description';
import TechnicalData from './components/form-create/technical-data';
import UploadFileDownload from './components/form-create/upload-file-download';
import UploadVideo from './components/form-create/upload-video';
import { CreateProductContext } from './hooks/create-product-context';

const Create = () => {
  const { id } = useParams();
  const formEdit: { state: boolean } = useLocation();
  const isEdit = !!formEdit?.state;
  // const isEdit = true;
  const { dataProductById, refetchProductById } = useFetchProductById(id ?? '');

  const [activeTab, setActiveTab] = useState<string>('1');

  const handleChangeTab = (activeKey: string) => {
    setActiveTab(activeKey);
  };

  const items: TabsProps['items'] = useMemo(() => {
    const temp = [
      {
        key: '1',
        label: 'Basic Info',
        children: <BasicInfo />,
      },
    ];

    if (isEdit) {
      const editTabs = [
        {
          key: '2',
          label: 'Description',
          children: <Description />,
        },
        {
          key: '3',
          label: 'Application',
          children: <Application />,
        },
        {
          key: '4',
          label: 'Technical Data',
          children: <TechnicalData />,
        },
        {
          key: '5',
          label: 'Download File',
          children: <UploadFileDownload />,
        },
        {
          key: '6',
          label: 'Video',
          children: <UploadVideo />,
        },
      ];
      return [...temp, ...editTabs];
    }
    return temp;
  }, [isEdit, id]);

  return (
    <CreateProductContext.Provider
      value={{
        isEdit,
        activeTab,
        setActiveTab,
        refetchProductById,
        product: dataProductById,
      }}
    >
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
          <div className="w-full flex flex-col justify-between items-center pb-[10px] pr-5">
            <Label
              title={isEdit ? 'Edit Resource' : `Add New Resource`}
              subTitle={isEdit ? 'Edit data resource' : 'Insert new resource '}
            />
            <Tabs
              className="w-full"
              activeKey={activeTab}
              onChange={handleChangeTab}
              items={items}
            />
          </div>
        </div>
      </div>
    </CreateProductContext.Provider>
  );
};

export default Create;
