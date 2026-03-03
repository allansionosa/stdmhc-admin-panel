import { Menu, MenuProps } from 'antd';
import { useEffect, useState } from 'react';
import { AiOutlineBranches, AiOutlineHome } from 'react-icons/ai';
import { BiNews } from 'react-icons/bi';
import { HiOutlineWrenchScrewdriver } from 'react-icons/hi2';
import {
  MdCalendarMonth,
  MdInfoOutline,
  MdOutlineAddHomeWork,
  MdOutlineDashboard,
  MdOutlineHealthAndSafety,
  MdOutlineMedicalServices,
  MdOutlinePolicy,
} from 'react-icons/md';
import { FaUserDoctor } from 'react-icons/fa6';
import { Link, useLocation } from 'react-router-dom';
import { useUser } from '../../store/store';
import { GoPeople } from 'react-icons/go';

type MenuItem = Required<MenuProps>['items'][number];

const hasKey = (item: MenuItem): item is MenuItem & { key: React.Key } => {
  if (!item) return false;
  return 'key' in item && item.key !== undefined;
};

const hasChildren = (
  item: MenuItem
): item is MenuItem & { children: MenuItem[] } => {
  if (!item) return false;
  return 'children' in item && Array.isArray(item.children);
};

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[],
  type?: 'group'
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
    type,
  } as MenuItem;
}

const items: MenuProps['items'] = [
  getItem(<Link to="/">Dashboard</Link>, '/', <MdOutlineDashboard />),
  getItem(<Link to="/home">Home</Link>, '/home', <AiOutlineHome />),
  getItem(
    <Link to="/branches">Branches</Link>,
    '/branches',
    <AiOutlineBranches />
  ),
  getItem('About', 'About', <MdInfoOutline />, [
    getItem(<Link to="/about/about-us">About Us</Link>, '/about/about-us'),
    getItem(
      <Link to="/about/board-directors">Board Directors</Link>,
      '/about/board-directors'
    ),
    getItem(
      <Link to="/about/company-profile">Company Profile</Link>,
      '/about/company-profile'
    ),
    getItem(
      <Link to="/about/mission-vision">Mission & Vision</Link>,
      '/about/mission-vision'
    ),
    getItem(
      <Link to="/about/facilities">Facilities</Link>,
      '/about/facilities'
    ),
    getItem(<Link to="/about/banner">Banner</Link>, '/about/banner'),
    getItem(
      <Link to="/about/core-values">Core Values</Link>,
      '/about/core-values'
    ),
  ]),
  getItem(<Link to="/hmo">Hmo</Link>, '/hmo', <MdOutlineHealthAndSafety />),
  getItem(
    <Link to="/careers">Careers</Link>,
    '/careers',
    <MdOutlineAddHomeWork />
  ),
  getItem(<Link to="/doctors">Doctors</Link>, '/doctors', <FaUserDoctor />),
  getItem('Services', 'Services', <MdOutlineMedicalServices />, [
    getItem(
      <Link to="/services/hospital-services">Hospital Services</Link>,
      '/services/hospital-services'
    ),
    getItem(
      <Link to="/services/diagnostic-imaging">Diagnostic Imaging</Link>,
      '/services/diagnostic-imaging'
    ),
    getItem(
      <Link to="/services/wellness-package">Wellness Package</Link>,
      '/services/wellness-package'
    ),
    getItem(
      <Link to="/services/laboratory-package">Laboratory Package</Link>,
      '/services/laboratory-package'
    ),
    getItem(
      <Link to="/services/testimonials">Testimonials</Link>,
      '/services/testimonials'
    ),
    getItem(
      <Link to="/services/brochures">Brochures</Link>,
      '/services/brochures'
    ),
    getItem(
      <Link to="/services/service-list">Service List</Link>,
      '/services/service-list'
    ),
    getItem(<Link to="/services/banner">Banner</Link>, '/services/banner'),
    getItem(
      <Link to="/services/doctors-schedule">Doctor&apos;s Schedule</Link>,
      '/services/doctors-schedule'
    ),
  ]),
  getItem(
    <Link to="/news-events">News & Events</Link>,
    '/news-events',
    <BiNews />
  ),
  getItem(
    <Link to="/appointment">Appointment</Link>,
    '/appointment',
    <MdCalendarMonth />
  ),
  getItem(
    <Link to="/results-account">Results Account</Link>,
    '/results-account',
    <GoPeople />
  ),
  getItem(
    <Link to="/institution">Institution</Link>,
    '/institution',
    <HiOutlineWrenchScrewdriver />
  ),
  getItem(
    <Link to="/terms-privacy">Terms & Conditions, Privacy Policy</Link>,
    '/terms-privacy',
    <MdOutlinePolicy />
  ),
];

const roleBasedAccess: Record<string, string[]> = {
  master: [
    '/',
    '/home',
    '/branches',
    '/about/about-us',
    '/about/board-directors',
    '/about/company-profile',
    '/about/mission-vision',
    '/about/facilities',
    '/about/banner',
    '/about/core-values',
    '/hmo',
    '/careers',
    '/doctors',
    '/services/hospital-services',
    '/services/diagnostic-imaging',
    '/services/wellness-package',
    '/services/laboratory-package',
    '/services/testimonials',
    '/services/brochures',
    '/services/service-list',
    '/services/banner',
    '/services/doctors-schedule',
    '/news-events',
    '/appointment',
    '/institution',
    '/terms-privacy',
    '/results-account',
  ],
  admin: [
    '/home',
    '/branches',
    '/about/about-us',
    '/about/board-directors',
    '/about/company-profile',
    '/about/mission-vision',
    '/about/facilities',
    '/about/banner',
    '/about/core-values',
    '/hmo',
    '/careers',
    '/doctors',
    '/services/hospital-services',
    '/services/diagnostic-imaging',
    '/services/wellness-package',
    '/services/laboratory-package',
    '/services/testimonials',
    '/services/brochures',
    '/services/service-list',
    '/services/banner',
    '/services/doctors-schedule',
    '/news-events',
    '/institution',
    '/terms-privacy',
    '/results-account',
  ],
  admin_appointment: ['/', '/appointment'],
  marketing: [
    '/home',
    '/branches',
    '/about/about-us',
    '/about/mission-vision',
    '/about/facilities',
    '/about/banner',
    '/about/core-values',
    '/services/hospital-services',
    '/services/diagnostic-imaging',
    '/services/wellness-package',
    '/services/laboratory-package',
    '/services/testimonials',
    '/services/brochures',
    '/services/service-list',
    '/services/banner',
    '/news-events',
  ],
};

const Menuitems = () => {
  const location = useLocation();
  const { role } = useUser();
  const [currentKey, setCurrentKey] = useState(() => {
    return localStorage.getItem('currentKey') || location.pathname;
  });

  useEffect(() => {
    localStorage.setItem('currentKey', currentKey);
  }, [currentKey]);

  useEffect(() => {
    if (location.pathname !== currentKey) {
      setCurrentKey(location.pathname);
    }
  }, [location, currentKey]);

  const accessibleItems = items.filter((rawItem): rawItem is MenuItem => {
    const item = rawItem as MenuItem;
    if (!item) return false;

    if (
      hasKey(item) &&
      role &&
      roleBasedAccess[role]?.includes(item.key.toString())
    ) {
      return true;
    }

    if (hasChildren(item)) {
      item.children = item.children.filter(
        (child) =>
          hasKey(child) &&
          role &&
          roleBasedAccess[role]?.includes(child.key.toString())
      );
      return item.children.length > 0;
    }

    return false;
  });

  return (
    <Menu
      theme="dark"
      mode="inline"
      defaultSelectedKeys={[currentKey]}
      items={accessibleItems}
      onSelect={(info) => setCurrentKey(info.key)}
    />
  );
};

export default Menuitems;
