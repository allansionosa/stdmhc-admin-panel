import { useEffect } from 'react';
import { useBreadcrumbActions, useUser } from '../store/store';
import Table, { ColumnsType } from 'antd/es/table';
import { Card, Image, Skeleton } from 'antd';
import { useQuery } from '@tanstack/react-query';
import { getDoctorsSchedule } from '../api';
import AddDoctorsSchedule from '../components/services/doctors-schedule/AddDoctorsSchedule';
import EditDoctorsSchedule from '../components/services/doctors-schedule/EditDoctorsSchedule';
import DeleteDoctorsSchedule from '../components/services/doctors-schedule/DeleteDoctorsSchedule';

const DoctorsSchedule = () => {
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
        title: "Doctor's Schedule",
      },
    ]);
  });

  const columns: ColumnsType<DoctorsSchedule> = [
    {
      title: 'Image',
      dataIndex: 'image',
      key: 'image',
      render: (values) => <Image src={values} width={150} />,
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Schedule',
      dataIndex: 'schedule',
      key: 'schedule',
    },
    {
      key: 'action',
      render: (_, record) => (
        <div className="flex justify-end">
          <EditDoctorsSchedule data={record} />
          <DeleteDoctorsSchedule data={record} />
        </div>
      ),
    },
  ];

  const { isLoading, error, data } = useQuery({
    queryKey: ['doctors-schedule'],
    queryFn: () => getDoctorsSchedule(token),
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
        <div className="flex justify-between items-center">
          <h2>Doctor&apos;s Schedule</h2>
          <AddDoctorsSchedule />
        </div>
      }
    >
      <Table columns={columns} dataSource={data} />
    </Card>
  );
};

export default DoctorsSchedule;
