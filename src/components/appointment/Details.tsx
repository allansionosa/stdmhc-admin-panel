import { Button, Descriptions, Modal, Typography, Divider } from 'antd';
import dayjs from 'dayjs';
import { useState } from 'react';

interface DetailsProps {
  data: Appointments;
}

const DATE_FORMAT = 'MM/DD/YYYY, h:mm A';

const Details = ({ data }: DetailsProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const name = (
    <Typography.Text
      style={{ color: '#003459', fontWeight: 600, fontSize: 20 }}
    >
      {`${data.fname} ${data.mname ? data.mname : ''} ${data.lname}`}
    </Typography.Text>
  );

  const handleOpen = () => setIsOpen(true);
  const handleCancel = () => setIsOpen(false);

  return (
    <div>
      <Button size="small" type="primary" onClick={handleOpen}>
        View Details
      </Button>
      <Modal
        title={
          <Typography.Title level={4} style={{ margin: 0 }}>
            Appointment for: {name}
          </Typography.Title>
        }
        open={isOpen}
        onCancel={handleCancel}
        footer={null}
        width={700}
      >
        <Typography.Title level={5} style={{ marginBottom: 10 }}>
          Basic Information
        </Typography.Title>
        <Descriptions
          bordered
          labelStyle={{
            color: '#595959',
            fontWeight: 500,
            background: '#fafafa',
          }}
          contentStyle={{
            background: '#ffffff',
            color: '#262626',
          }}
          column={1}
        >
          <Descriptions.Item label="Birthdate">
            {dayjs(data.birth_date).format('DD/MM/YYYY')}
          </Descriptions.Item>
          <Descriptions.Item label="Gender">{data.gender}</Descriptions.Item>
          <Descriptions.Item label="Contact Number">
            {data.contact_no}
          </Descriptions.Item>
          <Descriptions.Item label="Email Address">
            {data.email}
          </Descriptions.Item>
        </Descriptions>

        <Divider />

        <Typography.Title level={5} style={{ marginBottom: 10 }}>
          Appointment Details
        </Typography.Title>
        <Descriptions
          bordered
          labelStyle={{
            color: '#595959',
            fontWeight: 500,
            background: '#fafafa',
          }}
          contentStyle={{
            background: '#ffffff',
            color: '#262626',
          }}
          column={1}
        >
          <Descriptions.Item label="Services">
            {data.service_package ? data.service_package : '-'}
          </Descriptions.Item>
          <Descriptions.Item label="Doctor's Request">
            {data.doctors_request || 'None'}
          </Descriptions.Item>
          <Descriptions.Item label="Date Received">
            {dayjs(data.date_created).format(DATE_FORMAT)}
          </Descriptions.Item>
          <Descriptions.Item label="Preferred Date">
            {dayjs(data.preferred_date).format(DATE_FORMAT)}
          </Descriptions.Item>
        </Descriptions>

        <Divider />

        <Typography.Title level={5} style={{ marginBottom: 10 }}>
          Branch Details
        </Typography.Title>
        <Descriptions
          bordered
          labelStyle={{
            color: '#595959',
            fontWeight: 500,
            background: '#fafafa',
          }}
          contentStyle={{
            background: '#ffffff',
            color: '#262626',
          }}
          column={1}
        >
          <Descriptions.Item label="Branch">{data.branch}</Descriptions.Item>
        </Descriptions>
      </Modal>
    </div>
  );
};

export default Details;
