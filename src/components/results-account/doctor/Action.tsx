import { Dropdown, MenuProps } from 'antd';
import ChangePassword from './ChangePassword';
import { MdSettings } from 'react-icons/md';
import ChangeEmailAddress from './ChangeEmailAddress';

interface ActionProps {
  data: DoctorDetails;
}
const Action = ({ data }: ActionProps) => {
  const items: MenuProps['items'] = [
    {
      key: '1',
      label: <ChangePassword data={data} />,
    },
    {
      key: '2',
      label: <ChangeEmailAddress data={data} />,
    },
  ];
  return (
    <Dropdown menu={{ items }} trigger={['click']}>
      <a className="text-base" onClick={(e) => e.preventDefault()}>
        <MdSettings />
      </a>
    </Dropdown>
  );
};

export default Action;
