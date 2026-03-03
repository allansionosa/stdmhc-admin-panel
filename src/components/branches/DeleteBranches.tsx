import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App } from 'antd';
import { useState } from 'react';
import { useUser } from '../../store/store';
import { deleteBranches } from '../../api';
import { handleError } from '../../helpers';
import DeleteModal from '../DeleteModal';

interface DeleteBranchesProps {
  data: Branches;
}

const DeleteBranches = ({ data }: DeleteBranchesProps) => {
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

  const delBranchesMutation = useMutation({
    mutationFn: async () => {
      try {
        const response = await deleteBranches(data.id, token);
        message.success(response);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['branch'] });
    },
  });
  return (
    <DeleteModal
      open={isOpen}
      onClick={handleOpen}
      onCancel={handleCancel}
      onSubmit={delBranchesMutation.mutate}
      isSubmitting={delBranchesMutation.isPending}
      title="Branch"
      target={data.branch}
    />
  );
};

export default DeleteBranches;
