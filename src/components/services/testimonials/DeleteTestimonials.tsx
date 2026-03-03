import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import { delTestimonials } from '../../../api';
import { handleError } from '../../../helpers';
import DeleteModal from '../../DeleteModal';

interface DeleteTestimonialsProps {
  data: Testimonials;
}
const DeleteTestimonials = ({ data }: DeleteTestimonialsProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  const { token } = useUser();

  const handleOpen = () => {
    setIsOpen(true);
  };
  const handleCancel = () => {
    setIsOpen(false);
  };

  const delTestimonyMutation = useMutation({
    mutationFn: async () => {
      try {
        const response = await delTestimonials(data.id, token);
        message.success(response);
      } catch (err) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['testimony'] });
    },
  });
  return (
    <DeleteModal
      open={isOpen}
      onClick={handleOpen}
      onCancel={handleCancel}
      onSubmit={delTestimonyMutation.mutate}
      isSubmitting={delTestimonyMutation.isPending}
      title="Testimony"
      target={data.name}
    />
  );
};

export default DeleteTestimonials;
