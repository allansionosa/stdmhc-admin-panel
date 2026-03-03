import { useEffect } from 'react';
import { useBreadcrumbActions, useUser } from '../store/store';
import Table, { ColumnsType } from 'antd/es/table';
import { Card, Image, Skeleton, Tag } from 'antd';
import dayjs from 'dayjs';
import { DATE_FORMAT } from '../helpers';
import { useQuery } from '@tanstack/react-query';
import { getNewsEvents } from '../api';
import AddNewsEvents from '../components/news-event/AddNewsEvents';
import EditNewsEvents from '../components/news-event/EditNewsEvents';
import DeleteNewsEvent from '../components/news-event/DeleteNewsEvent';

const NewsEvents = () => {
  const { setItems } = useBreadcrumbActions();
  const { token } = useUser();

  useEffect(() => {
    setItems([
      {
        title: 'Dashboard',
        href: '/',
      },
      {
        title: 'News & Events',
      },
    ]);
  });

  const columns: ColumnsType<NewsEvents> = [
    {
      title: 'Image',
      dataIndex: 'image',
      key: 'image',
      render: (value) => <Image src={value} width={150} />,
      width: 150,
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
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
      render: (value) => <p>{dayjs(value).format(DATE_FORMAT)}</p>,
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      render: (value) => {
        let color = '';
        if (value === 'news') color = 'blue';
        else if (value === 'events') color = 'gold';
        else if (value === 'promo') color = ' green';
        return (
          <Tag color={color} className="capitalize">
            {value}
          </Tag>
        );
      },
    },
    {
      key: 'action',
      render: (_, record) => (
        <div className="flex justify-end">
          <EditNewsEvents data={record} />
          <DeleteNewsEvent data={record} />
        </div>
      ),
    },
  ];

  const { isLoading, error, data } = useQuery({
    queryKey: ['news-events'],
    queryFn: () => getNewsEvents(token),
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
          <h2>News & Events</h2>
          <AddNewsEvents />
        </div>
      }
    >
      <Table columns={columns} dataSource={data} />
    </Card>
  );
};

export default NewsEvents;
