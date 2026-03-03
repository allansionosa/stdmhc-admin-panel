import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import { delWellnessPackage } from '../../../api';
import { handleError } from '../../../helpers';
import DeleteModal from '../../DeleteModal';

interface DeleteWellnessPackageProps {
  data: WellnessPackages;
}
const DeleteWellnessPackage = ({ data }: DeleteWellnessPackageProps) => {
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

  const delWellnessMutation = useMutation({
    mutationFn: async () => {
      try {
        const payload: Delete = {
          image: data.image,
        };
        const response = await delWellnessPackage(payload, data.id, token);
        message.success(response);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wellness'] });
    },
  });

  return (
    <DeleteModal
      open={isOpen}
      onClick={handleOpen}
      onCancel={handleCancel}
      onSubmit={delWellnessMutation.mutate}
      isSubmitting={delWellnessMutation.isPending}
      title="Wellness Package"
      target={data.title}
    />
  );
};

export default DeleteWellnessPackage;
