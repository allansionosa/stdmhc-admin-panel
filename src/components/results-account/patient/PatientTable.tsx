import { useQuery } from '@tanstack/react-query';
import Table, { ColumnsType } from 'antd/es/table';
import { getPatientsDetails } from '../../../api';
import { useUser } from '../../../store/store';
import { useEffect, useState } from 'react';
import { Skeleton } from 'antd';
import SearchFilter from '../../SearchFilter';
import Actions from './Actions';

const PatientTable = () => {
  const { token } = useUser();
  const [filteredPatientData, setFilteredPatientData] =
    useState<PatientsDetails[]>();

  const columns: ColumnsType<PatientsDetails> = [
    {
      dataIndex: 'actions',
      key: 'actions',
      width: 1,
      render: (_, record) => {
        if (record.patient_no) return <Actions data={record} />;
        return null;
      },
    },
    {
      title: 'Patient Number',
      dataIndex: 'patient_no',
      key: 'patient_no',
    },
    {
      title: 'Patient Name',
      key: 'patientName',
      render: (_, record) => (
        <span>{`${record.fname} ${record.mname} ${record.lname}`}</span>
      ),
      sorter: (a, b) =>
        a.lname.toLowerCase() < b.lname.toLowerCase() ? 1 : -1,
      defaultSortOrder: 'descend',
    },
    {
      title: 'Email Address',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Contact Number',
      dataIndex: 'contact_no',
      key: 'contact_no',
    },
  ];

  const { isLoading, error, data } = useQuery({
    queryKey: ['patients'],
    queryFn: () => getPatientsDetails(token),
    enabled: !!token,
    select: (data) =>
      data.map((item) => ({
        key: item.id,
        ...item,
      })),
  });

  useEffect(() => {
    setFilteredPatientData(data);
  }, [data]);

  if (isLoading) return <Skeleton active />;
  if (error) return <p>{` An error has occurred: ${error}`}</p>;

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toLowerCase();

    const newFilteredData = data?.filter((item) => {
      const fullName = `${item.fname} ${item.mname || ''} ${
        item.lname
      }`.toLowerCase();
      return fullName.includes(value);
    });

    setFilteredPatientData(newFilteredData);
  };

  return (
    <div>
      <SearchFilter onSearch={handleSearch} placeHolder="Search Patient name" />
      <Table columns={columns} dataSource={filteredPatientData} />
    </div>
  );
};

export default PatientTable;
