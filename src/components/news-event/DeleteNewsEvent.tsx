import { useState } from 'react';
import DeleteModal from '../DeleteModal';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useUser } from '../../store/store';
import { delNewsEvents } from '../../api';
import { App } from 'antd';
import { handleError } from '../../helpers';

interface DeleteNewsEventProps {
  data: NewsEvents;
}
const DeleteNewsEvent = ({ data }: DeleteNewsEventProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const { token, username } = useUser();
  const { message } = App.useApp();

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);

  const deleteNewsEventMutation = useMutation({
    mutationFn: async () => {
      try {
        const payload: DeleteNews = {
          image: data.image,
          deletedBy: username!,
        };
        const response = await delNewsEvents(payload, data.id, token);
        message.success(response);
      } catch (err) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['news-events'] });
    },
  });

  return (
    <DeleteModal
      onClick={handleOpen}
      onCancel={handleClose}
      open={isOpen}
      isSubmitting={deleteNewsEventMutation.isPending}
      onSubmit={deleteNewsEventMutation.mutate}
      title="News & Events"
      target={data.title}
    />
  );
};

export default DeleteNewsEvent;
