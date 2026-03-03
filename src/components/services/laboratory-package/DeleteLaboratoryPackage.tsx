import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import { delLaboratoryPackage } from '../../../api';
import { handleError } from '../../../helpers';
import DeleteModal from '../../DeleteModal';

interface DeleteLaboratoryPackageProps {
  data: LaboratoryPackages;
}

const DeleteLaboratoryPackage = ({ data }: DeleteLaboratoryPackageProps) => {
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

  const delLaboratoryMutation = useMutation({
    mutationFn: async () => {
      try {
        const response = await delLaboratoryPackage(data.id, token);
        message.success(response);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['laboratory'] });
    },
  });

  return (
    <DeleteModal
      open={isOpen}
      onClick={handleOpen}
      onCancel={handleCancel}
      onSubmit={delLaboratoryMutation.mutate}
      isSubmitting={delLaboratoryMutation.isPending}
      title="Laboratory Package"
      target={data.title}
    />
  );
};

export default DeleteLaboratoryPackage;
