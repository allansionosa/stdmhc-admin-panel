import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Form, UploadFile, UploadProps } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import {
  EditBtn,
  handleError,
  imagePlaceHolderFileList,
} from '../../../helpers';
import { editBrochures, uploadImage } from '../../../api';
import BrochureFormModal from './BrochureFormModal';

interface EditBrochureProps {
  data: Brochures;
}
const EditBrochure = ({ data }: EditBrochureProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const [fileList, setFileList] = useState<UploadFile[] | any>();
  const [isLogoChange, setIsLogoChange] = useState(false);
  const [brochureForm] = Form.useForm();
  const { message } = App.useApp();
  const { token } = useUser();

  const handleOpen = () => {
    const brochureFile = imagePlaceHolderFileList(data.brochure);
    setIsOpen(true);
    setIsLogoChange(false);
    setFileList(brochureFile);
    brochureForm.setFieldsValue({
      title: data.title,
      brochure: brochureFile,
    });
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
    setIsLogoChange(true);
  };

  const editBrochureMutation = useMutation({
    mutationFn: async (values: EditBrochures) => {
      try {
        let _uploadRes: string = '';

        if (isLogoChange) {
          const _fileList = new FormData();
          _fileList.append('file', fileList[0].originFileObj);
          _uploadRes = await uploadImage(_fileList, 'brochures', token);
        }
        const payload = {
          title: values.title,
          brochure: isLogoChange ? _uploadRes : data.brochure,
          prevBrochure: isLogoChange ? data.brochure : null,
        };
        const response = await editBrochures(payload, data.id, token);
        message.success(response);
        setIsOpen(false);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['brochures'] });
    },
  });
  return (
    <div>
      <EditBtn onClick={handleOpen} />{' '}
      <BrochureFormModal
        open={isOpen}
        title="Edit Brochure"
        onCancel={handleClose}
        okText="Save"
        confirmLoading={editBrochureMutation.isPending}
        form={brochureForm}
        onSubmit={editBrochureMutation.mutate}
        fileList={fileList}
        onChange={handleChange}
      />
    </div>
  );
};

export default EditBrochure;
