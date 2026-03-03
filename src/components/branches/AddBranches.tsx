import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Button, Form } from 'antd';
import { useState } from 'react';
import { useUser } from '../../store/store';
import { addBranches } from '../../api';
import { handleError } from '../../helpers';
import BranchesFormModal from './BranchesFormModal';

const AddBranches = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [branchForm] = Form.useForm();
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  const { token } = useUser();

  const handleOpen = () => {
    branchForm.resetFields();
    setIsOpen(true);
  };

  const handleCancel = () => setIsOpen(false);

  const addBranchesMutation = useMutation({
    mutationFn: async (values: UpsertBranches) => {
      try {
        const payload = {
          branch: values.branch,
          address: values.address,
        };
        const response = await addBranches(payload, token);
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
      <Button type="primary" onClick={handleOpen}>
        Add Branch
      </Button>
      <BranchesFormModal
        title="Add Branch"
        open={isOpen}
        onCancel={handleCancel}
        okText="Save"
        form={branchForm}
        onSubmit={addBranchesMutation.mutate}
        confirmLoading={addBranchesMutation.isPending}
      />
    </div>
  );
};

export default AddBranches;
