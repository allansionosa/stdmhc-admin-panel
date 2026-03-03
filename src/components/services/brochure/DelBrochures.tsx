import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import { delBrochures } from '../../../api';
import { handleError } from '../../../helpers';
import DeleteModal from '../../DeleteModal';

interface DelBrochuresProps {
  data: Brochures;
}
const DelBrochures = ({ data }: DelBrochuresProps) => {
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

  const delBrochureMutation = useMutation({
    mutationFn: async () => {
      try {
        const payload: DelBrochures = {
          brochure: data.brochure,
        };
        const response = await delBrochures(payload, data.id, token);
        message.success(response);
        setIsOpen(false);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['brochures'] });
    },
  });
  return (
    <DeleteModal
      isSubmitting={delBrochureMutation.isPending}
      onCancel={handleClose}
      onClick={handleOpen}
      onSubmit={delBrochureMutation.mutate}
      open={isOpen}
      title="Brochure"
      target={data.title}
    />
  );
};

export default DelBrochures;
