import { Form, FormInstance, Input, Modal, Select } from 'antd';
import { UploadChangeParam, UploadFile } from 'antd/es/upload';
import ImageUpload from '../imageUpload';

export type NewsEventFormValues = AddNewsEvents | EditNewsEvents;

interface NewsEventFormModalProps {
  open: boolean;
  title: string;
  onCancel: () => void;
  okText: string;
  form: FormInstance;
  onSubmit: (values: NewsEventFormValues) => void;
  onChange?: ((info: UploadChangeParam<UploadFile>) => void) | undefined;
  confirmLoading: boolean;
  fileList: UploadFile[] | undefined;
}
const NewsEventFormModal = ({
  open,
  title,
  onCancel,
  okText,
  form,
  onSubmit,
  onChange,
  confirmLoading,
  fileList,
}: NewsEventFormModalProps) => {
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
        <Form.Item name="type" label="Type" initialValue="news">
          <Select
            style={{ width: 120 }}
            allowClear
            options={[
              {
                value: 'news',
                label: 'News',
              },
              {
                value: 'events',
                label: 'Events',
              },
              {
                value: 'promo',
                label: 'Promo',
              },
            ]}
            placeholder="select it"
          ></Select>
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
          <Input.TextArea rows={5} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default NewsEventFormModal;
