import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App, Button, Form } from 'antd';
import { useState } from 'react';
import { useUser } from '../../store/store';
import { addFaqs } from '../../api';
import { handleError } from '../../helpers';
import FaqsFormModal, { FaqsFormValues } from './FaqsFormModal';

const AddFaqs = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [faqsForm] = Form.useForm();
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  const { token, username } = useUser();

  const handleOpen = () => {
    faqsForm.resetFields();
    setIsOpen(true);
  };

  const handleCancel = () => setIsOpen(false);

  const addFaqsMutation = useMutation({
    mutationFn: async (values: AddFAQS) => {
      try {
        const payload = {
          title: values.title,
          description: values.description,
          addedBy: username!,
        };
        const response = await addFaqs(payload, token);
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
      <Button type="primary" onClick={handleOpen}>
        Add FAQS
      </Button>
      <FaqsFormModal
        title="Add FAQ"
        open={isOpen}
        onCancel={handleCancel}
        okText="Save"
        form={faqsForm}
        onSubmit={addFaqsMutation.mutate as (values: FaqsFormValues) => void}
        confirmLoading={addFaqsMutation.isPending}
      />
    </div>
  );
};

export default AddFaqs;
