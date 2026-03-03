import { useEffect, useState } from 'react';
import { useBreadcrumbActions, useUser } from '../store/store';
import Table, { ColumnsType } from 'antd/es/table';
import { Card, Image, Modal, Skeleton } from 'antd';
import { useQuery } from '@tanstack/react-query';
import { getWellnessPackage } from '../api';
import AddWellnessPackage from '../components/services/wellness-package/AddWellnessPackage';
import parse from 'html-react-parser';
import EditWellnessPackage from '../components/services/wellness-package/EditWellnessPackage';
import DeleteWellnessPackage from '../components/services/wellness-package/DeleteWellnessPackage';

const WellnessPackage = () => {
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
        title: 'Wellness Package',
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

  const columns: ColumnsType<WellnessPackages> = [
    {
      title: 'Image',
      dataIndex: 'image',
      key: 'image',
      render: (value) => <Image src={value} width={200} />,
      width: 200,
    },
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
    },
    {
      title: 'Preparation',
      dataIndex: 'preparation',
      key: 'preparation',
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
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      width: 200,
    },
    {
      key: 'action',
      render: (_, record) => (
        <div className="flex justify-end">
          <EditWellnessPackage data={record} />
          <DeleteWellnessPackage data={record} />
        </div>
      ),
    },
  ];

  const { isLoading, error, data } = useQuery({
    queryKey: ['wellness'],
    queryFn: () => getWellnessPackage(token),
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
            Wellness Package
            <AddWellnessPackage />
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
        <div className="ck-content">{parse(modalContent)}</div>
      </Modal>
    </div>
  );
};

export default WellnessPackage;
