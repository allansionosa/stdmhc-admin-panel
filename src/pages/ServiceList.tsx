import { useEffect } from 'react';
import { useBreadcrumbActions, useUser } from '../store/store';
import Table, { ColumnsType } from 'antd/es/table';
import { useQuery } from '@tanstack/react-query';
import { getServiceList } from '../api';
import { Card, Image, Skeleton } from 'antd';
import AddServiceList from '../components/services/service-list/AddServiceList';
import EditServiceList from '../components/services/service-list/EditServiceList';
import DelServiceList from '../components/services/service-list/DelServiceList';

const ServiceList = () => {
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
        title: 'Service List',
      },
    ]);
  });

  const columns: ColumnsType<ServiceList> = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Image',
      dataIndex: 'img',
      key: 'img',
      render: (url) => <Image src={url} width={150} />,
    },
    {
      title: 'Branches',
      dataIndex: 'branch',
      key: 'branch',
      render: (_, record) => <p>{record.branch.join(', ')}</p>,
    },
    {
      title: 'HMO',
      dataIndex: 'hmo',
      key: 'hmo',
    },
    {
      key: 'acion',
      render: (_, record) => (
        <div className="flex items-center justify-end">
          <EditServiceList data={record} />
          <DelServiceList data={record} />
        </div>
      ),
    },
  ];

  const { isLoading, error, data } = useQuery({
    queryKey: ['service-list'],
    queryFn: () => getServiceList(token),
    enabled: !!token,
    select: (data) =>
      data.map((item) => ({
        key: item.id,
        ...item,
      })),
  });
  if (isLoading) return <Skeleton active />;
  if (error) return <p>{`An error has occurred: ${error}`}</p>;
  return (
    <Card
      title={
        <div className="flex justify-between">
          <h2>Service List</h2>
          <AddServiceList />
        </div>
      }
    >
      <Table columns={columns} dataSource={data} />
    </Card>
  );
};

export default ServiceList;
