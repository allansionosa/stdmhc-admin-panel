import { App, Button, Form, UploadFile, UploadProps } from 'antd';
import type { NewsEventFormValues } from './NewsEventFormModal';
import { useState } from 'react';
import NewsEventFormModal from './NewsEventFormModal';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useUser } from '../../store/store';
import { addNewsEvents, uploadImage } from '../../api';
import { handleError } from '../../helpers';

const AddNewsEvents = () => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const [newsForm] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[] | undefined>();
  const { message } = App.useApp();
  const { token, username } = useUser();

  const handleOpen = () => {
    newsForm.resetFields();
    setIsOpen(true);
    setFileList([]);
  };
  const handleClose = () => setIsOpen(false);

  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const addNewsEventsMutation = useMutation({
    mutationFn: async (values: AddNewsEvents) => {
      try {
        const _fileList = new FormData();
        const originFile = fileList?.[0]?.originFileObj;
        if (!originFile) {
          throw new Error('No image file selected');
        }
        _fileList.append('file', originFile);
        const _uploadRes = await uploadImage(_fileList, 'news', token);

        const payload = {
          title: values.title,
          description: values.description,
          type: values.type,
          image: _uploadRes,
          addedBy: username!,
        };

        const response = await addNewsEvents(payload, token);
        message.success(response);
        setIsOpen(false);
      } catch (err) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['news-events'] });
    },
  });
  return (
    <div>
      <Button type="primary" onClick={handleOpen}>
        Add News & Events
      </Button>
      <NewsEventFormModal
        open={isOpen}
        onCancel={handleClose}
        confirmLoading={addNewsEventsMutation.isPending}
        fileList={fileList}
        form={newsForm}
        okText="Add"
        onChange={handleChange}
        onSubmit={addNewsEventsMutation.mutate as (values: NewsEventFormValues) => void}
        title="Add News & Events"
      />
    </div>
  );
};

export default AddNewsEvents;
