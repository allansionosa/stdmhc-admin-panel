import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App } from 'antd';
import { useState } from 'react';
import { delAboutFacilities } from '../../../api';
import { handleError } from '../../../helpers';
import DeleteModal from '../../DeleteModal';
import { useUser } from '../../../store/store';

interface DeleteFacilitiesProps {
  data: AboutFacilities;
}
const DeleteFacilities = ({ data }: DeleteFacilitiesProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { message } = App.useApp();
  const queryClient = useQueryClient();
  const handleOpen = () => setIsOpen(true);
  const handleCancel = () => setIsOpen(false);
  const { token } = useUser();

  const deleteFacilitiesMutation = useMutation({
    mutationFn: async () => {
      try {
        const payload: Delete = {
          image: data.image,
        };
        const response = await delAboutFacilities(payload, data.id, token);
        message.success(response);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['facilities'] });
    },
  });
  return (
    <div>
      <DeleteModal
        open={isOpen}
        onClick={handleOpen}
        onCancel={handleCancel}
        onSubmit={deleteFacilitiesMutation.mutate}
        isSubmitting={deleteFacilitiesMutation.isPending}
        title="Facilities"
        target={data.name}
      />
    </div>
  );
};

export default DeleteFacilities;
