import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App } from 'antd';
import { useState } from 'react';
import { useUser } from '../../store/store';
import { delFaqs } from '../../api';
import { handleError } from '../../helpers';
import DeleteModal from '../DeleteModal';

const DeleteFaqs = ({ data }: { data: FAQS }) => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  const { token, username } = useUser();

  const handleOpen = () => {
    setIsOpen(true);
  };
  const handleCancel = () => {
    setIsOpen(false);
  };

  const delFaqsMutation = useMutation({
    mutationFn: async () => {
      try {
        const response = await delFaqs(data.id, username ?? '', token);
        message.success(response);
      } catch (err) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['faqs'] });
    },
  });

  return (
    <DeleteModal
      open={isOpen}
      onClick={handleOpen}
      onCancel={handleCancel}
      onSubmit={delFaqsMutation.mutate}
      isSubmitting={delFaqsMutation.isPending}
      title="FAQS"
      target={data.title}
    />
  );
};

export default DeleteFaqs;
