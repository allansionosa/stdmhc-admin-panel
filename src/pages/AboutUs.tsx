import { useEffect } from 'react';
import { useBreadcrumbActions, useUser } from '../store/store';
import { Card, Skeleton } from 'antd';
import { useQuery } from '@tanstack/react-query';
import { getAboutUs } from '../api';
import parse from 'html-react-parser';
import EditAboutUs from '../components/about/about-us/EditAboutUs';

const AboutUs = () => {
  const { setItems } = useBreadcrumbActions();
  const { token } = useUser();

  useEffect(() => {
    setItems([
      {
        title: 'Dashboard',
        href: '/',
      },
      {
        title: 'About Us',
      },
    ]);
  });

  const { isLoading, error, data } = useQuery({
    queryKey: ['about-us'],
    queryFn: () => getAboutUs(token),
    enabled: !!token,
  });

  if (isLoading) return <Skeleton active />;
  if (error) return <p>{`An error has occurred: ${error}`}</p>;

  const about = data ? data.description : '';
  return (
    <Card
      title={
        <div className="flex items-center justify-between">
          <h2>About Us</h2>
          <EditAboutUs data={data!} />
        </div>
      }
    >
      <div className="ck-content max-w-[1140px] m-auto">{parse(about)}</div>
    </Card>
  );
};

export default AboutUs;
