import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { Form, FormInstance, Input, Modal } from 'antd';
import Editor from '../../Editor';

interface LaboratoryFormModalProps {
  open: boolean;
  title: string;
  onCancel: () => void;
  okText: string;
  form: FormInstance;
  onSubmit: (values: any) => void;
  confirmLoading: boolean;
  data?: string | null | undefined;
  editorChange?: ((_: any, editor: ClassicEditor) => void) | undefined;
}

const LaboratoryFormModal = ({
  open,
  title,
  onCancel,
  okText,
  form,
  onSubmit,
  confirmLoading,
  data,
  editorChange,
}: LaboratoryFormModalProps) => {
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
        <Form.Item
          name="title"
          label="Title"
          rules={[
            {
              required: true,
              message: 'Please input a title',
            },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="description"
          label="Description"
          rules={[
            {
              required: true,
              message: 'Please input a description',
            },
          ]}
        >
          <Editor data={data} onChange={editorChange} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default LaboratoryFormModal;
