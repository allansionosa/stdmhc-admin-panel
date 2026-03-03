import { App, Button, Form } from 'antd';
import { useState } from 'react';
import { useUser } from '../../store/store';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addCareers } from '../../api';
import { handleError } from '../../helpers';
import CareersModalForm from './CareersModalForm';

const AddCareers = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [qualifications, setQualifications] = useState('');
  const [careerForm] = Form.useForm();
  const { message } = App.useApp();
  const queryClient = useQueryClient();
  const { token } = useUser();

  const handleOpen = () => {
    setIsOpen(true);
    careerForm.resetFields();
    setQualifications('');
  };

  const handleCancel = () => setIsOpen(false);

  const handleQualifications = (_: any, editor: ClassicEditor) => {
    const value = editor.getData();
    setQualifications(value);
  };

  const addCareersMutation = useMutation({
    mutationFn: async (values: UpsertCareers) => {
      try {
        const payload = {
          title: values.title,
          department: values.department,
          location: values.location,
          job_description: values.job_description,
          job_qualifications: qualifications,
          is_enabled: values.is_enabled,
        };
        const response = await addCareers(payload, token);
        message.success(response);
        setIsOpen(false);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['careers'] });
    },
  });
  return (
    <div>
      <Button type="primary" onClick={handleOpen}>
        Add Careers
      </Button>
      <CareersModalForm
        title="Add Careers"
        open={isOpen}
        onCancel={handleCancel}
        okText="Save"
        form={careerForm}
        onSubmit={addCareersMutation.mutate}
        qualifications={qualifications}
        confirmLoading={addCareersMutation.isPending}
        handleQualificationChange={handleQualifications}
      />
    </div>
  );
};

export default AddCareers;
