import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Button, Form, UploadFile, UploadProps } from 'antd';
import { useState } from 'react';
import { addAboutFacilities, uploadImage } from '../../../api';
import { handleError } from '../../../helpers';
import FacilitiesFormModal from './FacilitiesFormModal';
import { useUser } from '../../../store/store';

const AddFacilities = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [facilitiesForm] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[] | any>();
  const { message } = App.useApp();
  const queryClient = useQueryClient();
  const { token } = useUser();

  const handleOpen = () => {
    facilitiesForm.resetFields();
    setIsOpen(true);
    setFileList([]);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const addFacilitiesMutation = useMutation({
    mutationFn: async (values: AddAboutFacilities) => {
      try {
        const _fileList = new FormData();
        _fileList.append('file', fileList[0].originFileObj);
        const _uploadRes = await uploadImage(
          _fileList,
          'about/facilities',
          token
        );

        const payload = {
          name: values.name,
          image: _uploadRes,
        };

        const response = await addAboutFacilities(payload, token);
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
      <Button type="primary" onClick={handleOpen}>
        Add Facilities
      </Button>
      <FacilitiesFormModal
        confirmLoading={addFacilitiesMutation.isPending}
        fileList={fileList}
        form={facilitiesForm}
        okText="Add"
        onCancel={handleClose}
        onSubmit={addFacilitiesMutation.mutate}
        open={isOpen}
        title="Add Facilities"
        onChange={handleChange}
      />
    </div>
  );
};

export default AddFacilities;
