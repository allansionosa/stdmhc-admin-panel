import { useEffect } from 'react';
import { useBreadcrumbActions, useUser } from '../store/store';
import { useQuery } from '@tanstack/react-query';
import { getInstitution } from '../api';
import { Card, Descriptions, DescriptionsProps, Image, Skeleton } from 'antd';
import InstitutionModalForm from '../components/institution/institutionModalForm';

const Institution = () => {
  const { setItems } = useBreadcrumbActions();
  const { token } = useUser();

  useEffect(() => {
    setItems([
      {
        title: 'Dashboard',
        href: '/',
      },
      {
        title: 'Institution',
      },
    ]);
  });

  const { isLoading, error, data } = useQuery({
    queryKey: ['institution'],
    queryFn: () => getInstitution(token),
    enabled: !!token,
  });

  if (isLoading) return <Skeleton active />;
  if (error) return <p>{`An error has occurred: ${error.message}`}</p>;

  const items: DescriptionsProps['items'] = [
    {
      key: '1',
      label: 'Logo',
      children: <Image src={data?.logo} width={250} />,
    },
    {
      key: '2',
      label: 'White Logo',
      children: (
        <div className="bg-slate-100 p-2  ">
          <Image src={data?.logo_white} width={250} />
        </div>
      ),
    },
    {
      key: '3',
      label: 'Address',
      children: data?.address,
      span: 2,
    },
    {
      key: '4',
      label: 'Address Link',
      children: data?.address_link,
      span: 2,
    },
    {
      key: '5',
      label: 'Facebook',
      children: data?.facebook,
    },
    {
      key: '6',
      label: 'Instagram',
      children: data?.instagram,
    },
    {
      key: '7',
      label: 'General Information',
      children: data?.email_general_info,
    },
    {
      key: '8',
      label: 'Careers',
      children: data?.email_careers,
    },
    {
      key: '9',
      label: 'Appointment',
      children: data?.email_appointment,
    },
    {
      key: '10',
      label: 'Contact Number',
      children: data?.contact_no,
    },

    {
      key: '11',
      label: 'Clinic Schedule Day',
      children: data?.clinic_schedule_day,
    },
    {
      key: '12',
      label: 'Clinic Schedule Time',
      children: data?.clinic_schedule_time,
    },
  ];
  return (
    <Card
      title={
        <div className="flex items-center justify-between">
          <h2>Instituions</h2>
          <InstitutionModalForm data={data} />
        </div>
      }
    >
      <Descriptions
        labelStyle={{
          color: 'black',
        }}
        bordered
        items={items}
        column={2}
      />
    </Card>
  );
};

export default Institution;
