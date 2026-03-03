import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Form, UploadFile, UploadProps } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import {
  EditBtn,
  handleError,
  imagePlaceHolderFileList,
} from '../../../helpers';
import { editAboutCoreValues, uploadImage } from '../../../api';
import CoreValuesFormModal from './CoreValuesFormModal';

const EditCoreValues = ({ data }: { data: AboutCoreValues }) => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const [fileList, setFileList] = useState<UploadFile[] | any>();
  const [isImgChange, setIsImgChange] = useState(false);
  const [corevaluesForm] = Form.useForm();
  const { message } = App.useApp();
  const { token } = useUser();

  const handleOpen = () => {
    const imgFile = imagePlaceHolderFileList(data.image);
    setIsOpen(true);
    setIsImgChange(false);
    setFileList(imgFile);
    corevaluesForm.setFieldsValue({
      title: data.title,
      image: imgFile,
      description: data.description,
    });
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
    setIsImgChange(true);
  };

  const editCoreValuesMutation = useMutation({
    mutationFn: async (values: EditAboutCoreValues) => {
      try {
        let _uploadRes: string = '';

        if (isImgChange) {
          const _fileList = new FormData();
          _fileList.append('file', fileList[0].originFileObj);
          _uploadRes = await uploadImage(_fileList, 'about', token);
        }
        const payload = {
          title: values.title,
          description: values.description,
          image: isImgChange ? _uploadRes : data.image,
          prevImage: isImgChange ? data.image : null,
        };
        const response = await editAboutCoreValues(payload, data.id, token);
        message.success(response);
        setIsOpen(false);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['core-values'] });
    },
  });
  return (
    <div>
      <EditBtn onClick={handleOpen} />{' '}
      <CoreValuesFormModal
        open={isOpen}
        title="Edit Core Values"
        onCancel={handleClose}
        okText="Save"
        confirmLoading={editCoreValuesMutation.isPending}
        form={corevaluesForm}
        onSubmit={editCoreValuesMutation.mutate}
        fileList={fileList}
        onChange={handleChange}
      />
    </div>
  );
};

export default EditCoreValues;
