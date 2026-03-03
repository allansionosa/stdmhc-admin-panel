import { useState } from 'react';
import {
  EditBtn,
  handleError,
  imagePlaceHolderFileList,
} from '../../../helpers';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Form, UploadFile, UploadProps } from 'antd';
import { editAboutFacilities, uploadImage } from '../../../api';
import FacilitiesFormModal from './FacilitiesFormModal';
import { useUser } from '../../../store/store';

const EditFacilities = ({ data }: { data: AboutFacilities }) => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  const [isImgChange, setIsImgChange] = useState(false);
  const [fileList, setFileList] = useState<UploadFile[] | any>();
  const [facilitiesForm] = Form.useForm();
  const { token } = useUser();

  const handleOpen = () => {
    const file = imagePlaceHolderFileList(data.image);
    setFileList(file);
    facilitiesForm.setFieldsValue({
      name: data.name,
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

  const editFacilitiesMutation = useMutation({
    mutationFn: async (values: EditAboutFacilities) => {
      try {
        let _uploadRes: string = '';
        if (isImgChange) {
          const _fileList = new FormData();
          _fileList.append('file', fileList[0].originFileObj);
          _uploadRes = await uploadImage(_fileList, 'about/facilities', token);
        }
        const payload = {
          name: values.name,
          image: isImgChange ? _uploadRes : data.image,
          prevImg: isImgChange ? data.image : null,
        };
        const response = await editAboutFacilities(payload, data.id, token);
        message.success(response);
        setIsOpen(false);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['facilities'] });
    },
  });
  return (
    <div>
      <EditBtn onClick={handleOpen} />
      <FacilitiesFormModal
        open={isOpen}
        title="Edit Facilities"
        onCancel={handleCancel}
        okText="Save"
        confirmLoading={editFacilitiesMutation.isPending}
        form={facilitiesForm}
        onSubmit={editFacilitiesMutation.mutate}
        fileList={fileList}
        onChange={handleChange}
      />
    </div>
  );
};

export default EditFacilities;
