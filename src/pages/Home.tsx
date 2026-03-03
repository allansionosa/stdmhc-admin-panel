import { useEffect } from 'react';
import { useBreadcrumbActions } from '../store/store';
import HomeBanner from '../components/home/HomeBanner';
import Faqs from './Faqs';

const Home = () => {
  const { setItems } = useBreadcrumbActions();

  useEffect(() => {
    setItems([
      {
        title: 'Dashboard',
        href: '/',
      },
      {
        title: 'Home',
      },
    ]);
  }, []);
  return (
    <div className="grid gap-2">
      <HomeBanner />
      <Faqs />
    </div>
  );
};

export default Home;
