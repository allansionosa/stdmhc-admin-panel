import Table, { ColumnsType } from 'antd/es/table';
import { useUser } from '../store/store';
import { useQuery } from '@tanstack/react-query';
import { getFaqs } from '../api';
import { Card, Skeleton } from 'antd';
import AddFaqs from '../components/home/AddFaqs';
import EditFaqs from '../components/home/EditFaqs';
import DeleteFaqs from '../components/home/DeleteFaqs';

const Faqs = () => {
  const { token } = useUser();

  const columns: ColumnsType<FAQS> = [
    {
      title: 'Question',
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
        <div className="flex justify-end">
          <EditFaqs data={record} />
          <DeleteFaqs data={record} />
        </div>
      ),
    },
  ];

  const { isLoading, error, data } = useQuery({
    queryKey: ['faqs'],
    queryFn: () => getFaqs(token),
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
          Faqs
          <AddFaqs />
        </div>
      }
    >
      <Table columns={columns} dataSource={data} />
    </Card>
  );
};

export default Faqs;
