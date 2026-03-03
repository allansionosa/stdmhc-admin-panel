import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Button, Form, UploadFile, UploadProps } from 'antd';
import { useState } from 'react';
import { addHomeBanner, uploadImage } from '../../api';
import { handleError } from '../../helpers';
import HomeBannerFormModal from './HomeBannerFormModal';
import { useUser } from '../../store/store';

const AddHomeBanner = ({ dataLength }: { dataLength?: number }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [bannerForm] = Form.useForm();
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  const { token } = useUser();

  const handleOpen = () => {
    bannerForm.resetFields();
    setIsOpen(true);
    setFileList([]);
  };

  const handlecancel = () => setIsOpen(false);

  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const addHomeBannerMutation = useMutation({
    mutationFn: async () => {
      try {
        const _fileList = new FormData();
        const originFile = fileList[0]?.originFileObj;
        if (!originFile) {
          throw new Error('Image file is missing');
        }
        _fileList.append('file', originFile);
        const _uploadRes = await uploadImage(_fileList, 'home', token);
        const payload: AddHomeBanner = {
          image: _uploadRes,
          title: bannerForm.getFieldValue('title'),
          subTitle: bannerForm.getFieldValue('subTitle'),
          addedBy: token,
          position: dataLength ? dataLength : 0,
        };
        const response = await addHomeBanner(payload, token);
        message.success(response);
        setIsOpen(false);
      } catch (err) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['home-banner'] });
    },
  });

  return (
    <div>
      <Button type="primary" onClick={handleOpen}>
        Add Banner
      </Button>
      <HomeBannerFormModal
        title="Add Banner"
        open={isOpen}
        onCancel={handlecancel}
        okText="Add"
        form={bannerForm}
        onSubmit={(values) => {
          bannerForm.setFieldsValue(values);
          addHomeBannerMutation.mutate();
        }}
        confirmLoading={addHomeBannerMutation.isPending}
        fileList={fileList}
        onChange={handleChange}
      />
    </div>
  );
};

export default AddHomeBanner;
