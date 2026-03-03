import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Button, Form } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { addLaboratoryPackages } from '../../../api';
import { handleError } from '../../../helpers';
import LaboratoryFormModal from './LaboratoryFormModal';

const AddLaboratoryPackage = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [editorData, setEditorData] = useState('');
  const [laboratoryForm] = Form.useForm();
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  const { token } = useUser();

  const handleOpen = () => {
    laboratoryForm.resetFields();
    setEditorData('');
    setIsOpen(true);
  };

  const handleCancel = () => setIsOpen(false);
  const handleEditorChange = (_: any, editor: ClassicEditor) => {
    const value = editor.getData();
    setEditorData(value);
  };

  const addLaboratoryForm = useMutation({
    mutationFn: async (values: UpsertLaboratory) => {
      try {
        const payload = {
          title: values.title,
          description: editorData,
        };
        const response = await addLaboratoryPackages(payload, token);
        message.success(response);
        setIsOpen(false);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['laboratory'] });
    },
  });

  return (
    <div>
      <Button type="primary" onClick={handleOpen}>
        Add Laboratory Package
      </Button>
      <LaboratoryFormModal
        title=" Add Laboratory Package"
        open={isOpen}
        onCancel={handleCancel}
        okText="Save"
        form={laboratoryForm}
        onSubmit={addLaboratoryForm.mutate}
        data={editorData}
        editorChange={handleEditorChange}
        confirmLoading={addLaboratoryForm.isPending}
      />
    </div>
  );
};

export default AddLaboratoryPackage;
