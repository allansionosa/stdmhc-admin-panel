import { useState } from 'react';
import {
  EditBtn,
  handleError,
  imagePlaceHolderFileList,
} from '../../../helpers';
import { App, Form, UploadFile, UploadProps } from 'antd';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { editAboutBanner, uploadImage } from '../../../api';
import { useUser } from '../../../store/store';
import AboutBannerFormModal from './AboutBannerFormModal';

interface EditAboutBannerProps {
  data: AboutBanner;
}
const EditAboutBanner = ({ data }: EditAboutBannerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isBannerChange, setIsBannerChange] = useState(false);
  const [isMobileBannerChange, setMIsMobileBannerChange] = useState(false);
  const [fileList, setFileList] = useState<UploadFile[] | any>();
  const [mobileFileList, setMobileFileList] = useState<UploadFile[] | any>();
  const [bannerForm] = Form.useForm();
  const { token } = useUser();
  const queryClient = useQueryClient();
  const { message } = App.useApp();

  const handleOpen = () => {
    const bannerFile = imagePlaceHolderFileList(data.banner);
    const mobileBannerFile = imagePlaceHolderFileList(data.banner_mobile);
    setFileList(bannerFile);
    setMobileFileList(mobileBannerFile);
    bannerForm.setFieldsValue({
      banner: bannerFile,
      banner_mobile: mobileBannerFile,
    });
    setIsOpen(true);
    setIsBannerChange(false);
    setMIsMobileBannerChange(false);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
    setIsBannerChange(true);
  };

  const handleMobileChange: UploadProps['onChange'] = ({
    fileList: newFileList,
  }) => {
    setMobileFileList(newFileList);
    setMIsMobileBannerChange(true);
  };

  const editAboutBannerMutation = useMutation({
    mutationFn: async () => {
      try {
        let _uploadRes: string = '';
        let _mobileUploadRes: string = '';

        if (isBannerChange) {
          const _fileList = new FormData();
          _fileList.append('file', fileList[0].originFileObj);
          _uploadRes = await uploadImage(_fileList, 'about', token);
        }

        if (isMobileBannerChange) {
          const _fileList = new FormData();
          _fileList.append('file', mobileFileList[0].originFileObj);
          _mobileUploadRes = await uploadImage(_fileList, 'about', token);
        }

        const payload: EditAboutBanner = {
          banner: isBannerChange ? _uploadRes : data.banner,
          prevBanner: isBannerChange ? data.banner : null,
          banner_mobile: isMobileBannerChange
            ? _mobileUploadRes
            : data.banner_mobile,
          prevBanner_mobile: isMobileBannerChange ? data.banner_mobile : null,
        };
        const response = await editAboutBanner(payload, data.id, token);
        message.success(response);
        setIsOpen(false);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['about-banner'] });
    },
  });

  return (
    <div>
      <EditBtn onClick={handleOpen} />
      <AboutBannerFormModal
        open={isOpen}
        title="Edit About Banner"
        onCancel={handleClose}
        okText="Save"
        confirmLoading={editAboutBannerMutation.isPending}
        form={bannerForm}
        onSubmit={editAboutBannerMutation.mutate}
        fileList={fileList}
        onChange={handleChange}
        mobileOnChange={handleMobileChange}
        mobileFileList={mobileFileList}
      />
    </div>
  );
};

export default EditAboutBanner;
