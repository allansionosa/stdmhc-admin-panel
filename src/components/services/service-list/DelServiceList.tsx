import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import { delServiceList } from '../../../api';
import { handleError } from '../../../helpers';
import DeleteModal from '../../DeleteModal';

interface DelServiceListProps {
  data: ServiceList;
}
const DelServiceList = ({ data }: DelServiceListProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { message } = App.useApp();
  const queryClient = useQueryClient();
  const { token } = useUser();

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleCancel = () => {
    setIsOpen(false);
  };

  const delServiceListMutation = useMutation({
    mutationFn: async () => {
      try {
        const payload: DelService = {
          img: data.img,
        };
        const response = await delServiceList(payload, data.id, token);
        console.log(response);

        message.success(response);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['service-list'] });
      setIsOpen(false);
    },
  });
  return (
    <DeleteModal
      onClick={handleOpen}
      title="Service List"
      open={isOpen}
      onCancel={handleCancel}
      isSubmitting={delServiceListMutation.isPending}
      onSubmit={delServiceListMutation.mutate}
      target={`${data.name}`}
    />
  );
};

export default DelServiceList;
