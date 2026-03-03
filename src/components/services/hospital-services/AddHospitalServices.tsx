import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Button, Form, UploadFile, UploadProps } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import { addHospitalServices, uploadImage } from '../../../api';
import { handleError } from '../../../helpers';
import HospitalServicesFormModal, {
  HospitalServicesFormValues,
} from './HospitalServicesFormModal';

const AddHospitalServices = () => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const [hospitalServicesForm] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[] | undefined>();
  const { message } = App.useApp();
  const { token, username } = useUser();

  const handleOpen = () => {
    hospitalServicesForm.resetFields();
    setIsOpen(true);
    setFileList([]);
  };
  const handleClose = () => setIsOpen(false);

  const handleChange: UploadProps['onChange'] = ({
    fileList: hospitalFileList,
  }) => {
    setFileList(hospitalFileList);
  };

  const addHospitalServicesMutation = useMutation({
    mutationFn: async (values: AddHospitalServices) => {
      try {
        const _fileList = new FormData();
        const originFile = fileList?.[0]?.originFileObj;
        if (!originFile) {
          throw new Error('No image file selected');
        }
        _fileList.append('file', originFile);
        const _uploadRes = await uploadImage(_fileList, 'services', token);

        const payload = {
          title: values.title,
          description: values.description,
          image: _uploadRes,
          addedBy: username!,
        };
        const response = await addHospitalServices(payload, token);
        message.success(response);
        setIsOpen(false);
      } catch (err) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['hospital-services'] });
    },
  });

  return (
    <div>
      <Button type="primary" onClick={handleOpen}>
        Add Hospital Services
      </Button>
      <HospitalServicesFormModal
        open={isOpen}
        onCancel={handleClose}
        confirmLoading={addHospitalServicesMutation.isPending}
        fileList={fileList}
        form={hospitalServicesForm}
        okText="Add"
        onChange={handleChange}
        onSubmit={
          addHospitalServicesMutation.mutate as (
            values: HospitalServicesFormValues
          ) => void
        }
        title="Add Hospital Services"
      />
    </div>
  );
};

export default AddHospitalServices;
