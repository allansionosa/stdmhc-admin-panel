import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Form, UploadFile, UploadProps } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import {
  EditBtn,
  handleError,
  imagePlaceHolderFileList,
} from '../../../helpers';
import { editHospitalServices, uploadImage } from '../../../api';
import HospitalServicesFormModal, {
  HospitalServicesFormValues,
} from './HospitalServicesFormModal';

const EditHospitalServices = ({ data }: { data: HospitalServices }) => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  const [isImgChange, setIsImgChange] = useState(false);
  const [fileList, setFileList] = useState<UploadFile[] | undefined>();
  const [hospitalServicesForm] = Form.useForm();
  const { token, username } = useUser();

  const handleOpen = () => {
    const file = imagePlaceHolderFileList(data.image);
    setFileList(file);
    hospitalServicesForm.setFieldsValue({
      title: data.title,
      description: data.description,
      image: file,
    });
    setIsOpen(true);
    setIsImgChange(false);
  };

  const handleCancel = () => setIsOpen(false);

  const handleChange: UploadProps['onChange'] = ({
    fileList: hospitalServiceFileList,
  }) => {
    setFileList(hospitalServiceFileList);
    setIsImgChange(true);
  };

  const editHospitalServiceEventsMutation = useMutation({
    mutationFn: async (values: EditHospitalServices) => {
      try {
        let _uploadRes: string = '';
        if (isImgChange) {
          const _fileList = new FormData();
          const originFile = fileList?.[0]?.originFileObj;
          if (!originFile) {
            throw new Error('No image file selected');
          }
          _fileList.append('file', originFile);
          _uploadRes = await uploadImage(_fileList, 'services', token);
        }
        const payload = {
          title: values.title,
          description: values.description,
          image: isImgChange
            ? fileList?.length !== 0
              ? _uploadRes
              : null
            : data.image,
          prevImage: isImgChange ? data.image : null,
          updatedBy: username!,
        };
        const response = await editHospitalServices(payload, data.id, token);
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
      <EditBtn onClick={handleOpen} />
      <HospitalServicesFormModal
        open={isOpen}
        title={`edit ${data.title}`}
        onCancel={handleCancel}
        okText="Save"
        confirmLoading={editHospitalServiceEventsMutation.isPending}
        form={hospitalServicesForm}
        onSubmit={
          editHospitalServiceEventsMutation.mutate as (
            values: HospitalServicesFormValues
          ) => void
        }
        fileList={fileList}
        onChange={handleChange}
      />
    </div>
  );
};

export default EditHospitalServices;
