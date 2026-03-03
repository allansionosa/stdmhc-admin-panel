import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import { delHospitalServices } from '../../../api';
import { App } from 'antd';
import { handleError } from '../../../helpers';
import DeleteModal from '../../DeleteModal';

const DeleteHospitalServices = ({ data }: { data: HospitalServices }) => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const { token, username } = useUser();
  const { message } = App.useApp();

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);

  const deleteHospitalServicesMutation = useMutation({
    mutationFn: async () => {
      try {
        const payload: DeleteHospitalServices = {
          image: data.image,
          deletedBy: username!,
        };
        const response = await delHospitalServices(payload, data.id, token);
        message.success(response);
      } catch (err) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['hospital-services'] });
    },
  });

  return (
    <DeleteModal
      onClick={handleOpen}
      onCancel={handleClose}
      open={isOpen}
      isSubmitting={deleteHospitalServicesMutation.isPending}
      onSubmit={deleteHospitalServicesMutation.mutate}
      title="Hospital Service"
      target={data.title}
    />
  );
};

export default DeleteHospitalServices;
