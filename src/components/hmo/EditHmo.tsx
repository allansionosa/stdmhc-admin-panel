import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Form, UploadFile, UploadProps } from 'antd';
import { useState } from 'react';
import { EditBtn, handleError, imagePlaceHolderFileList } from '../../helpers';
import { editHmo, uploadImage } from '../../api';
import HmoFormModal, { HmoFormValues } from './HmoFormModal';
import { useUser } from '../../store/store';

const EditHmo = ({ data }: { data: HMO }) => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const [fileList, setFileList] = useState<UploadFile[] | undefined>();
  const [isLogoChange, setIsLogoChange] = useState(false);
  const [hmoForm] = Form.useForm();
  const { message } = App.useApp();
  const { token, username } = useUser();

  const handleOpen = () => {
    const logoFile = imagePlaceHolderFileList(data.image);
    setIsOpen(true);
    setIsLogoChange(false);
    setFileList(logoFile);
    hmoForm.setFieldsValue({
      name: data.name,
      image: logoFile,
    });
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
    setIsLogoChange(true);
  };

  const editHmoMutation = useMutation({
    mutationFn: async (values: EditHmo) => {
      try {
        let _uploadRes: string = '';

        if (isLogoChange) {
          const _fileList = new FormData();
          const originFile = fileList?.[0]?.originFileObj;
          if (!originFile) {
            throw new Error('No image file selected');
          }
          _fileList.append('file', originFile);
          _uploadRes = await uploadImage(_fileList, '/about/hmo', token);
        }
        const payload = {
          name: values.name,
          image: isLogoChange ? _uploadRes : data.image,
          prevImg: isLogoChange ? data.image : null,
          updatedBy: username!,
        };
        const response = await editHmo(payload, data.id, token);
        message.success(response);
        setIsOpen(false);
      } catch (err) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['hmo'] });
    },
  });
  return (
    <div>
      <EditBtn onClick={handleOpen} />{' '}
      <HmoFormModal
        open={isOpen}
        title="Edit Hmo"
        onCancel={handleClose}
        okText="Save"
        confirmLoading={editHmoMutation.isPending}
        form={hmoForm}
        onSubmit={editHmoMutation.mutate as (values: HmoFormValues) => void}
        fileList={fileList}
        onChange={handleChange}
      />
    </div>
  );
};

export default EditHmo;
