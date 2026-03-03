import { Form, FormInstance, Input, Modal } from 'antd';

interface ChangeEmailModalProps {
  title: string;
  isModalOpen: boolean;
  onCancel: () => void;
  form: FormInstance;
  confirmLoading: boolean;
  onCreate: (values: ResultAccPasswordEmail) => void;
}
const ChangeEmailModal = ({
  title,
  isModalOpen,
  onCancel,
  form,
  confirmLoading,
  onCreate,
}: ChangeEmailModalProps) => {
  return (
    <Modal
      title={title}
      open={isModalOpen}
      onCancel={onCancel}
      closable={false}
      maskClosable={false}
      centered
      confirmLoading={confirmLoading}
      okText="Save"
      onOk={form.submit}
    >
      <Form layout="vertical" form={form} onFinish={onCreate}>
        <Form.Item
          label="Email Address"
          name="email"
          rules={[
            { required: true, message: 'Please enter your email address!' },
            { type: 'email', message: 'Please enter a valid email address' },
          ]}
        >
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ChangeEmailModal;
