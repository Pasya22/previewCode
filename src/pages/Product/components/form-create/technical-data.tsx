import useCDN from '@/core/hooks/use-cdn';
import FormFooter from '@/shared/form/footer';
import { Form, Input, Tabs, TabsProps } from 'antd';
import { UploadFile } from 'antd/es/upload';
import { createContext, Dispatch, SetStateAction, useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateProductContext } from '../../hooks/create-product-context';
import useTechnicalDataMutation from '../../hooks/use-technical-data-mutation';
import {
  DetailTechnicalDataForm,
  GroupTechnicalData,
  IProductTechnicalDataBody,
  IProductTechnicalDataForm,
} from '../../utils/model';
import DataTableForm from '../data-table-form';
import GeneralData from '../general-data';
import Measurement from '../measurement';
import SignalInterface from '../signal-interface';

const TECHNICAL_DATA_TYPE = {
  Measurement: 'Measurement',
  SignalInterface: 'SignalInterface',
  GeneralData: 'GeneralData',
};

export const TECHNICAL_DATA_TABS = {
  MEASUREMENT: 'Measurement',
  SIGNAL_INTERFACE: 'Signal Interface & Supply',
  GENERAL_DATA: 'General Data',
  DATA_TABLE: 'Data Table',
} as const;

type TechnicalDataTabs = (typeof TECHNICAL_DATA_TABS)[keyof typeof TECHNICAL_DATA_TABS];

const items: TabsProps['items'] = [
  {
    key: TECHNICAL_DATA_TABS.MEASUREMENT,
    label: 'Measurement',
    children: <Measurement />,
    forceRender: true,
  },
  {
    key: TECHNICAL_DATA_TABS.SIGNAL_INTERFACE,
    label: 'Signal Interface & Supply',
    children: <SignalInterface />,
    forceRender: true,
  },
  {
    key: TECHNICAL_DATA_TABS.GENERAL_DATA,
    label: 'General Data',
    children: <GeneralData />,
    forceRender: true,
  },
  {
    key: TECHNICAL_DATA_TABS.DATA_TABLE,
    label: 'Data Table',
    children: <DataTableForm />,
    forceRender: true,
  },
];

interface TechnicalDataContext {
  isEdit: boolean;
  activeTab: string;
  setActiveTab: Dispatch<SetStateAction<string>>;
}

const TechnicalDataContext = createContext<TechnicalDataContext>(null);
export const useTechnicalDataContext = () => {
  const context = useContext(TechnicalDataContext);
  if (!context) {
    throw new Error('useTechnicalDataContext must be used within a TechnicalDataProvider');
  }
  return context;
};

const TechnicalData = () => {
  const navigate = useNavigate();
  const {
    product,
    setActiveTab: setActiveTabContext,
    refetchProductById,
  } = useCreateProductContext();
  const [isEdit, setIsEdit] = useState(false);
  const [form] = Form.useForm<IProductTechnicalDataForm>();
  const [activeTab, setActiveTab] = useState<TechnicalDataTabs>(TECHNICAL_DATA_TABS.MEASUREMENT);
  const file: UploadFile = Form.useWatch('file_csv', form);
  const { addTechnicalData, editTechnicalData } = useTechnicalDataMutation();
  const { uploadFile } = useCDN();

  const onChangeTab = (activeKey: string) => {
    setActiveTab(activeKey as TechnicalDataTabs);
  };

  const onFinish = async (values: IProductTechnicalDataForm) => {
    let filePath: string;

    if (file) {
      const formData: FormData = new FormData();
      formData.append('File', file[0].originFileObj);

      const res = await uploadFile(formData);
      filePath = res.data.file_url;
    } else {
      filePath = values.filePath;
    }

    //! Menyimpan hasil upload ke state
    const measurementGroup: GroupTechnicalData = values.measurement
      ? {
          type: TECHNICAL_DATA_TYPE.Measurement,
          details: values.measurement.map((data) => ({
            title: data.title,
            dataDetail: data.list,
          })),
        }
      : null;

    const signalInterfaceGroup: GroupTechnicalData = values.signalInterface
      ? {
          type: TECHNICAL_DATA_TYPE.SignalInterface,
          details: values.signalInterface?.map((data) => ({
            title: data.title,
            dataDetail: data.list,
          })),
        }
      : undefined;

    const generalDataGroup: GroupTechnicalData = values.generalData
      ? {
          type: TECHNICAL_DATA_TYPE.GeneralData,
          details: values.generalData.map((data) => ({
            title: data.title,
            dataDetail: data.list,
          })),
        }
      : undefined;
    const typeGroups: GroupTechnicalData[] = [];
    if (measurementGroup) {
      typeGroups.push(measurementGroup);
    }
    if (signalInterfaceGroup) {
      typeGroups.push(signalInterfaceGroup);
    }
    if (generalDataGroup) {
      typeGroups.push(generalDataGroup);
    }
    const body: IProductTechnicalDataBody = {
      productId: product?.id,
      filePath,
      menuTitle: values.menuTitle,
      notes: values.notes,
      typeGroups,
    };
    const next = () => {
      form.resetFields();
      setActiveTabContext('5');
      refetchProductById();
      setActiveTab('Measurement');
    };
    if (isEdit) {
      body.id = values.id;
      editTechnicalData(body).then(() => next());
    } else {
      addTechnicalData(body).then(() => next());
    }
  };

  const onCancel = () => {
    navigate('/product');
    form.resetFields();
  };

  useEffect(() => {
    const technicalDatas = product?.technicalDatas;
    if (!technicalDatas || technicalDatas.typeGroups.length === 0) return;
    setIsEdit(true);

    const getGroup = (type: string) => {
      return technicalDatas.typeGroups?.find((data) => data.type === type);
    };

    const mapGroupToForm = (group: GroupTechnicalData): DetailTechnicalDataForm[] => {
      return (
        group?.details?.map((detail) => ({
          title: detail.title,
          list: detail.dataDetail,
        })) ?? []
      );
    };

    form.setFieldsValue({
      id: technicalDatas.id,
      measurement: mapGroupToForm(getGroup(TECHNICAL_DATA_TYPE.Measurement)),
      signalInterface: mapGroupToForm(getGroup(TECHNICAL_DATA_TYPE.SignalInterface)),
      generalData: mapGroupToForm(getGroup(TECHNICAL_DATA_TYPE.GeneralData)),
      menuTitle: technicalDatas.menuTitle ?? '',
      notes: technicalDatas.notes ?? '',
      filePath: technicalDatas.filePath,
    });
  }, [product]);
  return (
    <TechnicalDataContext.Provider value={{ isEdit, activeTab, setActiveTab }}>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        className="w-full flex flex-col gap-3 items-start"
      >
        <Form.Item name={'id'} hidden>
          <Input hidden />
        </Form.Item>
        <Form.Item name={'filePath'} hidden>
          <Input hidden />
        </Form.Item>
        <Tabs className="w-full" activeKey={activeTab} items={items} onChange={onChangeTab} />
        <FormFooter onCancel={onCancel} submitText={isEdit ? 'Edit Data' : 'Save Data'} />
      </Form>
    </TechnicalDataContext.Provider>
  );
};

export default TechnicalData;
