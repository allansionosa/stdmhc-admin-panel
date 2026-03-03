import { Form, FormInstance, Input, Modal } from 'antd';
import { UploadChangeParam, UploadFile } from 'antd/es/upload';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import ImageUpload from '../../imageUpload';
import Editor from '../../Editor';

export type BoardDirectorsFormValues = AddBoardDirectors | EditBoardDirectors;

interface BoardDirectorsFormModalProps {
  open: boolean;
  title: string;
  onCancel: () => void;
  okText: string;
  form: FormInstance;
  onSubmit: (values: BoardDirectorsFormValues) => void;
  onChange?: ((info: UploadChangeParam<UploadFile>) => void) | undefined;
  confirmLoading: boolean;
  fileList: UploadFile[] | undefined;
  achievementsData?: string | null | undefined;
  achievementsChange?:
    | ((_: unknown, editor: ClassicEditor) => void)
    | undefined;
}

const BoardDirectorsFormModal = ({
  open,
  title,
  onCancel,
  okText,
  form,
  onSubmit,
  onChange,
  confirmLoading,
  fileList,
  achievementsData,
  achievementsChange,
}: BoardDirectorsFormModalProps) => {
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
      <Form layout="vertical" form={form} onFinish={onSubmit}>
        <div className="flex  gap-5">
          <ImageUpload
            name="image"
            label="Image"
            fileList={fileList}
            onChange={onChange}
          />

          <div className="w-full">
            {' '}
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
          name="position"
          label="Position"
          rules={[
            {
              required: true,
              message: 'Please input a position',
            },
          ]}
        >
          <Input />
        </Form.Item>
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
          name="achievements"
          label="Achievements"
          rules={[
            {
              required: true,
              message: 'Please input achievements',
            },
          ]}
        >
          <Editor data={achievementsData} onChange={achievementsChange} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default BoardDirectorsFormModal;
