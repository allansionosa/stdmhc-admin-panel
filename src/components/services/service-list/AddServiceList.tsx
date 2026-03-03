import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Button, Form, UploadFile, UploadProps } from 'antd';
import { useState } from 'react';
import { useUser } from '../../../store/store';
import { addServiceList, uploadImage } from '../../../api';
import { handleError } from '../../../helpers';
import ServiceListFormModal from './ServiceListFormModal';

const AddServiceList = () => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const [serviceForm] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[] | any>();
  const { message } = App.useApp();
  const { token } = useUser();

  const handleOpen = () => {
    serviceForm.resetFields();
    setIsOpen(true);
    setFileList([]);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const addServiceListMutation = useMutation({
    mutationFn: async (values: AddServiceList) => {
      try {
        const _fileList = new FormData();
        _fileList.append('file', fileList[0].originFileObj);
        const _uploadRes = await uploadImage(
          _fileList,
          'services/servicelist',
          token
        );

        const payload = {
          name: values.name,
          img: _uploadRes,
          branch: values.branch === undefined ? [] : values.branch,
          hmo: values.hmo === undefined ? [] : values.hmo,
        };
        const response = await addServiceList(payload, token);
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
      <Button type="primary" onClick={handleOpen}>
        Add Service
      </Button>
      <ServiceListFormModal
        title="Add Service"
        open={isOpen}
        onCancel={handleClose}
        okText="Add"
        form={serviceForm}
        onSubmit={addServiceListMutation.mutate}
        confirmLoading={addServiceListMutation.isPending}
        fileList={fileList}
        onChange={handleChange}
      />
    </div>
  );
};

export default AddServiceList;
