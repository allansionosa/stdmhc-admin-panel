import { Form, FormInstance, Input, Modal } from 'antd';

export type FaqsFormValues = AddFAQS | EditFAQS;

interface FaqsFormModalProps {
  open: boolean;
  title: string;
  onCancel: () => void;
  okText: string;
  form: FormInstance;
  onSubmit: (values: FaqsFormValues) => void;
  confirmLoading: boolean;
}
const FaqsFormModal = ({
  open,
  title,
  onCancel,
  okText,
  form,
  onSubmit,
  confirmLoading,
}: FaqsFormModalProps) => {
  return (
    <Modal
      open={open}
      title={title}
      onCancel={onCancel}
      width={700}
      closable={false}
      maskClosable={false}
      okText={okText}
      onOk={form.submit}
      forceRender
      confirmLoading={confirmLoading}
    >
      <Form layout="vertical" form={form} onFinish={onSubmit}>
        <Form.Item<FAQS>
          name="title"
          label="Question"
          rules={[
            {
              required: true,
              message: 'Please input a question',
            },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item<FAQS>
          name="description"
          label="Answer"
          rules={[
            {
              required: true,
              message: 'Please input an answer',
            },
          ]}
        >
          <Input.TextArea rows={5} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default FaqsFormModal;
