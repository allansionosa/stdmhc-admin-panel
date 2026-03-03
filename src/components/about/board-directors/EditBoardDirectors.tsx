import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Form, UploadFile, UploadProps } from 'antd';
import { useState } from 'react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { useUser } from '../../../store/store';
import { editBoardDirectors, uploadImage } from '../../../api';
import {
  EditBtn,
  handleError,
  imagePlaceHolderFileList,
} from '../../../helpers';
import BoardDirectorsFormModal, {
  BoardDirectorsFormValues,
} from './BoardDirectorsFormModal';

interface EditBoardDirectorsProps {
  data: BoardDirectors;
}

const EditBoardDirectors = ({ data }: EditBoardDirectorsProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [boardDirectorsForm] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[] | undefined>();
  const [isImgChange, setIsImgChange] = useState(false);
  const [achievementsData, setAchievementsData] = useState('');
  const { message } = App.useApp();
  const queryClient = useQueryClient();
  const { token, username } = useUser();

  const handleOpen = () => {
    const file = imagePlaceHolderFileList(data.image);
    setFileList(file);
    setIsImgChange(false);
    setIsOpen(true);
    boardDirectorsForm.setFieldsValue({
      name: data.name,
      title: data.title,
      position: data.position,
      specialties: data.specialties,
      achievements: data.achievements,
      image: file,
    });
    setAchievementsData(data.achievements);
  };

  const handleCancel = () => setIsOpen(false);

  const handleChange: UploadProps['onChange'] = ({
    fileList: newFileList,
  }) => {
    setFileList(newFileList);
    setIsImgChange(true);
  };

  const handleAchievementsChange = (_: unknown, editor: ClassicEditor) => {
    const value = editor.getData();
    setAchievementsData(value);
  };

  const editBoardDirectorsMutation = useMutation({
    mutationFn: async (values: EditBoardDirectors) => {
      try {
        let _uploadRes = '';
        if (isImgChange) {
          const _fileList = new FormData();
          const originFile = fileList?.[0]?.originFileObj;
          if (!originFile) {
            throw new Error('No image file selected');
          }
          _fileList.append('file', originFile);
          _uploadRes = await uploadImage(
            _fileList,
            'about/board-directors',
            token
          );
        }

        const payload: EditBoardDirectors = {
          name: values.name,
          title: values.title,
          position: values.position,
          specialties: values.specialties,
          achievements: achievementsData,
          updatedBy: username!,
          image: isImgChange
            ? fileList && fileList.length !== 0
              ? _uploadRes
              : null
            : data.image,
          prevImg: isImgChange ? data.image : null,
        };

        const response = await editBoardDirectors(payload, data.id, token);
        message.success(response);
        setIsOpen(false);
      } catch (err) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['board-directors'] });
    },
  });

  return (
    <div>
      <EditBtn onClick={handleOpen} />
      <BoardDirectorsFormModal
        open={isOpen}
        title={`Edit ${data.name}`}
        onCancel={handleCancel}
        okText="Save"
        form={boardDirectorsForm}
        onSubmit={
          editBoardDirectorsMutation.mutate as (
            values: BoardDirectorsFormValues
          ) => void
        }
        confirmLoading={editBoardDirectorsMutation.isPending}
        fileList={fileList}
        onChange={handleChange}
        achievementsData={achievementsData}
        achievementsChange={handleAchievementsChange}
      />
    </div>
  );
};

export default EditBoardDirectors;
