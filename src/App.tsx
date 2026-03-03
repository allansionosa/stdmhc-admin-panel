import { Route, Routes } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import AboutMissionVision from './pages/AboutMissionVision';
import AboutFacilities from './pages/AboutFacilities';
import Hmo from './pages/Hmo';
import ServiceDiagnostic from './pages/ServiceDiagnostic';
import Authentication from './components/Authentication';
import Login from './components/Login';
import Administrator from './pages/Administrator';
import Authorization from './components/Authorization';
import Careers from './pages/Careers';
import NewsEvents from './pages/NewsEvents';
import Appointments from './pages/Appointments';
import TermsPrivacy from './pages/TermsPrivacy';
import Institution from './pages/Institution';
import WellnessPackage from './pages/WellnessPackage';
import LaboratoryPackage from './pages/LaboratoryPackage';
import Testimonials from './pages/Testimonials';
import AuthorizationAdminAppointment from './components/AuthorizationAdminAppointment';
import AuthorizationAdmin from './components/AuthorizationAdmin';
import AuthorizationMarketing from './components/AuthorizationMarketing';
import Brochures from './pages/Brochures';
import Branches from './pages/Branches';
import ResultsAcc from './pages/ResultsAcc';
import ServiceList from './pages/ServiceList';
import AboutBanner from './pages/AboutBanner';
import AboutCoreValues from './pages/AboutCoreValues';
import Servicebanner from './pages/Servicebanner';
import DoctorsSchedule from './pages/ServiceDoctors';
import AboutCompanyProfile from './pages/AboutCompanyProfile';
import HospitalServices from './pages/HospitalServices';
import BoardDirectors from './pages/BoardDirectors';
import Doctors from './pages/Doctors';

function App() {
  return (
    <Routes>
      <Route element={<Authentication />}>
        <Route element={<AppLayout />}>
          <Route element={<AuthorizationAdminAppointment />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/appointment" element={<Appointments />} />
          </Route>
          <Route element={<AuthorizationAdmin />}>
            <Route path="/hmo" element={<Hmo />} />
            <Route path="/results-account" element={<ResultsAcc />} />
            <Route path="/institution" element={<Institution />} />
            <Route path="/terms-privacy" element={<TermsPrivacy />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route
              path="/services/doctors-schedule"
              element={<DoctorsSchedule />}
            />
          </Route>
          <Route element={<AuthorizationMarketing />}>
            <Route path="/home" element={<Home />} />
            <Route path="/branches" element={<Branches />} />
            <Route path="/about/about-us" element={<AboutUs />} />
            <Route path="/about/board-directors" element={<BoardDirectors />} />
            <Route
              path="/about/company-profile"
              element={<AboutCompanyProfile />}
            />
            <Route
              path="/about/mission-vision"
              element={<AboutMissionVision />}
            />
            <Route path="/about/facilities" element={<AboutFacilities />} />
            <Route path="/about/banner" element={<AboutBanner />} />
            <Route path="/about/core-values" element={<AboutCoreValues />} />
            <Route
              path="/services/hospital-services"
              element={<HospitalServices />}
            />
            <Route
              path="/services/diagnostic-imaging"
              element={<ServiceDiagnostic />}
            />
            <Route
              path="/services/wellness-package"
              element={<WellnessPackage />}
            />
            <Route
              path="/services/laboratory-package"
              element={<LaboratoryPackage />}
            />
            <Route path="/services/testimonials" element={<Testimonials />} />
            <Route path="/services/brochures" element={<Brochures />} />
            <Route path="/services/service-list" element={<ServiceList />} />
            <Route path="/services/banner" element={<Servicebanner />} />

            <Route path="/news-events" element={<NewsEvents />} />
            <Route path="/appointment" element={<Appointments />} />
          </Route>
          <Route element={<Authorization />}>
            <Route path="/administrators" element={<Administrator />} />
          </Route>
        </Route>
      </Route>
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default App;
