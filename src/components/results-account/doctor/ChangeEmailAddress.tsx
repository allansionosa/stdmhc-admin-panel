import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Form } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import { changeDoctorEmail } from '../../../api';
import { handleError } from '../../../helpers';
import { MdMailOutline } from 'react-icons/md';
import ChangeEmailModal from '../ChangeEmailModal';

interface ChangeEmailAddressProps {
  data: DoctorDetails;
}
const ChangeEmailAddress = ({ data }: ChangeEmailAddressProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();
  const { message } = App.useApp();
  const queryClient = useQueryClient();
  const { token } = useUser();

  const handleSavingChanges = () => {
    setIsModalOpen(true);
    form.resetFields();
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const changeEmailAddressMutation = useMutation({
    mutationFn: async (values: ResultAccPasswordEmail) => {
      try {
        const payload = {
          id: data.id,
          email: values.email,
        };
        const response = await changeDoctorEmail(payload, token);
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
        <MdMailOutline /> <p>Change Email Address</p>
      </div>
      <ChangeEmailModal
        title="Change Email Address"
        isModalOpen={isModalOpen}
        onCancel={handleCancel}
        form={form}
        onCreate={changeEmailAddressMutation.mutate}
        confirmLoading={changeEmailAddressMutation.isPending}
      />
    </div>
  );
};

export default ChangeEmailAddress;
