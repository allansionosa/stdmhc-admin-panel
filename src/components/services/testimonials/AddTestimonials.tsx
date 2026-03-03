import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Button, Form } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import { addTestimonials } from '../../../api';
import { handleError } from '../../../helpers';
import TestimonialsFormModal from './TestimonialsFormModal';

const AddTestimonials = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [testimonyForm] = Form.useForm();
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  const { token } = useUser();

  const handleOpen = () => {
    testimonyForm.resetFields();
    setIsOpen(true);
  };

  const handleCancel = () => setIsOpen(false);

  const addTestimonialMutation = useMutation({
    mutationFn: async (values: UpsertTestimonials) => {
      try {
        const payload = {
          name: values.name,
          testimony: values.testimony,
        };
        const response = await addTestimonials(payload, token);
        message.success(response);
        setIsOpen(false);
      } catch (err) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['testimony'] });
    },
  });
  return (
    <div>
      <Button type="primary" onClick={handleOpen}>
        Add Testimony
      </Button>
      <TestimonialsFormModal
        title="Add Testimony"
        open={isOpen}
        onCancel={handleCancel}
        okText="Save"
        form={testimonyForm}
        onSubmit={addTestimonialMutation.mutate}
        confirmLoading={addTestimonialMutation.isPending}
      />
    </div>
  );
};

export default AddTestimonials;
