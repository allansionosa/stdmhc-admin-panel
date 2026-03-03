import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Button, Form, UploadFile, UploadProps } from 'antd';
import { useState } from 'react';
import { addHmo, uploadImage } from '../../api';
import { handleError } from '../../helpers';
import HmoFormModal, { HmoFormValues } from './HmoFormModal';
import { useUser } from '../../store/store';

const AddHmo = () => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const [hmoForm] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[] | undefined>();
  const { message } = App.useApp();
  const { token, username } = useUser();

  const handleOpen = () => {
    hmoForm.resetFields();
    setIsOpen(true);
    setFileList([]);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const addHmoMutation = useMutation({
    mutationFn: async (values: AddHmo) => {
      try {
        const _fileList = new FormData();
        const originFile = fileList?.[0]?.originFileObj;
        if (!originFile) {
          throw new Error('No image file selected');
        }
        _fileList.append('file', originFile);
        const _uploadRes = await uploadImage(_fileList, '/about/hmo', token);

        const payload = {
          name: values.name,
          image: _uploadRes,
          addedBy: username!,
        };
        const response = await addHmo(payload, token);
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
      <Button type="primary" onClick={handleOpen}>
        Add HMO
      </Button>
      <HmoFormModal
        confirmLoading={addHmoMutation.isPending}
        fileList={fileList}
        form={hmoForm}
        okText="Add"
        onCancel={handleClose}
        onSubmit={addHmoMutation.mutate as (values: HmoFormValues) => void}
        open={isOpen}
        title="Add Hmo"
        onChange={handleChange}
      />
    </div>
  );
};

export default AddHmo;
