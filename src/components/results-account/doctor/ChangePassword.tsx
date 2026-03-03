import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Form } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import { overrideDoctorPassword } from '../../../api';
import { handleError } from '../../../helpers';
import { MdLockOutline } from 'react-icons/md';
import ChangePassModal from '../ChangePassModal';

interface ChangePasswordProps {
  data: DoctorDetails;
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

  const changePasswordMutation = useMutation({
    mutationFn: async (values: ResultAccPassword) => {
      try {
        const payload = {
          id: data.id,
          newPassword: values.newPassword,
        };
        const response = await overrideDoctorPassword(payload, token);
        message.success(response);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['doctors'] });
      setIsModalOpen(false);
    },
  });
  return (
    <div>
      <div className="flex items-center gap-x-1" onClick={handleSavingChanges}>
        <MdLockOutline />
        <p>Change Password</p>
      </div>
      <ChangePassModal
        title="Change Password"
        isModalOpen={isModalOpen}
        onCancel={handleCancel}
        onCreate={changePasswordMutation.mutate}
        form={form}
        confirmLoading={changePasswordMutation.isPending}
      />
    </div>
  );
};

export default ChangePassword;
