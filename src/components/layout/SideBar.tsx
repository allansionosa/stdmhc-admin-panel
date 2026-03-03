import { Layout } from 'antd';
import Menuitems from './Menuitems';

const { Sider } = Layout;
const SideBar = () => {
  return (
    <Sider
      style={{
        overflow: 'auto',
        height: '100vh',
        position: 'sticky',
        top: 0,
        left: 0,
        backgroundColor: '#003459',
        zIndex: 100,
      }}
    >
      <div className="bg-primary/10 p-5 rounded-b-3xl">
        <img src="/stdmhc_logo.png" alt="stdmhc-logo" className="w-full" />
      </div>
      <Menuitems />
    </Sider>
  );
};

export default SideBar;
