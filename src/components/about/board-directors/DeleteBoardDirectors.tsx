import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App } from 'antd';
import { useUser } from '../../../store/store';
import { delBoardDirectors } from '../../../api';
import { handleError } from '../../../helpers';
import DeleteModal from '../../DeleteModal';

interface DeleteBoardDirectorsProps {
  data: BoardDirectors;
}

const DeleteBoardDirectors = ({ data }: DeleteBoardDirectorsProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const { token, username } = useUser();
  const { message } = App.useApp();

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);

  const deleteBoardDirectorsMutation = useMutation({
    mutationFn: async () => {
      try {
        const payload: DeleteBoardDirectors = {
          image: data.image,
          deletedBy: username!,
        };
        const response = await delBoardDirectors(payload, data.id, token);
        message.success(response);
      } catch (err) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['board-directors'] });
      handleClose();
    },
  });

  return (
    <DeleteModal
      onClick={handleOpen}
      onCancel={handleClose}
      open={isOpen}
      isSubmitting={deleteBoardDirectorsMutation.isPending}
      onSubmit={deleteBoardDirectorsMutation.mutate}
      title="Board Director"
      target={data.name}
    />
  );
};

export default DeleteBoardDirectors;
