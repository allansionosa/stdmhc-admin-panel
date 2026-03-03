import { App, Button, Form, UploadFile, UploadProps } from 'antd';
import { useState } from 'react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import BoardDirectorsFormModal, {
  BoardDirectorsFormValues,
} from './BoardDirectorsFormModal';
import { useUser } from '../../../store/store';
import { addBoardDirectors, uploadImage } from '../../../api';
import { handleError } from '../../../helpers';

const AddBoardDirectors = () => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const [boardDirectorsForm] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[] | undefined>();
  const [achievementsData, setAchievementsData] = useState('');
  const { message } = App.useApp();
  const { token, username } = useUser();

  const handleOpen = () => {
    boardDirectorsForm.resetFields();
    setAchievementsData('');
    setIsOpen(true);
    setFileList([]);
  };

  const handleClose = () => setIsOpen(false);

  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const handleAchievementsChange = (_: unknown, editor: ClassicEditor) => {
    const value = editor.getData();
    setAchievementsData(value);
  };

  const addBoardDirectorsMutation = useMutation({
    mutationFn: async (values: AddBoardDirectors) => {
      try {
        const _fileList = new FormData();
        const originFile = fileList?.[0]?.originFileObj;
        if (!originFile) {
          throw new Error('No image file selected');
        }
        _fileList.append('file', originFile);
        const _uploadRes = await uploadImage(
          _fileList,
          '/about/board-directors',
          token
        );

        const payload: AddBoardDirectors = {
          name: values.name,
          title: values.title,
          position: values.position,
          specialties: values.specialties,
          achievements: achievementsData,
          image: _uploadRes,
          addedBy: username!,
        };

        const response = await addBoardDirectors(payload, token);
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
      <Button type="primary" onClick={handleOpen}>
        Add Board Director
      </Button>
      <BoardDirectorsFormModal
        open={isOpen}
        onCancel={handleClose}
        confirmLoading={addBoardDirectorsMutation.isPending}
        fileList={fileList}
        form={boardDirectorsForm}
        okText="Add"
        onChange={handleChange}
        onSubmit={
          addBoardDirectorsMutation.mutate as (
            values: BoardDirectorsFormValues
          ) => void
        }
        achievementsData={achievementsData}
        achievementsChange={handleAchievementsChange}
        title="Add Board Director"
      />
    </div>
  );
};

export default AddBoardDirectors;
