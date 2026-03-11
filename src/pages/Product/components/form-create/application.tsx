import TextEditorEid from '@/shared/editor/rich-text';
import FormFooter from '@/shared/form/footer';
import FormLabel from '@/shared/form/label';
import { Form, Input } from 'antd';
import { useEffect, useRef } from 'react';
import ReactQuill from 'react-quill';
import { useNavigate } from 'react-router-dom';
import { useCreateProductContext } from '../../hooks/create-product-context';
import useApplicationMutation from '../../hooks/use-application-mutation';
import { IProductApplicationBody, IProductApplicationForm } from '../../utils/model';

const Application = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm<IProductApplicationForm>();
  const { activeTab, product, setActiveTab, refetchProductById } = useCreateProductContext();
  const content = product?.detail?.find((item) => item.title === 'Application');
  const editMode = !!content;
  const { addApplication, editApplication } = useApplicationMutation();
  const quillRef = useRef<ReactQuill>(null);
  const getData = (value: string) => {
    form.setFieldValue('content', value);
  };

  const onFinish = (values: IProductApplicationForm) => {
    const body: IProductApplicationBody = {
      content: values.content,
      productId: product?.id,
      title: 'Application',
    };
    const next = () => {
      form.resetFields();
      setActiveTab('4');
      refetchProductById();
    };
    if (editMode) {
      body.id = content.id;
      editApplication(body).then(() => {
        next();
      });
    } else {
      addApplication(body).then(() => {
        next();
      });
    }
  };

  const onCancel = () => {
    navigate('/product');
    form.resetFields();
  };

  useEffect(() => {
    let timeOut: NodeJS.Timeout;
    if (activeTab === '3') {
      timeOut = setTimeout(() => {
        quillRef.current?.focus();
      }, 10);
    }
    return () => clearTimeout(timeOut);
  }, [activeTab]);

  useEffect(() => {
    if (editMode) {
      form.setFieldsValue({
        id: content.id,
        content: content?.content,
      });
    }
  }, [editMode, content]);
  return (
    <Form
      onFinish={onFinish}
      form={form}
      layout="vertical"
      className="w-full flex flex-col gap-3 items-start"
    >
      <Form.Item name="id" hidden>
        <Input hidden />
      </Form.Item>
      <Form.Item
        name={'content'}
        className="w-full h-[259px]"
        label={<FormLabel label="Content" />}
      >
        <TextEditorEid ref={quillRef} value={''} getData={getData} />
      </Form.Item>
      <FormFooter submitText={editMode ? 'Edit Data' : 'Save Data'} onCancel={onCancel} />
    </Form>
  );
};

export default Application;
