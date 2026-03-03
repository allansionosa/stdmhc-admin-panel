import { App, Form, UploadFile, UploadProps } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  EditBtn,
  handleError,
  imagePlaceHolderFileList,
} from '../../../helpers';
import { editServiceList, uploadImage } from '../../../api';
import ServiceListFormModal from './ServiceListFormModal';

interface EditServiceListProps {
  data: ServiceList;
}
const EditServiceList = ({ data }: EditServiceListProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [serviceForm] = Form.useForm();
  const [isImgChange, setIsImgChange] = useState(false);
  const [fileList, setFileList] = useState<UploadFile[] | any>();
  const { token } = useUser();
  const { message } = App.useApp();
  const queryClient = useQueryClient();

  const handleOpen = () => {
    const file = imagePlaceHolderFileList(data.img);
    setFileList(file);
    serviceForm.setFieldsValue({
      name: data.name,
      img: file,
      branch: data.branch,
      hmo: data.hmo,
    });
    setIsOpen(true);
    setIsImgChange(false);
  };

  const handleCancel = () => setIsOpen(false);

  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
    setIsImgChange(true);
  };

  const editServiceListMutation = useMutation({
    mutationFn: async (values: EditServiceList) => {
      try {
        let _uploadRes: string = '';
        if (isImgChange) {
          const _fileList = new FormData();
          _fileList.append('file', fileList[0].originFileObj);
          _uploadRes = await uploadImage(
            _fileList,
            'services/servicelist',
            token
          );
        }
        const payload = {
          name: values.name,
          img: isImgChange ? _uploadRes : data.img,
          prevImg: isImgChange ? data.img : null,
          branch: values.branch,
          hmo: values.hmo === undefined ? [] : values.hmo,
        };

        const response = await editServiceList(payload, data.id, token);
        message.success(response);
        setIsOpen(false);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['service-list'] });
    },
  });

  return (
    <div>
      <EditBtn onClick={handleOpen} />
      <ServiceListFormModal
        title={`Edit ${data.name}`}
        open={isOpen}
        onCancel={handleCancel}
        okText="Save"
        form={serviceForm}
        onSubmit={editServiceListMutation.mutate}
        confirmLoading={editServiceListMutation.isPending}
        fileList={fileList}
        onChange={handleChange}
      />
    </div>
  );
};

export default EditServiceList;
