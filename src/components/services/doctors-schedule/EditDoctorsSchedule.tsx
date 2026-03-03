import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Form, UploadFile, UploadProps } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import {
  EditBtn,
  handleError,
  imagePlaceHolderFileList,
} from '../../../helpers';
import { editDoctorsSchedule, uploadImage } from '../../../api';
import DoctorsScheduleFormModal from './DoctorsScheduleFormModal';

const EditDoctorsSchedule = ({ data }: { data: DoctorsSchedule }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isImgChange, setIsImgChange] = useState(false);
  const [fileList, setFileList] = useState<UploadFile[] | any>();
  const [scheduleForm] = Form.useForm();
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  const { token } = useUser();

  const handleOpen = () => {
    const imgFile = imagePlaceHolderFileList(data.image);
    setIsOpen(true);
    setIsImgChange(false);
    setFileList(imgFile);
    scheduleForm.setFieldsValue({
      name: data.name,
      schedule: data.schedule,
      image: imgFile,
    });
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
    setIsImgChange(true);
  };

  const editDoctorsScheduleMutation = useMutation({
    mutationFn: async (values: EditDoctorsSchedule) => {
      try {
        let _uploadRes: string = '';

        if (isImgChange) {
          const _fileList = new FormData();
          _fileList.append('file', fileList[0].originFileObj);
          _uploadRes = await uploadImage(_fileList, 'services/doctors', token);
        }

        const payload = {
          name: values.name,
          schedule: values.schedule,
          image: isImgChange ? _uploadRes : data.image,
          prevImage: isImgChange ? data.image : null,
        };
        const response = await editDoctorsSchedule(payload, data.id, token);
        message.success(response);
        setIsOpen(false);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['doctors-schedule'] });
    },
  });
  return (
    <div>
      <EditBtn onClick={handleOpen} />
      <DoctorsScheduleFormModal
        confirmLoading={editDoctorsScheduleMutation.isPending}
        onCancel={handleClose}
        fileList={fileList}
        form={scheduleForm}
        okText="Save"
        onChange={handleChange}
        onSubmit={editDoctorsScheduleMutation.mutate}
        open={isOpen}
        title="Edit Doctor's Schedule"
      />
    </div>
  );
};

export default EditDoctorsSchedule;
