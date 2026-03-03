import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Button, Form, UploadFile, UploadProps } from 'antd';
import { useState } from 'react';
import { addDiagnosticImaging, uploadImage } from '../../../api';
import { handleError } from '../../../helpers';
import DiagnosticFormModal from './DiagnosticFormModal';
import { useUser } from '../../../store/store';

const AddDiagnostic = () => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const [diagnosticForm] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[] | any>();
  const { message } = App.useApp();
  const { token } = useUser();

  const handleOpen = () => {
    diagnosticForm.resetFields();
    setIsOpen(true);
    setFileList([]);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const addDiagnosticMutation = useMutation({
    mutationFn: async (values: AddDiagnosticImaging) => {
      try {
        const _fileList = new FormData();
        _fileList.append('file', fileList[0].originFileObj);
        const _uploadRes = await uploadImage(
          _fileList,
          'services/diagnostic',
          token
        );

        const payload = {
          name: values.name,
          description: values.description,
          image: _uploadRes,
        };
        const response = await addDiagnosticImaging(payload, token);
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
      <Button type="primary" onClick={handleOpen}>
        Add Diagnostic
      </Button>
      <DiagnosticFormModal
        confirmLoading={addDiagnosticMutation.isPending}
        fileList={fileList}
        form={diagnosticForm}
        okText="Add"
        onCancel={handleClose}
        onSubmit={addDiagnosticMutation.mutate}
        open={isOpen}
        title="Add Diagnostic"
        onChange={handleChange}
      />
    </div>
  );
};

export default AddDiagnostic;
