import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App } from 'antd';
import { useState } from 'react';
import { delDiagnosticImaging } from '../../../api';
import { handleError } from '../../../helpers';
import DeleteModal from '../../DeleteModal';
import { useUser } from '../../../store/store';

const DelDiagnostic = ({ data }: { data: DiagnosticImaging }) => {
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

  const deleteDiagnosticMutation = useMutation({
    mutationFn: async () => {
      try {
        const payload: Delete = {
          image: data.image,
        };
        const response = await delDiagnosticImaging(payload, data.id, token);
        message.success(response);
        setIsOpen(false);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['diagnostic'] });
    },
  });
  return (
    <DeleteModal
      isSubmitting={deleteDiagnosticMutation.isPending}
      onCancel={handleClose}
      onClick={handleOpen}
      onSubmit={deleteDiagnosticMutation.mutate}
      open={isOpen}
      title="Diagnostic"
      target={data.name}
    />
  );
};

export default DelDiagnostic;
