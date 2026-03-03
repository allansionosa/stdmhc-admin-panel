import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Form } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { editLaboratoryPackage } from '../../../api';
import { EditBtn, handleError } from '../../../helpers';
import LaboratoryFormModal from './LaboratoryFormModal';

interface EditLaboratoryPackageProps {
  data: LaboratoryPackages;
}
const EditLaboratoryPackage = ({ data }: EditLaboratoryPackageProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [editorData, setEditorData] = useState('');
  const [laboratoryForm] = Form.useForm();
  const { message } = App.useApp();
  const queryClient = useQueryClient();
  const { token } = useUser();

  const handleOpen = () => {
    setIsOpen(true);
    laboratoryForm.setFieldsValue({
      title: data.title,
    });
    setEditorData(data.description);
  };
  const handleCancel = () => setIsOpen(false);

  const handleEditorChange = (_: any, editor: ClassicEditor) => {
    const value = editor.getData();
    setEditorData(value);
  };

  const editLaboratoryMutation = useMutation({
    mutationFn: async (values: any) => {
      try {
        const payload: UpsertLaboratory = {
          title: values.title,
          description: editorData,
        };

        const response = await editLaboratoryPackage(payload, data.id, token);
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
      <EditBtn onClick={handleOpen} />
      <LaboratoryFormModal
        title={`Edit ${data.title}`}
        open={isOpen}
        onCancel={handleCancel}
        okText="Save"
        form={laboratoryForm}
        onSubmit={editLaboratoryMutation.mutate}
        data={editorData}
        editorChange={handleEditorChange}
        confirmLoading={editLaboratoryMutation.isPending}
      />
    </div>
  );
};

export default EditLaboratoryPackage;
