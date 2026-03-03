import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Form } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import { editTestimonials } from '../../../api';
import { EditBtn, handleError } from '../../../helpers';
import TestimonialsFormModal from './TestimonialsFormModal';

interface EditTestimonialsProps {
  data: Testimonials;
}
const EditTestimonials = ({ data }: EditTestimonialsProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [testimonyForm] = Form.useForm();
  const { message } = App.useApp();
  const queryClient = useQueryClient();
  const { token } = useUser();

  const handleOpen = () => {
    setIsOpen(true);
    testimonyForm.setFieldsValue({
      name: data.name,
      testimony: data.testimony,
    });
  };

  const handleCancel = () => setIsOpen(false);

  const editTestimonialsMutation = useMutation({
    mutationFn: async (values: any) => {
      try {
        const payload: UpsertTestimonials = {
          name: values.name,
          testimony: values.testimony,
        };

        const response = await editTestimonials(payload, data.id, token);
        message.success(response);
        setIsOpen(false);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['testimony'] });
    },
  });

  return (
    <div>
      <EditBtn onClick={handleOpen} />
      <TestimonialsFormModal
        title={`Edit ${data.name}`}
        open={isOpen}
        onCancel={handleCancel}
        okText="Save"
        form={testimonyForm}
        onSubmit={editTestimonialsMutation.mutate}
        confirmLoading={editTestimonialsMutation.isPending}
      />
    </div>
  );
};

export default EditTestimonials;
