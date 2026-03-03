import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Button, Form, UploadFile, UploadProps } from 'antd';
import { useState } from 'react';
import { addDoctors, uploadImage } from '../../api';
import { handleError } from '../../helpers';
import DoctorsFormModal, { DoctorsFormValues } from './DoctorsFormModal';
import { useUser } from '../../store/store';

const AddDoctors = () => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const [doctorsForm] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[] | undefined>();
  const { message } = App.useApp();
  const { token, username } = useUser();

  const handleOpen = () => {
    doctorsForm.resetFields();
    setIsOpen(true);
    setFileList([]);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const addDoctorsMutation = useMutation({
    mutationFn: async (values: AddDoctors) => {
      try {
        const _fileList = new FormData();
        const originFile = fileList?.[0]?.originFileObj;
        if (!originFile) {
          throw new Error('No image file selected');
        }
        _fileList.append('file', originFile);
        const _uploadRes = await uploadImage(_fileList, 'doctors', token);

        const payload: AddDoctors = {
          image: _uploadRes,
          name: values.name,
          title: values.title,
          specialties: values.specialties,
          workDays: values.workDays,
          workHours: values.workHours,
          addedBy: username!,
        };

        const response = await addDoctors(payload, token);
        message.success(response);
        setIsOpen(false);
      } catch (err) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['doctors'] });
    },
  });

  return (
    <div>
      <Button type="primary" onClick={handleOpen}>
        Add Doctor
      </Button>
      <DoctorsFormModal
        open={isOpen}
        onCancel={handleClose}
        confirmLoading={addDoctorsMutation.isPending}
        fileList={fileList}
        form={doctorsForm}
        okText="Add"
        onChange={handleChange}
        onSubmit={addDoctorsMutation.mutate as (values: DoctorsFormValues) => void}
        title="Add Doctor"
      />
    </div>
  );
};

export default AddDoctors;
