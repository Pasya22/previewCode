import TextEditorEid from '@/shared/editor/rich-text';
import FormLabel from '@/shared/form/label';
import { Form } from 'antd';

const TextEditor = () => {
  const getData = () => {};
  return (
    <div className="h-fit min-h-[250px] !bg-white">
      <Form.Item className="w-full m-0" label={<FormLabel label="Content" />}>
        <TextEditorEid value={''} getData={getData} />
      </Form.Item>
    </div>
  );
};

export default TextEditor;
