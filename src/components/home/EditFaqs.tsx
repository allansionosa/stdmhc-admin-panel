import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Form } from 'antd';
import { useState } from 'react';
import { useUser } from '../../store/store';
import { editFaqs } from '../../api';
import { EditBtn, handleError } from '../../helpers';
import FaqsFormModal, { FaqsFormValues } from './FaqsFormModal';

const EditFaqs = ({ data }: { data: FAQS }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [faqsForm] = Form.useForm();
  const { message } = App.useApp();
  const queryClient = useQueryClient();
  const { token, username } = useUser();

  const handleOpen = () => {
    setIsOpen(true);
    faqsForm.setFieldsValue({
      title: data.title,
      description: data.description,
    });
  };
  const handleCancel = () => setIsOpen(false);

  const editFaqsMutation = useMutation({
    mutationFn: async (values: EditFAQS) => {
      try {
        const payload = {
          title: values.title,
          description: values.description,
          updatedBy: username!,
        };
        const response = await editFaqs(payload, data.id, token);
        message.success(response);
        setIsOpen(false);
      } catch (err) {
        handleError(err);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['faqs'] });
    },
  });

  return (
    <div>
      <EditBtn onClick={handleOpen} />{' '}
      <FaqsFormModal
        title={`Edit ${data.title}`}
        open={isOpen}
        onCancel={handleCancel}
        okText="Save"
        form={faqsForm}
        onSubmit={editFaqsMutation.mutate as (values: FaqsFormValues) => void}
        confirmLoading={editFaqsMutation.isPending}
      />
    </div>
  );
};

export default EditFaqs;
