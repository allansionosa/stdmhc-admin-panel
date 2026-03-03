import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { Form, FormInstance, Input, Modal, Switch } from 'antd';
import Editor from '../Editor';

interface CareersModalFormProps {
  form: FormInstance;
  open: boolean;
  onSubmit: (values: any) => void;
  onCancel: () => void;
  title: string;
  okText: string;
  qualifications: string;
  handleQualificationChange: (e: any, editor: ClassicEditor) => void;
  confirmLoading: boolean;
}

const CareersModalForm = ({
  open,
  form,
  onSubmit,
  onCancel,
  qualifications,
  handleQualificationChange,
  title,
  okText,
  confirmLoading,
}: CareersModalFormProps) => {
  return (
    <Modal
      title={title}
      open={open}
      onCancel={onCancel}
      width={720}
      onOk={form.submit}
      okText={okText}
      cancelText="Cancel"
      confirmLoading={confirmLoading}
    >
      <Form layout="vertical" form={form} onFinish={onSubmit}>
        <div className="flex gap-x-5">
          <Form.Item label="Enable" name="is_enabled" valuePropName="checked">
            <Switch />
          </Form.Item>
          <Form.Item
            label="Title"
            name="title"
            rules={[{ required: true, message: 'Please input title!' }]}
            className="grow"
          >
            <Input />
          </Form.Item>
        </div>
        <Form.Item label="Department" name="department">
          <Input />
        </Form.Item>
        <Form.Item label="Branch" name="location">
          <Input />
        </Form.Item>
        <Form.Item label="Job Description" name="job_description">
          <Input.TextArea rows={5} />
        </Form.Item>

        <Form.Item
          label="Qualifications"
          name="job_qualifications"
          className="grow"
        >
          <Editor
            data={qualifications}
            wImage={true}
            onChange={handleQualificationChange}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default CareersModalForm;
