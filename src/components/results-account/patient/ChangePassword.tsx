import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Form } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import { overridePatientPassword } from '../../../api';
import { handleError } from '../../../helpers';
import { MdLockOutline } from 'react-icons/md';
import ChangePassModal from '../ChangePassModal';

interface ChangePasswordProps {
  data: PatientsDetails;
}
const ChangePassword = ({ data }: ChangePasswordProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { message } = App.useApp();
  const [form] = Form.useForm();
  const queryClient = useQueryClient();
  const { token } = useUser();

  const handleSavingChanges = () => {
    setIsModalOpen(true);
    form.resetFields();
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const editPatientPasswordMutation = useMutation({
    mutationFn: async (values: ResultAccPassword) => {
      try {
        const payload = {
          id: data.id,
          newPassword: values.newPassword,
        };
        const response = await overridePatientPassword(payload, token);
        message.success(response);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['patients'] });
      setIsModalOpen(false);
    },
  });
  return (
    <div>
      <div className="flex items-center gap-x-1" onClick={handleSavingChanges}>
        <MdLockOutline /> <p>Change Password</p>
      </div>
      <ChangePassModal
        title="Change Password"
        isModalOpen={isModalOpen}
        onCancel={handleCancel}
        onCreate={editPatientPasswordMutation.mutate}
        form={form}
        confirmLoading={editPatientPasswordMutation.isPending}
      />
    </div>
  );
};

export default ChangePassword;
