import { Form, FormInstance, Input, Modal, Select } from 'antd';
import { UploadChangeParam, UploadFile } from 'antd/es/upload';
import ImageUpload from '../../imageUpload';
import useBranches from '../../hooks/useBranches';
import useHmo from '../../hooks/useHmo';

interface ServiceListFormModalProps {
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
const ServiceListFormModal = ({
  open,
  title,
  onCancel,
  okText,
  form,
  onSubmit,
  confirmLoading,
  onChange,
  fileList,
}: ServiceListFormModalProps) => {
  const { isLoading, error, data } = useBranches();

  if (error) {
    return <p>{`"An error has occurred: " ${error}`}</p>;
  }

  const { isLoading: loading, error: hmoError, data: hmoData } = useHmo();

  if (error) {
    return <p>{`"An error has occurred: " ${hmoError}`}</p>;
  }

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
        {' '}
        <ImageUpload
          name="img"
          label="Image"
          fileList={fileList}
          onChange={onChange}
        />
        <Form.Item
          name="name"
          label="Name"
          rules={[
            {
              required: true,
              message: 'Please input a name',
            },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="branch"
          label="Branches"
          rules={[
            {
              required: true,
              message: 'Please input a branch',
            },
          ]}
        >
          <Select
            options={data}
            mode="multiple"
            allowClear
            loading={isLoading}
            style={{ width: '100%' }}
            placeholder="Select one or more branch"
          />
        </Form.Item>
        <Form.Item name="hmo" label="HMO">
          <Select
            options={hmoData}
            mode="multiple"
            allowClear
            loading={loading}
            style={{ width: '100%' }}
            placeholder="Select one or more hmo"
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ServiceListFormModal;
