import { App, Button, Form, Modal } from 'antd';
import Editor from '../../Editor';
import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { editAboutUs } from '../../../api';
import { handleError } from '../../../helpers';
import { useUser } from '../../../store/store';

const EditAboutUs = ({ data }: { data: AboutUs }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [editorData, setEditorData] = useState('');
  const { message } = App.useApp();
  const queryClient = useQueryClient();
  const [aboutForm] = Form.useForm();
  const { token, username } = useUser();

  const getPlainText = (html: string) =>
    html
      .replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/g, ' ')
      .trim();

  const handleOpen = () => {
    setIsOpen(true);
    setEditorData(data.description);
    aboutForm.setFieldsValue({ description: data.description });
  };

  const handleCancel = () => setIsOpen(false);
  const handleEditorChange = (_: unknown, editor: ClassicEditor) => {
    const value = editor.getData();
    setEditorData(value);
    aboutForm.setFieldsValue({ description: value });
  };

  const editAboutUsMutation = useMutation({
    mutationFn: async () => {
      try {
        if (!username) throw new Error('Username is required');

        const response = await editAboutUs(
          { description: editorData, updatedBy: username },
          data.id,
          token
        );
        message.success(response);
        setIsOpen(false);
      } catch (err) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['about-us'] });
    },
  });
  return (
    <div>
      <Button type="primary" onClick={handleOpen}>
        Edit
      </Button>
      <Modal
        title="About Us"
        open={isOpen}
        onCancel={handleCancel}
        width={800}
        closable={false}
        maskClosable={false}
        okText="Save"
        onOk={aboutForm.submit}
        confirmLoading={editAboutUsMutation.isPending}
      >
        <Form onFinish={() => editAboutUsMutation.mutate()} form={aboutForm}>
          <Form.Item
            name="description"
            required
            rules={[
              {
                validator: async (_rule, value?: string) => {
                  if (!getPlainText(value ?? '')) {
                    return Promise.reject(new Error("About Us can't be empty"));
                  }
                },
              },
            ]}
          >
            <Editor data={editorData} onChange={handleEditorChange} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default EditAboutUs;
