import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Button, Form, Modal } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { editCompanyProfile } from '../../../api';
import { handleError } from '../../../helpers';
import Editor from '../../Editor';

const EditCompanyProfile = ({ data }: { data: CompanyProfile }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [editorData, setEditorData] = useState('');
  const { message } = App.useApp();
  const queryClient = useQueryClient();
  const [companyProfileForm] = Form.useForm();
  const { token, username } = useUser();

  const getPlainText = (html: string) =>
    html
      .replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/g, ' ')
      .trim();

  const handleOpen = () => {
    setIsOpen(true);
    setEditorData(data.description);
    companyProfileForm.setFieldsValue({ description: data.description });
  };

  const handleCancel = () => setIsOpen(false);
  const handleEditorChange = (_: unknown, editor: ClassicEditor) => {
    const value = editor.getData();
    setEditorData(value);
    companyProfileForm.setFieldsValue({ description: value });
  };

  const editCompanyProfileMutation = useMutation({
    mutationFn: async () => {
      try {
        if (!username) throw new Error('Username is required');

        const response = await editCompanyProfile(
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
      queryClient.invalidateQueries({ queryKey: ['company-profile'] });
    },
  });

  return (
    <div>
      <Button type="primary" onClick={handleOpen}>
        Edit
      </Button>{' '}
      <Modal
        title="Company Profile"
        open={isOpen}
        onCancel={handleCancel}
        width={800}
        closable={false}
        maskClosable={false}
        okText="Save"
        onOk={companyProfileForm.submit}
        confirmLoading={editCompanyProfileMutation.isPending}
      >
        <Form
          onFinish={() => editCompanyProfileMutation.mutate()}
          form={companyProfileForm}
        >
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

export default EditCompanyProfile;
