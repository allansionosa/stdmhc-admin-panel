import { useEffect } from 'react';
import { useBreadcrumbActions, useUser } from '../store/store';
import Table, { ColumnsType } from 'antd/es/table';
import { Card, Image, Skeleton } from 'antd';
import { useQuery } from '@tanstack/react-query';
import { getDoctors } from '../api';

const Doctors = () => {
  const { setItems } = useBreadcrumbActions();
  const { token } = useUser();

  useEffect(() => {
    setItems([
      {
        title: 'Dashboard',
        href: '/',
      },
      {
        title: 'Doctors',
      },
    ]);
  });

  const columns: ColumnsType<Doctors> = [
    {
      title: 'Image',
      dataIndex: 'image',
      key: 'image',
      render: (value) => <Image src={value} width={150} />,
      width: 150,
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Specialties',
      dataIndex: 'specialties',
      key: 'specialties',
    },
    {
      title: 'Working Days',
      dataIndex: 'workDays',
      key: 'workDays',
    },
    {
      title: 'Working Hours',
      dataIndex: 'workHours',
      key: 'workHours',
    },
  ];

  const { isLoading, error, data } = useQuery({
    queryKey: ['doctors'],
    queryFn: () => getDoctors(token),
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
          <h2>Doctors</h2>
        </div>
      }
    >
      <Table columns={columns} dataSource={data} />
    </Card>
  );
};

export default Doctors;
