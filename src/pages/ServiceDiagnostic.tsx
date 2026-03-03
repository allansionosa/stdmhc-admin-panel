import { Card, Image, Skeleton, Table } from 'antd';
import { useBreadcrumbActions, useUser } from '../store/store';
import { useEffect } from 'react';
import { ColumnsType } from 'antd/es/table';
import { useQuery } from '@tanstack/react-query';
import { getDiagnosticImaging } from '../api';
import AddDiagnostic from '../components/services/diagnostic/AddDiagnostic';
import EditDiagnostic from '../components/services/diagnostic/EditDiagnostic';
import DelDiagnostic from '../components/services/diagnostic/DelDiagnostic';

const ServiceDiagnostic = () => {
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
        title: 'Diagnostic Imaging',
      },
    ]);
  });

  const columns: ColumnsType<DiagnosticImaging> = [
    {
      title: 'Image',
      dataIndex: 'image',
      key: 'image',
      render: (values) => <Image src={values} width={150} />,
    },
    {
      title: 'Title',
      dataIndex: 'name',
      key: 'name',
      width: 200,
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
    },
    {
      key: 'action',
      render: (_, record) => (
        <div className="flex justify-end">
          <EditDiagnostic data={record} />
          <DelDiagnostic data={record} />
        </div>
      ),
    },
  ];

  const { isLoading, error, data } = useQuery({
    queryKey: ['diagnostic'],
    queryFn: () => getDiagnosticImaging(token),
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
          <h2>Diagnostic Imaging</h2>
          <AddDiagnostic />
        </div>
      }
    >
      <Table columns={columns} dataSource={data} />
    </Card>
  );
};

export default ServiceDiagnostic;
