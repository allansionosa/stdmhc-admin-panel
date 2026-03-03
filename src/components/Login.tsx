import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserActions } from '../store/store';
import { cookieLog, handleError } from '../helpers';
import Cookies from 'js-cookie';
import { login } from '../api/auth';
import { Button, Form, Input, Spin } from 'antd';

const Login = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useUserActions();
  const isLoggedIn = Cookies.get(cookieLog);

  useEffect(() => {
    if (isLoggedIn) {
      navigate('/');
    }
  }, [isLoggedIn]);

  const handleLogin = async (values: FormValueTypes) => {
    try {
      setIsLoading(true);
      const response = await login(values);

      setUser(response.username, response.role, response.token);
      if (response.role === 'marketing' || response.role === 'admin')
        navigate('/home');
      else navigate('/', { replace: true });
      Cookies.set(cookieLog, 'true', {
        path: '/',
        expires: 2,
      });
      window.location.reload();
    } catch (err) {
      handleError(err);
    } finally {
      setIsLoading(false);
    }
  };
  return isLoggedIn ? (
    <div className="w-full h-screen grid items-center justify-center">
      <Spin />
    </div>
  ) : (
    <div className="flex h-screen">
      {/* Left Section: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-gray-100">
        <div className="max-w-md w-full px-8 py-10 bg-white shadow-lg rounded-lg">
          <div className="pb-5 flex justify-center">
            <img src="/STDHMC.png" width={200} alt="STDHMC Logo" />
          </div>
          <h1 className="text-2xl font-semibold text-center text-primary">
            Santo Tomas Doctors Hospital and Medical Center, Inc.
            <span className="block text-lg text-gray-500">Admin Panel</span>
          </h1>
          <Form layout="vertical" requiredMark={false} onFinish={handleLogin}>
            <Form.Item
              label="Username"
              name="username"
              rules={[
                { required: true, message: 'Please input your Username' },
              ]}
            >
              <Input className="py-2 px-4 border rounded-lg" />
            </Form.Item>
            <Form.Item
              label="Password"
              name="password"
              rules={[
                { required: true, message: 'Please input your Password' },
              ]}
            >
              <Input.Password className="py-2 px-4 border rounded-lg" />
            </Form.Item>
            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                loading={isLoading}
                className="w-full py-2 bg-primary hover:bg-primary-dark text-white font-medium rounded-lg"
              >
                Login
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>

      {/* Right Section: Hero Image */}
      <div className="hidden lg:block lg:w-1/2">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url('/STDHMCI_BUILDING.jpg')`,
          }}
        ></div>
      </div>
    </div>
  );
};

export default Login;
