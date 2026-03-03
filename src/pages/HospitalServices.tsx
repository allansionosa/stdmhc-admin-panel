import { useEffect } from 'react';
import { useBreadcrumbActions, useUser } from '../store/store';
import Table, { ColumnsType } from 'antd/es/table';
import { Card, Image, Skeleton } from 'antd';
import { useQuery } from '@tanstack/react-query';
import { getHospitalServices } from '../api';
import AddHospitalServices from '../components/services/hospital-services/AddHospitalServices';
import EditHospitalServices from '../components/services/hospital-services/EditHospitalServices';
import DeleteHospitalServices from '../components/services/hospital-services/DeleteHospitalServices';

const HospitalServices = () => {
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
        title: 'Hospital Services',
      },
    ]);
  });

  const columns: ColumnsType<HospitalServices> = [
    {
      title: 'Image',
      dataIndex: 'image',
      key: 'image',
      render: (values) => <Image src={values} width={150} />,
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
    },
    {
      title: 'Added By',
      dataIndex: 'addedBy',
      key: 'addedBy',
    },

    {
      key: 'action',
      render: (_, record) => (
        <div className="flex justify-end">
          <EditHospitalServices data={record} />
          <DeleteHospitalServices data={record} />
        </div>
      ),
    },
  ];

  const { isLoading, error, data } = useQuery({
    queryKey: ['hospital-services'],
    queryFn: () => getHospitalServices(token),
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
          <h2>Hospital Services</h2>
          <AddHospitalServices />
        </div>
      }
    >
      <Table columns={columns} dataSource={data} />
    </Card>
  );
};

export default HospitalServices;
