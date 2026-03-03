import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App } from 'antd';
import { useState } from 'react';
import { deleteHomeBanner } from '../../api';
import { handleError } from '../../helpers';
import DeleteModal from '../DeleteModal';
import { useUser } from '../../store/store';

interface DeleteHomeBannerProps {
  data: HomeBanner;
}
const DeleteHomeBanner = ({ data }: DeleteHomeBannerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { message } = App.useApp();
  const queryClient = useQueryClient();
  const handleOpen = () => setIsOpen(true);
  const handleCancel = () => setIsOpen(false);
  const { token, username } = useUser();

  const deleteHomeBannerMutation = useMutation({
    mutationFn: async () => {
      try {
        const payload: DeleteHomeBanner = {
          image: data.image,
          deletedBy: username!,
          // image_mobile: data.image_mobile,
        };
        const response = await deleteHomeBanner(payload, data.id, token);
        message.success(response);
      } catch (err) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['home-banner'] });
    },
  });

  return (
    <div>
      <DeleteModal
        open={isOpen}
        onClick={handleOpen}
        onCancel={handleCancel}
        onSubmit={deleteHomeBannerMutation.mutate}
        isSubmitting={deleteHomeBannerMutation.isPending}
        title="banner"
      />
    </div>
  );
};

export default DeleteHomeBanner;
