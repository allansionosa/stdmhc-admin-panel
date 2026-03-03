import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App } from 'antd';
import { useState } from 'react';
import { delHmo } from '../../api';
import { handleError } from '../../helpers';
import DeleteModal from '../DeleteModal';
import { useUser } from '../../store/store';

const DeleteHmo = ({ data }: { data: HMO }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { message } = App.useApp();
  const queryClient = useQueryClient();
  const { token, username } = useUser();

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const deleteHmoMutation = useMutation({
    mutationFn: async () => {
      try {
        const payload: DeleteHmo = {
          image: data.image,
          deletedBy: username!,
        };
        const response = await delHmo(payload, data.id, token);
        message.success(response);
        setIsOpen(false);
      } catch (err) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['hmo'] });
    },
  });
  return (
    <DeleteModal
      isSubmitting={deleteHmoMutation.isPending}
      onCancel={handleClose}
      onClick={handleOpen}
      onSubmit={deleteHmoMutation.mutate}
      open={isOpen}
      title="Hmo"
      target={data.name}
    />
  );
};

export default DeleteHmo;
