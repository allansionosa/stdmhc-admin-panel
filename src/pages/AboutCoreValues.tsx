import { useEffect } from 'react';
import { useBreadcrumbActions, useUser } from '../store/store';
import Table, { ColumnsType } from 'antd/es/table';
import { Card, Image, Skeleton } from 'antd';
import { useQuery } from '@tanstack/react-query';
import { getAboutCoreValues } from '../api';
import AddCoreValues from '../components/about/core-values/AddCoreValues';
import EditCoreValues from '../components/about/core-values/EditCoreValues';
import DelCoreValues from '../components/about/core-values/DelCoreValues';

const AboutCoreValues = () => {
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
        title: 'Core values',
      },
    ]);
  });

  const columns: ColumnsType<AboutCoreValues> = [
    {
      title: 'Image',
      dataIndex: 'image',
      key: 'image',
      render: (value) => <Image src={value} width={200} />,
      width: '200',
    },
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
    },
    {
      key: 'action',
      render: (_, record) => (
        <div className="flex justify-end items-center">
          <EditCoreValues data={record} />
          <DelCoreValues data={record} />
        </div>
      ),
    },
  ];

  const { isLoading, error, data } = useQuery({
    queryKey: ['core-values'],
    queryFn: () => getAboutCoreValues(token),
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
          <h2>Core Values</h2>
          <AddCoreValues />
        </div>
      }
    >
      <Table columns={columns} dataSource={data} />
    </Card>
  );
};

export default AboutCoreValues;
