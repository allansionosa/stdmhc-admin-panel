import { useEffect } from 'react';
import { useBreadcrumbActions, useUser } from '../store/store';
import Table, { ColumnsType } from 'antd/es/table';
import { Card, Skeleton } from 'antd';
import { useQuery } from '@tanstack/react-query';
import { getBranches } from '../api';
import AddBranches from '../components/branches/AddBranches';
import EditBranches from '../components/branches/EditBranches';
import DeleteBranches from '../components/branches/DeleteBranches';

const Branches = () => {
  const { setItems } = useBreadcrumbActions();
  const { token } = useUser();
  useEffect(() => {
    setItems([
      {
        title: 'Dashboard',
        href: '/',
      },
      {
        title: 'Branches',
      },
    ]);
  });

  const columns: ColumnsType<Branches> = [
    {
      title: 'Branch',
      dataIndex: 'branch',
      key: 'branch',
    },
    {
      title: 'Address',
      dataIndex: 'address',
      key: 'address',
    },
    {
      key: 'action',
      render: (_, record) => (
        <div className="flex justify-center items-center">
          <EditBranches data={record} />
          <DeleteBranches data={record} />
        </div>
      ),
    },
  ];

  const { isLoading, error, data } = useQuery({
    queryKey: ['branch'],
    queryFn: () => getBranches(token),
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
        <div className="flex items-center justify-between">
          <h2>Branches</h2>
          <AddBranches />
        </div>
      }
    >
      <Table columns={columns} dataSource={data} />
    </Card>
  );
};

export default Branches;
