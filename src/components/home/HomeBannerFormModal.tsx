import { Form, FormInstance, Input, Modal } from 'antd';
import { UploadChangeParam, UploadFile } from 'antd/es/upload';
import ImageUpload from '../imageUpload';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

interface HomeBannerFormValues {
  image?: UploadFile[];
  title?: string;
  subTitle?: string;
}

interface HomeBannerFormModalProps {
  open: boolean;
  title: string;
  onCancel: () => void;
  okText: string;
  form: FormInstance;
  onSubmit: (values: HomeBannerFormValues) => void;
  onChange?: ((info: UploadChangeParam<UploadFile>) => void) | undefined;
  confirmLoading: boolean;
  fileList: UploadFile[];
  data?: string | null | undefined;
  editorChange?: ((_: unknown, editor: ClassicEditor) => void) | undefined;
}
const HomeBannerFormModal = ({
  open,
  title,
  onCancel,
  okText,
  form,
  onSubmit,
  confirmLoading,
  onChange,
  fileList,
}:
HomeBannerFormModalProps) => {
  return (
    <Modal
      open={open}
      title={title}
      onCancel={onCancel}
      // width={500}
      closable={false}
      maskClosable={false}
      okText={okText}
      onOk={form.submit}
      forceRender
      confirmLoading={confirmLoading}
    >
      <Form layout="vertical" form={form} onFinish={onSubmit}>
        <div className="flex  flex-wrap gap-5">
          {' '}
          <ImageUpload
            name="image"
            label="Desktop Image"
            onChange={onChange}
            fileList={fileList}
          />
          <Form.Item label="Title" name="title">
            <Input />
          </Form.Item>
          <Form.Item label="Sub Title" name="subTitle">
            <Input />
          </Form.Item>
          {/* <ImageUpload
            name="image_mobile"
            label="Mobile Image"
            onChange={mobileOnChange}
            fileList={mobileFileList}
          /> */}
        </div>
      </Form>
    </Modal>
  );
};

export default HomeBannerFormModal;
