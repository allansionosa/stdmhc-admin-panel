import { useEffect } from 'react';
import { useBreadcrumbActions, useUser } from '../store/store';
import Table, { ColumnsType } from 'antd/es/table';
import { useQuery } from '@tanstack/react-query';
import { getBrochures } from '../api';
import { Card, Skeleton, Tooltip } from 'antd';
import AddBrochure from '../components/services/brochure/AddBrochure';
import EditBrochure from '../components/services/brochure/EditBrochure';
import { MdOutlinePreview } from 'react-icons/md';
import DelBrochures from '../components/services/brochure/DelBrochures';

const Brochures = () => {
  const { setItems } = useBreadcrumbActions();
  const { token } = useUser();

  useEffect(() => {
    setItems([
      { title: 'Dashboard', href: '/' },
      { title: 'Services' },
      { title: 'Brochures' },
    ]);
  }, [setItems]);

  const columns: ColumnsType<Brochures> = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Brochure',
      dataIndex: 'brochure',
      key: 'brochure',
      render: (brochure: string) => (
        console.log(brochure),
        (
          <iframe
            src={brochure}
            width="100%"
            height="500px"
            title="PDF Viewer"
            style={{ border: 'none' }}
          />
        )
      ),
    },
    {
      key: 'actions',
      render: (_: Brochures, record: Brochures) => (
        <div className="flex items-center justify-end ">
          <Tooltip title="View Full Brochure">
            <a href={record.brochure} target="_blank" rel="noopener noreferrer">
              <MdOutlinePreview className="text-2xl mb-1" />
            </a>
          </Tooltip>
          <EditBrochure data={record} />
          <DelBrochures data={record} />
        </div>
      ),
    },
  ];

  const { isLoading, error, data } = useQuery({
    queryKey: ['brochures'],
    queryFn: () => getBrochures(token),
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
          <h2>Brochures</h2>
          <AddBrochure />
        </div>
      }
    >
      <Table columns={columns} dataSource={data} />
    </Card>
  );
};

export default Brochures;
