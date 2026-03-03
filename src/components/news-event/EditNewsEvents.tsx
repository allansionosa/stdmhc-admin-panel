import { useState } from 'react';
import { EditBtn, handleError, imagePlaceHolderFileList } from '../../helpers';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Form, UploadFile, UploadProps } from 'antd';
import type { NewsEventFormValues } from './NewsEventFormModal';
import { useUser } from '../../store/store';
import { editNewsEvents, uploadImage } from '../../api';
import NewsEventFormModal from './NewsEventFormModal';

interface EditNewsEventsProps {
  data: NewsEvents;
}
const EditNewsEvents = ({ data }: EditNewsEventsProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  const [isImgChange, setIsImgChange] = useState(false);
  const [fileList, setFileList] = useState<UploadFile[] | undefined>();
  const [newsForm] = Form.useForm();
  const { token, username } = useUser();

  const handleOpen = () => {
    const file = imagePlaceHolderFileList(data.image);
    setFileList(file);
    newsForm.setFieldsValue({
      title: data.title,
      description: data.description,
      type: data.type,
      image: file,
    });
    setIsOpen(true);
    setIsImgChange(false);
  };

  const handleCancel = () => setIsOpen(false);

  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
    setIsImgChange(true);
  };

  const editNewsEventsMutation = useMutation({
    mutationFn: async (values: EditNewsEvents) => {
      try {
        let _uploadRes: string = '';
        if (isImgChange) {
          const _fileList = new FormData();
          const originFile = fileList?.[0]?.originFileObj;
          if (!originFile) {
            throw new Error('No image file selected');
          }
          _fileList.append('file', originFile);
          _uploadRes = await uploadImage(_fileList, 'news', token);
        }
        const payload = {
          title: values.title,
          description: values.description,
          type: values.type,
          image: isImgChange
            ? fileList?.length !== 0
              ? _uploadRes
              : null
            : data.image,
          prevImage: isImgChange ? data.image : null,
          updatedBy: username!,
        };
        const response = await editNewsEvents(payload, data.id, token);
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
      <EditBtn onClick={handleOpen} />
      <NewsEventFormModal
        open={isOpen}
        title="Edit News & Events"
        onCancel={handleCancel}
        okText="Save"
        confirmLoading={editNewsEventsMutation.isPending}
        form={newsForm}
        onSubmit={editNewsEventsMutation.mutate as (
          values: NewsEventFormValues
        ) => void}
        fileList={fileList}
        onChange={handleChange}
      />
    </div>
  );
};

export default EditNewsEvents;
