import { useQuery } from '@tanstack/react-query';
import { useBreadcrumbActions, useUser } from '../store/store';
import { getCompanyProfile } from '../api';
import { Card, Skeleton } from 'antd';
import parse from 'html-react-parser';
import { useEffect } from 'react';
import EditCompanyProfile from '../components/about/company-profile/EditCompanyProfile';

const AboutCompanyProfile = () => {
  const { setItems } = useBreadcrumbActions();
  const { token } = useUser();

  useEffect(() => {
    setItems([
      {
        title: 'Dashboard',
        href: '/',
      },
      {
        title: 'Company Profile',
      },
    ]);
  });

  const { isLoading, error, data } = useQuery({
    queryKey: ['company-profile'],
    queryFn: () => getCompanyProfile(token),
    enabled: !!token,
  });

  if (isLoading) return <Skeleton active />;
  if (error) return <p>{`An error has occurred: ${error}`}</p>;

  const companyData =
    (data && typeof data.description === 'string' ? data.description : '') ??
    '';
  return (
    <Card
      title={
        <div className="flex items-center justify-between">
          <h2>Company Profile</h2>
          <EditCompanyProfile data={data!} />
        </div>
      }
    >
      <div className="ck-content max-w-[1140px] m-auto">
        {parse(companyData)}
      </div>
    </Card>
  );
};

export default AboutCompanyProfile;
