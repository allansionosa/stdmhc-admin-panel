import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Form } from 'antd';
import { useState } from 'react';
import { useUser } from '../../store/store';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { editCareers } from '../../api';
import { EditBtn, handleError } from '../../helpers';
import CareersModalForm from './CareersModalForm';

interface EditCareersProps {
  data: Careers;
}
const EditCareers = ({ data }: EditCareersProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [qualifications, setQualifications] = useState('');
  const [careerForm] = Form.useForm();
  const { message } = App.useApp();
  const queryClient = useQueryClient();
  const { token } = useUser();

  const handleOpen = () => {
    setIsOpen(true);
    careerForm.setFieldsValue({
      title: data.title,
      department: data.department,
      location: data.location,
      job_description: data.job_description,
      date_posted: data.date_posted,
      date_modified: data.date_modified,
      is_enabled: data.is_enabled,
    });
    setQualifications(data.job_qualifications);
  };

  const handleCancel = () => {
    setIsOpen(false);
  };

  const handleEditorChange = (_: any, editor: ClassicEditor) => {
    const value = editor.getData();
    setQualifications(value);
  };

  const editCareersMutation = useMutation({
    mutationFn: async (values: UpsertCareers) => {
      try {
        const payload = {
          title: values.title,
          department: values.department,
          location: data.location,
          job_description: data.job_description,
          job_qualifications: qualifications,
          is_enabled: values.is_enabled,
        };
        const response = await editCareers(payload, data.id, token);
        message.success(response);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['careers'] });
      setIsOpen(false);
    },
  });

  return (
    <div>
      <EditBtn onClick={handleOpen} />
      <CareersModalForm
        title="Edit Career"
        okText="Edit"
        form={careerForm}
        open={isOpen}
        onSubmit={editCareersMutation.mutate}
        onCancel={handleCancel}
        handleQualificationChange={handleEditorChange}
        qualifications={qualifications}
        confirmLoading={editCareersMutation.isPending}
      />
    </div>
  );
};

export default EditCareers;
