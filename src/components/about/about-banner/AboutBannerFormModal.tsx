import { Form, FormInstance, Modal } from 'antd';
import { UploadChangeParam, UploadFile } from 'antd/es/upload';
import ImageUpload from '../../imageUpload';

interface AboutBannerFormModalProps {
  open: boolean;
  title: string;
  onCancel: () => void;
  okText: string;
  form: FormInstance;
  onSubmit: (values: any) => void;
  onChange?: ((info: UploadChangeParam<UploadFile<any>>) => void) | undefined;
  confirmLoading: boolean;
  fileList: UploadFile[] | any;
  mobileOnChange?:
    | ((info: UploadChangeParam<UploadFile<any>>) => void)
    | undefined;
  mobileFileList: UploadFile[] | any;
}
const AboutBannerFormModal = ({
  open,
  title,
  onCancel,
  okText,
  form,
  onSubmit,
  confirmLoading,
  onChange,
  fileList,
  mobileOnChange,
  mobileFileList,
}: AboutBannerFormModalProps) => {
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
        <div className="grid grid-cols-2">
          <ImageUpload
            name="banner"
            label="Banner"
            fileList={fileList}
            onChange={onChange}
          />
          <ImageUpload
            name="banner_mobile"
            label="Mobile Image"
            onChange={mobileOnChange}
            fileList={mobileFileList}
          />
        </div>
      </Form>
    </Modal>
  );
};

export default AboutBannerFormModal;
