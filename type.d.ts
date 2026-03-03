interface HomeBanner {
  id: number;
  image: string;
  // image_mobile: string;
  key: string;
  position: number;
  title: string;
  subTitle: string;
  addedBy: string;
  updatedBy: string;
}
interface BannerPosition {
  id: number;
  position: number;
}

interface AddHomeBanner {
  image: string;
  // image_mobile: string;
  title: string;
  subTitle: string;
  addedBy: string;
  position: number;
}

interface EditHomeBanner {
  image: string;
  prevImg: string | null;
  title: string;
  subTitle: string;
  updatedBy: string;
  // image_mobile: string;
  // prevImgMobile: string | null;
}

interface Delete {
  image: string;
}
interface DeleteHomeBanner {
  image: string;
  deletedBy: string;
  // image_mobile: string;
}

interface AboutUs {
  id: number;
  description: string;
  updatedBy: string;
}
interface EditAboutUs {
  description: string;
  updatedBy: string;
}
interface CompanyProfile {
  id: number;
  description: string;
  updatedBy: string;
}

interface EditCompanyProfile {
  description: string;
  updatedBy: string;
}

interface MissionVision {
  id: number;
  mission: string;
  vision: string;
}

interface EditMissionVision {
  mission: string;
  vision: string;
}

interface AboutFacilities {
  id: number;
  name: string;
  image: string;
}

interface AddAboutFacilities {
  name: string;
  image: string;
}

interface EditAboutFacilities {
  name: string;
  image: string;
  prevImg: string | null;
}

interface HMO {
  id: number;
  name: string;
  image: string;
}

interface AddHmo {
  name: string;
  image: string;
  addedBy: string;
}

interface EditHmo {
  name: string;
  image: string | null;
  prevImg: string | null;
  updatedBy: string;
}

interface DeleteHmo {
  image: string;
  deletedBy: string;
}
interface HospitalServices {
  id: number;
  image: string;
  title: string;
  description: string;
  addedBy: string;
  updatedBy: string;
}

interface AddHospitalServices {
  image: string;
  title: string;
  description: string;
  addedBy: string;
}

interface EditHospitalServices {
  image: string | null;
  prevImage: string | null;
  title: string;
  description: string;
  updatedBy: string;
}

interface DeleteHospitalServices {
  image: string;
}

interface DiagnosticImaging {
  id: number;
  name: string;
  description: string;
  image: string;
}

interface AddDiagnosticImaging {
  name: string;
  description: string;
  image: string;
}

interface EditDiagnosticImaging {
  name: string;
  description: string;
  image: string;
  prevImg: string | null;
}

interface Login {
  username: string;
  password: string;
}

interface AccessToken {
  username: string;
  role: string;
  token: string;
}

interface FormValueTypes {
  username: string;
  password: string;
}
interface Administrators {
  id: string;
  username: string;
  role: string;
}

interface Password {
  oldPassword: string;
  newPassword: string;
}
interface Values {
  newPass: string;
}

interface AddAdministrators {
  userName: string;
  password: string;
  role: string;
}

interface Careers {
  id: number;
  title: string;
  department: string;
  location: string;
  job_description: string;
  job_qualifications: string;
  slug: string;
  date_posted: Date;
  date_modified: Date;
  is_enabled: boolean;
}

interface UpsertCareers {
  title: string;
  department: string;
  location: string;
  job_description: string;
  job_qualifications: string;
  is_enabled: boolean;
}
interface CareerStatus {
  id: number;
  is_enabled: boolean;
}

interface NewsEvents {
  id: number;
  title: string;
  slug: string;
  description: string;
  date: Date;
  type: string;
  image: string;
  addedBy: string;
}

interface AddNewsEvents {
  title: string;
  description: string;
  type: string;
  image: string;
  addedBy: string;
}

interface EditNewsEvents {
  title: string;
  description: string;
  type: string;
  image: string | null;
  prevImage: string | null;
  updatedBy: string;
}
interface DeleteNews {
  image: string;
  deletedBy: string;
}

interface Appointments {
  id: number;
  fname: string;
  mname: string;
  lname: string;
  email: string;
  gender: string;
  birth_date: Date;
  contact_no: string;
  branch: string;
  service_package: string;
  preferred_date: Date;
  doctors_request: string;
  date_created: Date;
}

interface ChartAppointments {
  date: string;
  count: number;
  status: string;
}

interface AppointmentStatus {
  status: boolean;
  message: string;
}

interface TermsPrivacy {
  id: number;
  terms_and_conditions: string;
  privacy_policy: string;
  terms_last_modified: string;
  privacy_last_modified: string;
}
interface UpdateTerms {
  terms_and_conditions: string;
}
interface UpdatePrivacy {
  privacy_policy: string;
}

interface Institution {
  id: number;
  logo: string;
  logo_white: string;
  address: string;
  facebook: string;
  instagram: string;
  email_general_info: string;
  email_careers: string;
  email_appointment: string;
  contact_no: string;
  clinic_schedule_day: string;
  clinic_schedule_time: string;
  address_link: string;
}

interface EditInstitution {
  id: number;
  logo: string;
  logo_white: string;
  prevLogo: string | null;
  prevLogo_white: string | null;
  address: string;
  facebook: string;
  instagram: string;
  email_general_info: string;
  email_careers: string;
  email_appointment: string;
  contact_no: string;
  clinic_schedule_day: string;
  clinic_schedule_time: string;
  address_link: string;
}

interface WellnessPackages {
  id: number;
  title: string;
  description: string;
  image: string;
  preparation: string;
  price?: string;
}

interface AddWellnessPackages {
  title: string;
  description: string;
  image: string;
  preparation: string;
  price?: string;
}
interface EditWellnessPackages {
  title: string;
  description: string;
  image: string | null;
  preparation: string;
  prevImg: string | null;
  price?: string;
}

interface LaboratoryPackages {
  id: number;
  title: string;
  description: string;
}

interface UpsertLaboratory {
  title: string;
  description: string;
}

interface Testimonials {
  id: number;
  name: string;
  testimony: string;
}

interface UpsertTestimonials {
  name: string;
  testimony: string;
}

interface Brochures {
  id: number;
  title: string;
  brochure: string;
}
interface AddBrochures {
  title: string;
  brochure: string;
}

interface EditBrochures {
  title: string;
  brochure: string;
  prevBrochure: string | null;
}

interface DelBrochures {
  brochure: string;
}

interface Branches {
  id: number;
  branch: string;
  address: string;
}

interface UpsertBranches {
  branch: string;
  address: string;
}

interface PatientsDetails {
  id: string;
  fname: string;
  mname: string;
  lname: string;
  patient_no: string;
  email: string;
  contact_no: string;
  password: string;
}

interface DoctorDetails {
  id: string;
  fname: string;
  mname: string;
  lname: string;
  doctor_code: string;
  email: string;
  contact_no: string;
  password: string;
  is_verify: boolean;
}
interface ResultAccPassword {
  id: string;
  newPassword: string;
}

interface ResultAccPasswordEmail {
  id: string;
  email: string;
}

interface ServiceList {
  id: number;
  name: string;
  slug: string;
  img: string;
  branch: string[];
  hmo: string[];
}

interface AddServiceList {
  name: string;
  // slug: string;
  img: string;
  branch: string[];
  hmo: string[];
}

interface EditServiceList {
  name: string;
  // slug: string;
  img: string;
  branch: string[];
  hmo: string[];
  prevImg: string | null;
}

interface DelService {
  img: string;
}

interface AboutBanner {
  id: number;
  banner: string;
  banner_mobile: string;
}

interface EditAboutBanner {
  banner: string;
  banner_mobile: string;
  prevBanner: string | null;
  prevBanner_mobile: string | null;
}

interface AboutCoreValues {
  id: number;
  image: string;
  title: string;
  description: string;
}

interface AddAboutCoreValues {
  image: string;
  title: string;
  description: string;
}

interface EditAboutCoreValues {
  image: string;
  prevImage: string | null;
  title: string;
  description: string;
}

interface ServiceBanner {
  id: number;
  image: string;
  image_mobile: string;
}

interface EditServiceBanner {
  image: string;
  image_mobile: string;
  prevImage: string | null;
  prevImage_mobile: string | null;
}

interface DoctorsSchedule {
  id: number;
  name: string;
  schedule: string;
  image: string;
}
interface AddDoctorsSchedule {
  name: string;
  schedule: string;
  image: string;
}

interface EditDoctorsSchedule {
  name: string;
  schedule: string;
  image: string;
  prevImage: string | null;
}

interface FAQS {
  id: number;
  title: string;
  description: string;
  addedBy: string;
  updatedBy: string;
}

interface AddFAQS {
  title: string;
  description: string;
  addedBy: string;
}

interface EditFAQS {
  title: string;
  description: string;
  updatedBy: string;
}

interface DeleteHospitalServices {
  image: string;
  deletedBy: string;
}

interface BoardDirectors {
  id: number;
  name: string;
  title: string;
  position: string;
  specialties: string;
  achievements: string;
  addedBy: string;
  updatedBy: string;
  deletedBy: string;
  date: Date;
  image: string;
}

interface AddBoardDirectors {
  name: string;
  title: string;
  position: string;
  specialties: string;
  achievements: string;
  addedBy: string;
  image: string;
}

interface EditBoardDirectors {
  name: string;
  title: string;
  position: string;
  specialties: string;
  achievements: string;
  updatedBy: string;
  image: string | null;
  prevImg: string | null;
}

interface DeleteBoardDirectors {
  image: string;
  deletedBy: string;
}

interface Doctors {
  id: number;
  image: string;
  name: string;
  title: string;
  specialties: string;
  workDays: string;
  workHours: string;
  addedBy: string;
  updatedBy: string;
  deletedBy: string;
}

interface AddDoctors {
  image: string;
  name: string;
  title: string;
  specialties: string;
  workDays: string;
  workHours: string;
  addedBy: string;
}

interface EditDoctors {
  image: string;
  prevImg: string | null;
  name: string;
  title: string;
  specialties: string;
  workDays: string;
  workHours: string;
  updatedBy: string;
}

interface DelDoctors {
  image: string;
  deletedBy: string;
}
