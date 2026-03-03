import { useEffect } from 'react';
import { useBreadcrumbActions, useUser } from '../store/store';
import Table, { ColumnsType } from 'antd/es/table';
import { Card, Image, Skeleton } from 'antd';
import { useQuery } from '@tanstack/react-query';
import { getAboutFacilities } from '../api';
import AddFacilities from '../components/about/facilities/AddFacilities';
import EditFacilities from '../components/about/facilities/EditFacilities';
import DeleteFacilities from '../components/about/facilities/DeleteFacilities';

const AboutFacilities = () => {
  const { setItems } = useBreadcrumbActions();
  const { token } = useUser();

  useEffect(() => {
    setItems([
      {
        title: 'Dashboard',
        href: '/',
      },
      {
        title: 'About',
      },
      {
        title: 'Facilities',
      },
    ]);
  });

  const columns: ColumnsType<AboutFacilities> = [
    {
      title: 'Image',
      dataIndex: 'image',
      key: 'image',
      render: (value) => <Image src={value} width={150} />,
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      key: 'action',
      render: (_, record) => (
        <div className="flex justify-end">
          <EditFacilities data={record} />
          <DeleteFacilities data={record} />
        </div>
      ),
    },
  ];

  const { isLoading, error, data } = useQuery({
    queryKey: ['facilities'],
    queryFn: () => getAboutFacilities(token),
    enabled: !!token,
    select: (data) =>
      data.map((item) => ({
        key: item.id,
        ...item,
      })),
  });

  if (isLoading) return <Skeleton active />;
  if (error) return <p></p>;
  return (
    <Card
      title={
        <div className="flex justify-between">
          <h2>Facilities</h2>
          <AddFacilities />
        </div>
      }
    >
      <Table columns={columns} dataSource={data} />
    </Card>
  );
};

export default AboutFacilities;
