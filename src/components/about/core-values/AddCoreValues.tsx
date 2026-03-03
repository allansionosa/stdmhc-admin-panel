import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Button, Form, UploadFile, UploadProps } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import { addAboutCoreValues, uploadImage } from '../../../api';
import { handleError } from '../../../helpers';
import CoreValuesFormModal from './CoreValuesFormModal';

const AddCoreValues = () => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const [corevaluesForm] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[] | any>();
  const { message } = App.useApp();
  const { token } = useUser();

  const handleOpen = () => {
    corevaluesForm.resetFields();
    setIsOpen(true);
    setFileList([]);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const addCoreValuesMutation = useMutation({
    mutationFn: async (values: AddAboutCoreValues) => {
      try {
        const _fileList = new FormData();
        _fileList.append('file', fileList[0].originFileObj);
        const _uploadRes = await uploadImage(_fileList, 'about', token);

        const payload = {
          title: values.title,
          description: values.description,
          image: _uploadRes,
        };
        const response = await addAboutCoreValues(payload, token);
        message.success(response);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['core-values'] });
      setIsOpen(false);
    },
  });
  return (
    <div>
      <Button type="primary" onClick={handleOpen}>
        Add Core Values
      </Button>
      <CoreValuesFormModal
        confirmLoading={addCoreValuesMutation.isPending}
        fileList={fileList}
        form={corevaluesForm}
        okText="Add"
        onCancel={handleClose}
        onSubmit={addCoreValuesMutation.mutate}
        open={isOpen}
        title="Add Core Values"
        onChange={handleChange}
      />
    </div>
  );
};

export default AddCoreValues;
