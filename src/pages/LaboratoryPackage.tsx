import { useEffect, useState } from 'react';
import { useBreadcrumbActions, useUser } from '../store/store';
import parse from 'html-react-parser';
import Table, { ColumnsType } from 'antd/es/table';
import { getLaboratoryPackages } from '../api';
import { useQuery } from '@tanstack/react-query';
import { Card, Modal, Skeleton } from 'antd';
import AddLaboratoryPackage from '../components/services/laboratory-package/AddLaboratoryPackage';
import EditLaboratoryPackage from '../components/services/laboratory-package/EditLaboratoryPackage';
import DeleteLaboratoryPackage from '../components/services/laboratory-package/DeleteLaboratoryPackage';

const LaboratoryPackage = () => {
  const { setItems } = useBreadcrumbActions();
  const [isOpen, setIsOpen] = useState(false);
  const [modalContent, setModalContent] = useState('');
  const { token } = useUser();

  useEffect(() => {
    setItems([
      {
        title: 'Dashboard',
        href: '/',
      },
      {
        title: 'Services',
      },
      {
        title: 'Laboratory Package',
      },
    ]);
  });

  const showModal = (content: any) => {
    setIsOpen(true);
    setModalContent(content);
  };
  const hideModal = () => {
    setIsOpen(false);
    setModalContent('');
  };

  const columns: ColumnsType<LaboratoryPackages> = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      width: 200,
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      render: (value) => (
        <div>
          {value.length > 250 ? (
            <>
              <div className="line-clamp-2 ck-content">{parse(value)}</div>
              <p
                onClick={() => showModal(value)}
                className="underline text-primary font-bold hover:cursor-pointer"
              >
                See More
              </p>
            </>
          ) : (
            <div className="ck-content">{parse(value)}</div>
          )}
        </div>
      ),
      width: 500,
    },
    {
      key: 'action',
      render: (_, record) => (
        <div className="flex justify-end">
          <EditLaboratoryPackage data={record} />{' '}
          <DeleteLaboratoryPackage data={record} />
        </div>
      ),
    },
  ];

  const { isLoading, error, data } = useQuery({
    queryKey: ['laboratory'],
    queryFn: () => getLaboratoryPackages(token),
    enabled: !!token,
    select: (data) =>
      data.map((item) => ({
        key: item.id,
        ...item,
      })),
  });

  if (isLoading) return <Skeleton active />;
  if (error) return <p>{`An error has occurred: ${error.message}`}</p>;
  return (
    <div>
      <Card
        title={
          <div className="flex justify-between">
            Laboratory Package <AddLaboratoryPackage />
          </div>
        }
      >
        <Table columns={columns} dataSource={data} />
      </Card>
      <Modal
        width={800}
        title="Full Description"
        open={isOpen}
        onCancel={hideModal}
        footer={null}
      >
        {parse(modalContent)}
      </Modal>
    </div>
  );
};

export default LaboratoryPackage;
