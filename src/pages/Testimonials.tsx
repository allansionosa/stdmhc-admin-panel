import { useEffect } from 'react';
import { useBreadcrumbActions, useUser } from '../store/store';
import Table, { ColumnsType } from 'antd/es/table';
import { useQuery } from '@tanstack/react-query';
import { getTestimonials } from '../api';
import { Card, Skeleton } from 'antd';
import AddTestimonials from '../components/services/testimonials/AddTestimonials';
import EditTestimonials from '../components/services/testimonials/EditTestimonials';
import DeleteTestimonials from '../components/services/testimonials/DeleteTestimonials';

const Testimonials = () => {
  const { setItems } = useBreadcrumbActions();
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
        title: 'Testimonials',
      },
    ]);
  });

  const columns: ColumnsType<Testimonials> = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      width: 200,
    },
    {
      title: 'Testimony',
      dataIndex: 'testimony',
      key: 'testimony',
    },
    {
      key: 'action',
      render: (_, record) => (
        <div className="flex justify-end items-center">
          <EditTestimonials data={record} />{' '}
          <DeleteTestimonials data={record} />
        </div>
      ),
    },
  ];

  const { isLoading, error, data } = useQuery({
    queryKey: ['testimony'],
    queryFn: () => getTestimonials(token),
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
    <Card
      title={
        <div className="flex justify-between">
          Testimonials <AddTestimonials />
        </div>
      }
    >
      <Table columns={columns} dataSource={data} />
    </Card>
  );
};

export default Testimonials;
