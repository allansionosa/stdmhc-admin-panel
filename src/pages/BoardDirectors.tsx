import { useEffect } from 'react';
import { useBreadcrumbActions, useUser } from '../store/store';
import Table, { ColumnsType } from 'antd/es/table';
import { Card, Image, Skeleton } from 'antd';
import { useQuery } from '@tanstack/react-query';
import { getBoardDirectors } from '../api';
import AddBoardDirectors from '../components/about/board-directors/AddBoardDirectors';
import EditBoardDirectors from '../components/about/board-directors/EditBoardDirectors';
import parse from 'html-react-parser';
import DeleteBoardDirectors from '../components/about/board-directors/DeleteBoardDirectors';

const BoardDirectors = () => {
  const { setItems } = useBreadcrumbActions();
  const { token } = useUser();

  useEffect(() => {
    setItems([
      {
        title: 'Dashboard',
        href: '/',
      },
      {
        title: 'Board Directors',
      },
    ]);
  });

  const columns: ColumnsType<BoardDirectors> = [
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
      title: 'Position',
      dataIndex: 'position',
      key: 'position',
    },
    {
      title: 'Specialties',
      dataIndex: 'specialties',
      key: 'specialties',
    },
    {
      title: 'Achievements',
      dataIndex: 'achievements',
      key: 'achievements',
      render: (values) => (
        <div className="ck-content  m-auto">{parse(values)}</div>
      ),
    },
    {
      key: 'action',
      render: (_, record) => (
        <div className="flex justify-center items-center">
          <EditBoardDirectors data={record} />
          <DeleteBoardDirectors data={record} />
        </div>
      ),
    },
  ];

  const { isLoading, error, data } = useQuery({
    queryKey: ['news-events'],
    queryFn: () => getBoardDirectors(token),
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
          <h2>Board of Directors</h2>
          <AddBoardDirectors />
        </div>
      }
    >
      <Table columns={columns} dataSource={data} />
    </Card>
  );
};

export default BoardDirectors;
