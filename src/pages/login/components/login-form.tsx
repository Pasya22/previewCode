import UserIcon from '@/assets/icons/user.svg';
import useAuth from '@/core/hooks/use-auth';
import ButtonEID from '@/shared/button';
import FormLabel from '@/shared/form/label';
import { Form, Input } from 'antd';
import { useNavigate } from 'react-router-dom';

const LoginForm = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const { login } = useAuth();

  const onFinish = (values: { username: string; password: string }) => {
    login(values).then(() => {
      navigate('/');
    });
  };

  return (
    <Form form={form} layout="vertical" className="w-full flex flex-col gap-5" onFinish={onFinish}>
      <Form.Item
        name="username"
        label={<FormLabel className="text-md" label="Username" />}
        rules={[{ required: true, message: 'Please input your username!' }]}
      >
        <Input
          prefix={<img src={UserIcon} width={20} height={20} alt="user" className="mr-1 -mt-0.5" />}
          placeholder="Username"
          className="w-full text-base font-normal p-4 rounded-lg"
        />
      </Form.Item>
      <Form.Item
        name="password"
        label={<FormLabel className="text-md" label="Password" />}
        rules={[{ required: true, message: 'Please input your username!' }]}
      >
        <Input.Password
          placeholder="Password"
          className="w-full text-base font-normal p-4 rounded-lg"
        />
      </Form.Item>
      <Form.Item>
        <ButtonEID
          variant="primary"
          type="submit"
          className="w-full text-lg font-bold p-4 rounded-lg"
        >
          LOG IN
        </ButtonEID>
      </Form.Item>
    </Form>
  );
};

export default LoginForm;
