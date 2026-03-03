import { useEffect } from 'react';
import { useBreadcrumbActions, useUser } from '../store/store';
import Table, { ColumnsType } from 'antd/es/table';
import { Card, Image, Skeleton } from 'antd';
import { useQuery } from '@tanstack/react-query';
import { getAboutBanner } from '../api';
import EditAboutBanner from '../components/about/about-banner/EditBanner';

const AboutBanner = () => {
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
        title: 'Banner',
      },
    ]);
  });

  const columns: ColumnsType<AboutBanner> = [
    {
      title: 'Banner',
      dataIndex: 'banner',
      key: 'banner',
      render: (value) => <Image src={value} width={450} />,
      width: '450',
    },
    {
      title: 'Mobile Banner',
      dataIndex: 'banner_mobile',
      key: 'banner_mobile',
      render: (value) => <Image src={value} width={450} />,
      width: '450',
    },
    {
      key: 'action',
      render: (_, record) => <EditAboutBanner data={record} />,
      align: 'end',
    },
  ];

  const { isLoading, error, data } = useQuery({
    queryKey: ['about-banner'],
    queryFn: () => getAboutBanner(token),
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
    <Card
      title={
        <div className="flex justify-between">
          <h2>About Banner</h2>
        </div>
      }
    >
      <Table columns={columns} dataSource={data} />
    </Card>
  );
};

export default AboutBanner;
