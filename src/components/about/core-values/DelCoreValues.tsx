import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import { delAboutCoreValues } from '../../../api';
import { handleError } from '../../../helpers';
import DeleteModal from '../../DeleteModal';

const DelCoreValues = ({ data }: { data: AboutCoreValues }) => {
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

  const delCoreValuesMutation = useMutation({
    mutationFn: async () => {
      try {
        const payload: Delete = {
          image: data.image,
        };
        const response = await delAboutCoreValues(payload, data.id, token);
        message.success(response);
        setIsOpen(false);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['core-values'] });
    },
  });
  return (
    <DeleteModal
      isSubmitting={delCoreValuesMutation.isPending}
      onCancel={handleClose}
      onClick={handleOpen}
      onSubmit={delCoreValuesMutation.mutate}
      open={isOpen}
      title="Core Values"
      target={data.title}
    />
  );
};

export default DelCoreValues;
