import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Button, Form, UploadFile, UploadProps } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { addWellnessPackage, uploadImage } from '../../../api';
import { handleError } from '../../../helpers';
import WellnessFormModal from './WellnessFormModal';

const AddWellnessPackage = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [editorData, setEditorData] = useState('');
  const [preparationData, setPreparationData] = useState('');
  const [wellnessForm] = Form.useForm();
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  const [fileList, setFileList] = useState<UploadFile[] | any>();
  const { token } = useUser();

  const handleOpen = () => {
    wellnessForm.resetFields();
    setEditorData('');
    setPreparationData('');
    setIsOpen(true);
    setFileList([]);
  };

  const handleCancel = () => setIsOpen(false);

  const handleEditorChange = (_: any, editor: ClassicEditor) => {
    const value = editor.getData();
    setEditorData(value);
  };

  const handlePreparationChange = (_: any, editor: ClassicEditor) => {
    const value = editor.getData();
    setPreparationData(value);
  };

  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const addWellnessMutation = useMutation({
    mutationFn: async (values: AddWellnessPackages) => {
      try {
        const _fileList = new FormData();
        _fileList.append('file', fileList[0].originFileObj);
        const _uploadRes = await uploadImage(
          _fileList,
          'services/wellness',
          token
        );
        const payload = {
          title: values.title,
          description: editorData,
          preparation: preparationData,
          image: _uploadRes,
          price: values.price || undefined,
        };
        const response = await addWellnessPackage(payload, token);
        message.success(response);
        setIsOpen(false);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wellness'] });
    },
  });
  return (
    <div>
      <Button type="primary" onClick={handleOpen}>
        Add Wellness Package
      </Button>
      <WellnessFormModal
        title="Add Wellness Package"
        open={isOpen}
        onCancel={handleCancel}
        okText="Save"
        form={wellnessForm}
        onSubmit={addWellnessMutation.mutate}
        data={editorData}
        editorChange={handleEditorChange}
        confirmLoading={addWellnessMutation.isPending}
        fileList={fileList}
        onChange={handleChange}
        preparationData={preparationData}
        preparationChange={handlePreparationChange}
      />
    </div>
  );
};

export default AddWellnessPackage;
