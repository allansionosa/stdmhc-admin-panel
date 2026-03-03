import { useEffect } from 'react';
import { useBreadcrumbActions, useUser } from '../store/store';
import Table, { ColumnsType } from 'antd/es/table';
import { Card, Image, Skeleton } from 'antd';
import { useQuery } from '@tanstack/react-query';
import { getServiceBanner } from '../api';
import EditServiceBanner from '../components/services/banner/EditServiceBanner';

const Servicebanner = () => {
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
        title: 'Banner',
      },
    ]);
  });

  const columns: ColumnsType<ServiceBanner> = [
    {
      title: 'Banner',
      dataIndex: 'image',
      key: 'image',
      render: (value) => <Image src={value} width={450} />,
      width: '450',
    },
    {
      title: 'Mobile Banner',
      dataIndex: 'image_mobile',
      key: 'image_mobile',
      render: (value) => <Image src={value} width={450} />,
      width: '450',
    },
    {
      key: 'action',
      render: (_, record) => <EditServiceBanner data={record} />,
      align: 'end',
    },
  ];

  const { isLoading, error, data } = useQuery({
    queryKey: ['service-banner'],
    queryFn: () => getServiceBanner(token),
    enabled: !!token,
    select: (data) => [
      {
        key: data.id,
        ...data,
      },
    ],
  });
  if (isLoading) return <Skeleton active />;
  if (error) return <p>{`An error has occurred: ${error}`}</p>;
  return (
    <div>
      <Card
        title={
          <div className="flex justify-between">
            <h2>Service Banner</h2>
          </div>
        }
      >
        <Table columns={columns} dataSource={data} />
      </Card>
    </div>
  );
};

export default Servicebanner;
