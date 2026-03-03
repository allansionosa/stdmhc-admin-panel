import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Form, UploadFile, UploadProps } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { editWellnessPackage, uploadImage } from '../../../api';
import {
  EditBtn,
  handleError,
  imagePlaceHolderFileList,
} from '../../../helpers';
import WellnessFormModal from './WellnessFormModal';

interface EditWellnessPackageProps {
  data: WellnessPackages;
}

const EditWellnessPackage = ({ data }: EditWellnessPackageProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [editorData, setEditorData] = useState('');
  const [preparationData, setPreparationData] = useState('');
  const [wellnessForm] = Form.useForm();
  const { message } = App.useApp();
  const queryClient = useQueryClient();
  const [fileList, setFileList] = useState<UploadFile[] | any>();
  const [isImgChange, setIsImgChange] = useState(false);
  const { token } = useUser();

  const handleOpen = () => {
    const file = imagePlaceHolderFileList(data.image);
    setFileList(file);
    setIsOpen(true);
    wellnessForm.setFieldsValue({
      title: data.title,
      image: file,
      price: data.price,
    });
    setEditorData(data.description);
    setPreparationData(data.preparation);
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
    setIsImgChange(true);
  };

  const editWellnessMutation = useMutation({
    mutationFn: async (values: EditWellnessPackages) => {
      try {
        let _uploadRes: string = '';
        if (isImgChange) {
          const _fileList = new FormData();
          _fileList.append('file', fileList[0].originFileObj);
          _uploadRes = await uploadImage(_fileList, 'services/wellness', token);
        }
        const payload = {
          title: values.title,
          description: editorData,
          preparation: preparationData,
          image: isImgChange
            ? fileList.length !== 0
              ? _uploadRes
              : null
            : data.image,
          prevImg: isImgChange ? data.image : null,
          price: values.price || undefined,
        };

        const response = await editWellnessPackage(payload, data.id, token);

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
      <EditBtn onClick={handleOpen} />
      <WellnessFormModal
        title={`Edit ${data.title}`}
        open={isOpen}
        onCancel={handleCancel}
        okText="Save"
        form={wellnessForm}
        onSubmit={editWellnessMutation.mutate}
        data={editorData}
        editorChange={handleEditorChange}
        confirmLoading={editWellnessMutation.isPending}
        preparationData={preparationData}
        preparationChange={handlePreparationChange}
        fileList={fileList}
        onChange={handleChange}
      />
    </div>
  );
};

export default EditWellnessPackage;
