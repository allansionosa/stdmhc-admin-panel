import { Dropdown, MenuProps } from 'antd';
import ChangePassword from './ChangePassword';
import ChangeEmailAddress from './ChangeEmailAddress';
import { MdSettings } from 'react-icons/md';

interface ActionsProps {
  data: PatientsDetails;
}

const Actions = ({ data }: ActionsProps) => {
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

export default Actions;
