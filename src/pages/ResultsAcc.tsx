import { useEffect } from 'react';
import { useBreadcrumbActions } from '../store/store';
import { Card, Tabs, TabsProps } from 'antd';
import PatientTable from '../components/results-account/patient/PatientTable';
import DoctorTable from '../components/results-account/doctor/DoctorTable';

const items: TabsProps['items'] = [
  {
    key: 'patient',
    label: 'Patients',
    children: <PatientTable />,
  },
  {
    key: 'doctor',
    label: 'Doctors',
    children: <DoctorTable />,
  },
];
const ResultsAcc = () => {
  const { setItems } = useBreadcrumbActions();

  useEffect(() => {
    setItems([
      {
        title: 'Dashboard',
        href: '/',
      },
      {
        title: 'Results Accounts',
      },
    ]);
  }, [setItems]);
  return (
    <Card>
      <Tabs defaultActiveKey="1" items={items} type="card" />
    </Card>
  );
};

export default ResultsAcc;
