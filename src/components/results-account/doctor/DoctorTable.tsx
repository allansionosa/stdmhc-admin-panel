import { useEffect, useState } from 'react';
import { useUser } from '../../../store/store';
import Table, { ColumnsType } from 'antd/es/table';
import { useQuery } from '@tanstack/react-query';
import { getDoctorsDetails } from '../../../api';
import { Skeleton } from 'antd';
import SearchFilter from '../../SearchFilter';
import Action from './Action';

const DoctorTable = () => {
  const [filteredDoctorData, setFilteredDoctorData] =
    useState<DoctorDetails[]>();
  const { token } = useUser();

  const columns: ColumnsType<DoctorDetails> = [
    {
      dataIndex: 'actions',
      key: 'actions',
      width: 1,
      render: (_, record) => {
        if (record.is_verify) return <Action data={record} />;
        return null;
      },
    },
    {
      title: 'Doctor Code',
      dataIndex: 'doctor_code',
      key: 'doctor_code',
    },
    {
      title: 'Doctor Name',
      key: 'doctorName',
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
    {
      title: 'Email Verified',
      dataIndex: 'is_verify',
      key: 'emailVerified',
      render: (value) => {
        if (value) return 'Yes';
        return 'No';
      },
    },
  ];

  const { isLoading, error, data } = useQuery({
    queryKey: ['doctors'],
    queryFn: () => getDoctorsDetails(token),
    enabled: !!token,
    select: (data) => data.map((item) => ({ key: item.id, ...item })),
  });

  useEffect(() => {
    setFilteredDoctorData(data);
  }, [data]);

  if (isLoading) return <Skeleton active />;
  if (error) return <p>{`"An error has occured: " ${error}`}</p>;

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toLowerCase();

    const newFilteredData = data?.filter((item) => {
      const fullName = `${item.fname} ${item.mname || ''} ${
        item.lname
      }`.toLowerCase();
      return fullName.includes(value);
    });

    setFilteredDoctorData(newFilteredData);
  };

  return (
    <div>
      <SearchFilter
        onSearch={handleSearch}
        placeHolder="Search for Doctor's Name"
      />
      <Table columns={columns} dataSource={filteredDoctorData} />
    </div>
  );
};

export default DoctorTable;
