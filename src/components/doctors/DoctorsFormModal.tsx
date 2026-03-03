import { Form, FormInstance, Input, Modal, Select } from 'antd';
import { UploadChangeParam, UploadFile } from 'antd/es/upload';
import ImageUpload from '../imageUpload';

export type DoctorsFormValues = AddDoctors | EditDoctors;

type DoctorsFormRawValues = DoctorsFormValues & {
  workDays: string | string[];
};

interface DoctorsFormModalProps {
  open: boolean;
  title: string;
  onCancel: () => void;
  okText: string;
  form: FormInstance;
  onSubmit: (values: DoctorsFormValues) => void;
  onChange?: ((info: UploadChangeParam<UploadFile>) => void) | undefined;
  confirmLoading: boolean;
  fileList: UploadFile[] | undefined;
}

const DoctorsFormModal = ({
  open,
  title,
  onCancel,
  okText,
  form,
  onSubmit,
  onChange,
  confirmLoading,
  fileList,
}: DoctorsFormModalProps) => {
  const handleFinish = (values: DoctorsFormRawValues) => {
    const workDays = Array.isArray(values.workDays)
      ? values.workDays.join(', ')
      : values.workDays;

    onSubmit({
      ...values,
      workDays,
    });
  };

  return (
    <Modal
      open={open}
      title={title}
      onCancel={onCancel}
      width={900}
      closable={false}
      maskClosable={false}
      okText={okText}
      onOk={form.submit}
      forceRender
      confirmLoading={confirmLoading}
    >
      <Form layout="vertical" form={form} onFinish={handleFinish}>
        <div className="flex gap-5">
          <ImageUpload
            name="image"
            label="Image"
            fileList={fileList}
            onChange={onChange}
          />

          <div className="w-full">
            <Form.Item
              className="grow"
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
              className="grow"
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
          </div>
        </div>

        <Form.Item
          name="specialties"
          label="Specialties"
          rules={[
            {
              required: true,
              message: 'Please input specialties',
            },
          ]}
        >
          <Input.TextArea rows={3} />
        </Form.Item>

        <Form.Item
          name="workDays"
          label="Working Days"
          rules={[
            {
              required: true,
              message: 'Please select working days',
            },
          ]}
        >
          <Select
            mode="multiple"
            allowClear
            placeholder="Select working days"
            style={{ width: '100%' }}
            options={[
              { label: 'Mon', value: 'Mon' },
              { label: 'Tue', value: 'Tue' },
              { label: 'Wed', value: 'Wed' },
              { label: 'Thu', value: 'Thu' },
              { label: 'Fri', value: 'Fri' },
              { label: 'Sat', value: 'Sat' },
              { label: 'Sun', value: 'Sun' },
            ]}
          />
        </Form.Item>

        <Form.Item
          name="workHours"
          label="Working Hours"
          rules={[
            {
              required: true,
              message: 'Please input working hours',
            },
          ]}
        >
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default DoctorsFormModal;
