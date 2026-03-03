import { Modal } from 'antd';
import { DeleteButton } from '../helpers';
import { AiFillExclamationCircle } from 'react-icons/ai';

interface DeleteModalProps {
  open: boolean;
  title: string;
  onCancel: () => void;
  onClick: () => void;
  onSubmit: () => void;
  target?: string;
  isSubmitting: boolean;
}
const DeleteModal = ({
  open,
  title,
  onCancel,
  onClick,
  onSubmit,
  target,
  isSubmitting,
}: DeleteModalProps) => {
  return (
    <div>
      <DeleteButton onClick={onClick} />
      <Modal
        open={open}
        onCancel={onCancel}
        onOk={onSubmit}
        confirmLoading={isSubmitting}
        okButtonProps={{ danger: true }}
        closable={false}
        title={
          <div className="flex gap-x-1">
            <div className="text-2xl">
              <AiFillExclamationCircle className="text-red-600" />
              <p>Are you sure to delete this {title}?</p>
            </div>
          </div>
        }
      >
        <div className="grid gap-y-2">
          <p>This cannot be undone and will permanently deleted</p>
          {target?.length !== undefined && (
            <p className="text-xs line-clamp-2">
              Target: <span className="font-bold">{target}</span>
            </p>
          )}
        </div>
      </Modal>
    </div>
  );
};

export default DeleteModal;
