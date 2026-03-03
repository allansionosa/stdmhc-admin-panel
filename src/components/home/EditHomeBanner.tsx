import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Form, UploadFile, UploadProps } from 'antd';
import { useState } from 'react';
import { EditBtn, handleError, imagePlaceHolderFileList } from '../../helpers';
import { editHomeBanner, uploadImage } from '../../api';
import HomeBannerFormModal from './HomeBannerFormModal';
import { useUser } from '../../store/store';

interface EditHomeBannerProps {
  data: HomeBanner;
}
const EditHomeBanner = ({ data }: EditHomeBannerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  const [isImgChange, setIsImgChange] = useState(false);
  // const [isMobileImgChange, setIsMobileImgChange] = useState(false);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  // const [mobileFileList, setMobileFileList] = useState<UploadFile[] | any>();
  const [bannerForm] = Form.useForm();
  const { token, username } = useUser();

  const handleOpen = () => {
    const file = imagePlaceHolderFileList(data.image);
    // const mobileFile = imagePlaceHolderFileList(data.image_mobile);
    setFileList(file);
    // setMobileFileList(mobileFile);
    bannerForm.setFieldsValue({
      image: file,
      title: data.title,
      subTitle: data.subTitle,
      // image_mobile: mobileFile,
    });
    setIsOpen(true);
    setIsImgChange(false);
    // setIsMobileImgChange(false);
  };
  const handleCancel = () => setIsOpen(false);

  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
    setIsImgChange(true);
  };

  // const handleMobileChange: UploadProps['onChange'] = ({
  //   fileList: newFileList,
  // }) => {
  //   setMobileFileList(newFileList);
  //   setIsMobileImgChange(true);
  // };

  const editHomeBannerMutation = useMutation({
    mutationFn: async () => {
      try {
        let _uploadRes: string = '';
        // let _mobileUploadRes: string = '';

        // if (isMobileImgChange) {
        //   const _fileList = new FormData();
        //   _fileList.append('file', mobileFileList[0].originFileObj);
        //   _mobileUploadRes = await uploadImage(_fileList, 'home', token);
        // }
        if (isImgChange && fileList.length) {
          const _fileList = new FormData();
          const originFile = fileList[0]?.originFileObj;
          if (!originFile) {
            throw new Error('No image file selected');
          }
          _fileList.append('file', originFile);
          _uploadRes = await uploadImage(_fileList, 'home', token);
        }
        const payload: EditHomeBanner = {
          image: isImgChange ? _uploadRes : data.image,
          prevImg: isImgChange ? data.image : null,
          title: data.title,
          subTitle: data.subTitle,
          updatedBy: username!,
          // image_mobile: isMobileImgChange
          //   ? _mobileUploadRes
          //   : data.image_mobile,
          // prevImgMobile: isMobileImgChange ? data.image_mobile : null,
        };
        const response = await editHomeBanner(payload, data.id, token);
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
      <EditBtn onClick={handleOpen} />
      <HomeBannerFormModal
        open={isOpen}
        title="Edit Home Banner"
        onCancel={handleCancel}
        onSubmit={(values) => {
          bannerForm.setFieldsValue(values);
          editHomeBannerMutation.mutate();
        }}
        form={bannerForm}
        onChange={handleChange}
        fileList={fileList}
        confirmLoading={editHomeBannerMutation.isPending}
        okText="Save"
        // mobileOnChange={handleMobileChange}
        // mobileFileList={mobileFileList}
      />
    </div>
  );
};

export default EditHomeBanner;
