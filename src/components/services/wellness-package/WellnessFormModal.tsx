import { Form, FormInstance, Input, Modal, UploadFile } from 'antd';
import Editor from '../../Editor';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import ImageUpload from '../../imageUpload';
import { UploadChangeParam } from 'antd/es/upload';

interface WellnessFormModalProps {
  open: boolean;
  title: string;
  onCancel: () => void;
  okText: string;
  form: FormInstance;
  onSubmit: (values: any) => void;
  confirmLoading: boolean;
  data?: string | null | undefined;
  editorChange?: ((_: any, editor: ClassicEditor) => void) | undefined;
  fileList: UploadFile[] | any;
  onChange?: ((info: UploadChangeParam<UploadFile<any>>) => void) | undefined;
  preparationData?: string | null | undefined;
  preparationChange?: ((_: any, editor: ClassicEditor) => void) | undefined;
}

const WellnessFormModal = ({
  open,
  title,
  onCancel,
  okText,
  form,
  onSubmit,
  confirmLoading,
  data,
  editorChange,
  fileList,
  onChange,
  preparationData,
  preparationChange,
}: WellnessFormModalProps) => {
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
        <ImageUpload
          name="image"
          label="Image"
          fileList={fileList}
          onChange={onChange}
        />
        <Form.Item name="price" label="Price">
          <Input />
        </Form.Item>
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
        <Form.Item
          name="preparation"
          label="Preparation"
          rules={[
            {
              required: true,
              message: 'Please input a preparation',
            },
          ]}
        >
          <Editor data={preparationData} onChange={preparationChange} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default WellnessFormModal;
