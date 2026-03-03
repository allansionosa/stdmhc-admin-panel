import { App, Form, UploadFile, UploadProps } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  EditBtn,
  handleError,
  imagePlaceHolderFileList,
} from '../../../helpers';
import { editServiceBanner, uploadImage } from '../../../api';
import ServiceBannerFormModal from './ServiceBannerFormModal';

interface EditServiceBannerProps {
  data: ServiceBanner;
}
const EditServiceBanner = ({ data }: EditServiceBannerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isImgChange, setIsImgChange] = useState(false);
  const [isMobileImgChange, setIsMobileImgChange] = useState(false);
  const [fileList, setFileList] = useState<UploadFile[] | any>();
  const [mobileFileList, setMobileFileList] = useState<UploadFile[] | any>();
  const [bannerForm] = Form.useForm();
  const { token } = useUser();
  const queryClient = useQueryClient();
  const { message } = App.useApp();

  const handleOpen = () => {
    const imgFile = imagePlaceHolderFileList(data.image);
    const mobileImgFile = imagePlaceHolderFileList(data.image_mobile);

    setFileList(imgFile);
    setMobileFileList(mobileImgFile);
    bannerForm.setFieldsValue({
      image: imgFile,
      image_mobile: mobileImgFile,
    });
    setIsOpen(true);
    setIsImgChange(false);
    setIsMobileImgChange(false);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
    setIsImgChange(true);
  };

  const handleMobileChange: UploadProps['onChange'] = ({
    fileList: newFileList,
  }) => {
    setMobileFileList(newFileList);
    setIsMobileImgChange(true);
  };

  const editServiceBannerMutation = useMutation({
    mutationFn: async () => {
      try {
        let _uploadRes: string = '';
        let _mobileUploadRes: string = '';

        if (isImgChange) {
          const _fileList = new FormData();
          _fileList.append('file', fileList[0].originFileObj);
          _uploadRes = await uploadImage(_fileList, 'services/banner', token);
        }
        if (isMobileImgChange) {
          const _fileList = new FormData();
          _fileList.append('file', mobileFileList[0].originFileObj);
          _mobileUploadRes = await uploadImage(
            _fileList,
            'services/banner',
            token
          );
        }

        const payload: EditServiceBanner = {
          image: isImgChange ? _uploadRes : data.image,
          prevImage: isImgChange ? data.image : null,
          image_mobile: isMobileImgChange
            ? _mobileUploadRes
            : data.image_mobile,
          prevImage_mobile: isMobileImgChange ? data.image_mobile : null,
        };
        const response = await editServiceBanner(payload, data.id, token);
        message.success(response);
        setIsOpen(false);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['service-banner'] });
    },
  });

  return (
    <div>
      <EditBtn onClick={handleOpen} />
      <ServiceBannerFormModal
        open={isOpen}
        title="Edit Service Banner"
        onCancel={handleClose}
        okText="Save"
        confirmLoading={editServiceBannerMutation.isPending}
        form={bannerForm}
        onSubmit={editServiceBannerMutation.mutate}
        fileList={fileList}
        onChange={handleChange}
        mobileFileList={mobileFileList}
        mobileOnChange={handleMobileChange}
      />
    </div>
  );
};

export default EditServiceBanner;
