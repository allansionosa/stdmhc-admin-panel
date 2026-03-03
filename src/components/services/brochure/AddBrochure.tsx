import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Button, Form, UploadFile, UploadProps } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import { addBrochures, uploadImage } from '../../../api';
import { handleError } from '../../../helpers';
import BrochureFormModal from './BrochureFormModal';

const AddBrochure = () => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const [brochureForm] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[] | any>();
  const { message } = App.useApp();
  const { token } = useUser();

  const handleOpen = () => {
    brochureForm.resetFields();
    setIsOpen(true);
    setFileList([]);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const addBrochureMutation = useMutation({
    mutationFn: async (values: AddBrochures) => {
      try {
        const _fileList = new FormData();
        _fileList.append('file', fileList[0].originFileObj);
        const _uploadRes = await uploadImage(_fileList, 'brochures', token);

        const payload = {
          title: values.title,
          brochure: _uploadRes,
        };
        const response = await addBrochures(payload, token);
        message.success(response);
        setIsOpen(false);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['brochures'] });
    },
  });

  return (
    <div>
      <Button type="primary" onClick={handleOpen}>
        Add Brochure
      </Button>
      <BrochureFormModal
        confirmLoading={addBrochureMutation.isPending}
        fileList={fileList}
        form={brochureForm}
        okText="Add"
        onCancel={handleClose}
        onSubmit={addBrochureMutation.mutate}
        open={isOpen}
        title="Add Brochure"
        onChange={handleChange}
      />
    </div>
  );
};

export default AddBrochure;
