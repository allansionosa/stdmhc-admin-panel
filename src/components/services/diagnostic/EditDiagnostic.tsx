import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Form, UploadFile, UploadProps } from 'antd';
import { useState } from 'react';
import {
  EditBtn,
  handleError,
  imagePlaceHolderFileList,
} from '../../../helpers';
import { editDiagnosticImaging, uploadImage } from '../../../api';
import DiagnosticFormModal from './DiagnosticFormModal';
import { useUser } from '../../../store/store';

const EditDiagnostic = ({ data }: { data: DiagnosticImaging }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isImgChange, setIsImgChange] = useState(false);
  const [fileList, setFileList] = useState<UploadFile[] | any>();
  const [diagnosticForm] = Form.useForm();
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  const { token } = useUser();

  const handleOpen = () => {
    const imgFile = imagePlaceHolderFileList(data.image);
    setIsOpen(true);
    setIsImgChange(false);
    setFileList(imgFile);
    diagnosticForm.setFieldsValue({
      name: data.name,
      description: data.description,
      image: imgFile,
    });
  };

  const handleClose = () => {
    setIsOpen(false);
  };
  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
    setIsImgChange(true);
  };

  const editDiagnosticMutation = useMutation({
    mutationFn: async (values: EditDiagnosticImaging) => {
      try {
        let _uploadRes: string = '';

        if (isImgChange) {
          const _fileList = new FormData();
          _fileList.append('file', fileList[0].originFileObj);
          _uploadRes = await uploadImage(
            _fileList,
            'services/diagnostic',
            token
          );
        }
        const payload = {
          name: values.name,
          description: values.description,
          image: isImgChange ? _uploadRes : data.image,
          prevImg: isImgChange ? data.image : null,
        };
        const response = await editDiagnosticImaging(payload, data.id, token);
        message.success(response);
        setIsOpen(false);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['diagnostic'] });
    },
  });
  return (
    <div>
      <EditBtn onClick={handleOpen} />
      <DiagnosticFormModal
        confirmLoading={editDiagnosticMutation.isPending}
        onCancel={handleClose}
        fileList={fileList}
        form={diagnosticForm}
        okText="Save"
        onChange={handleChange}
        onSubmit={editDiagnosticMutation.mutate}
        open={isOpen}
        title="Edit Diagnostic"
      />
    </div>
  );
};

export default EditDiagnostic;
