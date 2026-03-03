import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import { delDoctorsSchedule } from '../../../api';
import { handleError } from '../../../helpers';
import DeleteModal from '../../DeleteModal';

const DeleteDoctorsSchedule = ({ data }: { data: DoctorsSchedule }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { message } = App.useApp();
  const queryClient = useQueryClient();
  const { token } = useUser();

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const deleteDoctorsScheduleMutation = useMutation({
    mutationFn: async () => {
      try {
        const payload: Delete = {
          image: data.image,
        };
        const response = await delDoctorsSchedule(payload, data.id, token);
        message.success(response);
        setIsOpen(false);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['doctors-schedule'] });
    },
  });
  return (
    <DeleteModal
      isSubmitting={deleteDoctorsScheduleMutation.isPending}
      onCancel={handleClose}
      onClick={handleOpen}
      onSubmit={deleteDoctorsScheduleMutation.mutate}
      open={isOpen}
      title="Doctor's Schedule"
      target={data.name}
    />
  );
};

export default DeleteDoctorsSchedule;
