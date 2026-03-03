import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Form } from 'antd';
import { useState } from 'react';
import { useUser } from '../../store/store';
import { editBranches } from '../../api';
import { EditBtn, handleError } from '../../helpers';
import BranchesFormModal from './BranchesFormModal';

interface EditBranchesProps {
  data: Branches;
}
const EditBranches = ({ data }: EditBranchesProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [branchform] = Form.useForm();
  const { message } = App.useApp();
  const queryClient = useQueryClient();
  const { token } = useUser();

  const handleOpen = () => {
    setIsOpen(true);
    branchform.setFieldsValue({
      branch: data.branch,
      address: data.address,
    });
  };

  const handleCancel = () => {
    setIsOpen(false);
  };

  const editBranchesMutation = useMutation({
    mutationFn: async (values: UpsertBranches) => {
      try {
        const payload = {
          branch: values.branch,
          address: values.address,
        };
        const response = await editBranches(payload, data.id, token);
        message.success(response);
        setIsOpen(false);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['branch'] });
    },
  });
  return (
    <div>
      <EditBtn onClick={handleOpen} />
      <BranchesFormModal
        title={`Edit ${data.branch}`}
        open={isOpen}
        onCancel={handleCancel}
        okText="Save"
        form={branchform}
        onSubmit={editBranchesMutation.mutate}
        confirmLoading={editBranchesMutation.isPending}
      />
    </div>
  );
};

export default EditBranches;
