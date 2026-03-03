import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { App, Button, Form, Modal, Switch, Tooltip } from 'antd';
import { useState } from 'react';
import { useUser } from '../../store/store';
import { editAppointmentStatus, getAppointmentStatus } from '../../api';
import { handleError } from '../../helpers';
import Editor from '../Editor';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

const Status = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [description, setDescription] = useState('');
  const { message } = App.useApp();
  const queryClient = useQueryClient();
  const [form] = Form.useForm();
  const { token } = useUser();

  const { isLoading, error, data } = useQuery({
    queryKey: ['appointment-status'],
    queryFn: () => getAppointmentStatus(token),
    enabled: !!token,
  });
  const handleOpen = () => {
    setDescription(data!.message);
    form.setFieldsValue({
      staus: data?.status,
      message: data?.message,
    });
    setIsOpen(true);
  };

  const handleClose = () => setIsOpen(false);

  if (error) return <p>{`An error has occurred: ${error.message}`}</p>;

  const editStatusMutation = useMutation({
    mutationFn: async (values: AppointmentStatus) => {
      try {
        const payload = {
          status: values.status,
          message: description,
        };
        const response = await editAppointmentStatus(payload, token);
        message.success(response);
        setIsOpen(false);
      } catch (err: any) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointment-status'] });
    },
  });

  const handleDescriptionChange = (_: any, editor: ClassicEditor) => {
    const value = editor.getData();
    setDescription(value);
  };
  return (
    <div>
      <Tooltip title="Click to edit appointment status & message">
        <Button
          type={data?.status ? 'primary' : 'default'}
          loading={isLoading}
          onClick={handleOpen}
        >
          {' '}
          Appointment Status: {data?.status ? 'Enabled' : 'Disabled'}
        </Button>
      </Tooltip>
      <Modal
        width={800}
        open={isOpen}
        onCancel={handleClose}
        okText="Save"
        onOk={form.submit}
        confirmLoading={editStatusMutation.isPending}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={editStatusMutation.mutate}
        >
          <Form.Item name="status" label="Status" valuePropName="checked">
            <Switch
              id="appointment-status"
              checkedChildren="Enabled"
              unCheckedChildren="Disabled"
            />
          </Form.Item>
          <Form.Item
            name="message"
            label="Message"
            rules={[{ required: true }]}
          >
            <Editor
              data={description}
              onChange={handleDescriptionChange}
              wImage={true}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Status;
