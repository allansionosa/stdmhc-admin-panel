import { Form, FormInstance, Input, Modal } from 'antd';
import { UploadChangeParam, UploadFile } from 'antd/es/upload';
import PdfUpload from '../../PdfUpload';

interface BrochureFormModalProps {
  open: boolean;
  title: string;
  onCancel: () => void;
  okText: string;
  form: FormInstance;
  onSubmit: (values: any) => void;
  onChange?: ((info: UploadChangeParam<UploadFile<any>>) => void) | undefined;
  confirmLoading: boolean;
  fileList: UploadFile[] | any;
}
const BrochureFormModal = ({
  open,
  title,
  onCancel,
  okText,
  form,
  onSubmit,
  confirmLoading,
  onChange,
  fileList,
}: BrochureFormModalProps) => {
  return (
    <Form layout="vertical" form={form} onFinish={onSubmit}>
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
        <PdfUpload
          name="brochure"
          label="Brochure"
          fileList={fileList}
          onChange={onChange}
        />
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
      </Modal>
    </Form>
  );
};

export default BrochureFormModal;
