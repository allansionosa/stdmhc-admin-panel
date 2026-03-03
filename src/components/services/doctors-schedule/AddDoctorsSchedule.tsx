import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Button, Form, UploadFile, UploadProps } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import { addDoctorsSchedule, uploadImage } from '../../../api';
import { handleError } from '../../../helpers';
import DoctorsScheduleFormModal from './DoctorsScheduleFormModal';

const AddDoctorsSchedule = () => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const [scheduleForm] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[] | any>();
  const { message } = App.useApp();
  const { token } = useUser();

  const handleOpen = () => {
    scheduleForm.resetFields();
    setIsOpen(true);
    setFileList([]);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const addDoctorsScheduleMutation = useMutation({
    mutationFn: async (values: AddDoctorsSchedule) => {
      try {
        const _fileList = new FormData();
        _fileList.append('file', fileList[0].originFileObj);
        const _uploadRes = await uploadImage(
          _fileList,
          'services/doctors',
          token
        );

        const payload = {
          name: values.name,
          schedule: values.schedule,
          image: _uploadRes,
        };
        const response = await addDoctorsSchedule(payload, token);
        message.success(response);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['doctors-schedule'] });
      setIsOpen(false);
    },
  });
  return (
    <div>
      <Button type="primary" onClick={handleOpen}>
        Add Doctor&apos;s Schedule
      </Button>
      <DoctorsScheduleFormModal
        confirmLoading={addDoctorsScheduleMutation.isPending}
        fileList={fileList}
        form={scheduleForm}
        okText="Add"
        onCancel={handleClose}
        onSubmit={addDoctorsScheduleMutation.mutate}
        open={isOpen}
        title="Add Doctor's Schedule"
        onChange={handleChange}
      />
    </div>
  );
};

export default AddDoctorsSchedule;
