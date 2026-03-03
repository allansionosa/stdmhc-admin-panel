import axios from 'axios';

const api = axios.create({
  baseURL: `${import.meta.env.VITE_BASE_URL}/admin/`,
  headers: {
    'Content-Type': 'application/json',
  },
});

const authorizedConfig = (token: string) => {
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const uploadImage = async (
  file: FormData,
  path: string,
  token: string
): Promise<string> => {
  return await api
    .post(`${path}/upload`, file, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Accept: '*/*',
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => res.data);
};

export const getHomeBanner = async (token: string): Promise<HomeBanner[]> => {
  return await api
    .get('home/banner', authorizedConfig(token))
    .then((res) => res.data);
};

export const editBannerPosition = async (
  payload: BannerPosition[],
  token: string
): Promise<string> => {
  return await api
    .post('home/banner/position', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const addHomeBanner = async (
  payload: AddHomeBanner,
  token: string
): Promise<string> => {
  return await api
    .post('home/banner', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const editHomeBanner = async (
  payload: EditHomeBanner,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .put(`home/banner/${id}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const deleteHomeBanner = async (
  payload: DeleteHomeBanner,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .delete(`home/banner/${id}`, {
      data: payload,
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => res.data);
};

export const getAboutUs = async (token: string): Promise<AboutUs> => {
  return await api
    .get('about/about-us', authorizedConfig(token))
    .then((res) => res.data);
};

export const editAboutUs = async (
  payload: EditAboutUs,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .put(`about/about-us/${id}`, null, {
      ...authorizedConfig(token),
      params: {
        description: payload.description,
        updatedBy: payload.updatedBy,
      },
    })
    .then((res) => res.data);
};

export const getCompanyProfile = async (
  token: string
): Promise<CompanyProfile> => {
  return await api
    .get('about/company-profile', authorizedConfig(token))
    .then((res) => res.data);
};

export const editCompanyProfile = async (
  payload: EditCompanyProfile,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .put(`about/company-profile/${id}`, null, {
      ...authorizedConfig(token),
      params: {
        description: payload.description,
        updatedBy: payload.updatedBy,
      },
    })
    .then((res) => res.data);
};
export const getMissionVision = async (
  token: string
): Promise<MissionVision> => {
  return await api
    .get('about/mission-vision', authorizedConfig(token))
    .then((res) => res.data);
};

export const editMissionVision = async (
  payload: EditMissionVision,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .put(`about/mission-vision/${id}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const getAboutFacilities = async (
  token: string
): Promise<AboutFacilities[]> => {
  return await api
    .get('about/facilities', authorizedConfig(token))
    .then((res) => res.data);
};

export const addAboutFacilities = async (
  payload: AddAboutFacilities,
  token: string
): Promise<string> => {
  return await api
    .post('about/facilities', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const editAboutFacilities = async (
  payload: EditAboutFacilities,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .put(`about/facilities/${id}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const delAboutFacilities = async (
  payload: Delete,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .delete(`about/facilities/${id}`, {
      data: payload,
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => res.data);
};

export const getHmo = async (token: string): Promise<HMO[]> => {
  return await api
    .get('about/hmo', authorizedConfig(token))
    .then((res) => res.data);
};
export const addHmo = async (
  payload: AddHmo,
  token: string
): Promise<string> => {
  return await api
    .post('about/hmo', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const editHmo = async (
  payload: EditHmo,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .put(`about/hmo/${id}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const delHmo = async (
  payload: DeleteHmo,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .delete(`about/hmo/${id}`, {
      data: payload,
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => res.data);
};

export const getDiagnosticImaging = async (
  token: string
): Promise<DiagnosticImaging[]> => {
  return await api
    .get('services/diagnostic', authorizedConfig(token))
    .then((res) => res.data);
};

export const addDiagnosticImaging = async (
  payload: AddDiagnosticImaging,
  token: string
): Promise<string> => {
  return await api
    .post('services/diagnostic', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const editDiagnosticImaging = async (
  payload: EditDiagnosticImaging,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .put(`services/diagnostic/${id}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const delDiagnosticImaging = async (
  payload: Delete,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .delete(`services/diagnostic/${id}`, {
      data: payload,
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => res.data);
};

export const getAdministrator = async (
  token: string
): Promise<Administrators[]> => {
  return await api
    .get('users', authorizedConfig(token))
    .then((res) => res.data);
};

export const changePassword = async (
  payload: Password,
  userName: string,
  token: string
): Promise<string> => {
  return await api
    .post(`user/${userName}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};
export const editAdministrator = async (
  payload: Values,
  id: string,
  token: string
): Promise<string> => {
  return await api
    .post(`override-password/${id}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};
export const addAdministrator = async (
  payload: AddAdministrators,
  token: string
): Promise<string> => {
  return await api
    .post('register', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const deleteAdministrator = async (
  id: string,
  token: string
): Promise<string> => {
  return await api
    .delete(`user/${id}`, authorizedConfig(token))
    .then((res) => res.data);
};

export const getCareers = async (token: string): Promise<Careers[]> => {
  return await api
    .get('careers', authorizedConfig(token))
    .then((res) => res.data);
};

export const addCareers = async (
  payload: UpsertCareers,
  token: string
): Promise<string> => {
  return await api
    .post('careers', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const editCareerStatus = async (
  payload: boolean,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .patch(`careers/status/${id}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const editCareers = async (
  payload: UpsertCareers,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .put(`careers/${id}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const delCareers = async (
  id: number,
  token: string
): Promise<string> => {
  return await api
    .delete(`careers/${id}`, authorizedConfig(token))
    .then((res) => res.data);
};

export const getNewsEvents = async (token: string): Promise<NewsEvents[]> => {
  return await api
    .get('news-events', authorizedConfig(token))
    .then((res) => res.data);
};

export const addNewsEvents = async (
  payload: AddNewsEvents,
  token: string
): Promise<string> => {
  return await api
    .post('news-events', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const editNewsEvents = async (
  payload: EditNewsEvents,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .put(`news-events/${id}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const delNewsEvents = async (
  payload: DeleteNews,
  id: number,
  token: string
): Promise<string> => {
  return await api.delete(`news-events/${id}`, {
    data: payload,
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const getAllApointment = async (
  token: string
): Promise<Appointments[]> => {
  return await api
    .get('appointment', authorizedConfig(token))
    .then((res) => res.data);
};

export const getChartAppointments = async (
  token: string
): Promise<ChartAppointments[]> => {
  return await api
    .get('chart-appointment', authorizedConfig(token))
    .then((res) => res.data);
};

export const getAppointmentStatus = async (
  token: string
): Promise<AppointmentStatus> => {
  return await api
    .get('appointment-status', authorizedConfig(token))
    .then((res) => res.data);
};

export const editAppointmentStatus = async (
  payload: AppointmentStatus,
  token: string
) => {
  return await api
    .patch('appointment-status', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const getTermsPrivacy = async (token: string): Promise<TermsPrivacy> => {
  return await api
    .get('terms-privacy', authorizedConfig(token))
    .then((res) => res.data);
};

export const updateTerms = async (
  payload: UpdateTerms,
  token: string
): Promise<string> => {
  return await api
    .patch('terms', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const updatePrivacy = async (
  payload: UpdatePrivacy,
  token: string
): Promise<string> => {
  return await api
    .patch('privacy', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const getInstitution = async (token: string): Promise<Institution> => {
  return await api
    .get('institution', authorizedConfig(token))
    .then((res) => res.data);
};

export const editInstitution = async (
  payload: EditInstitution,
  token: string
): Promise<string> => {
  return await api
    .put('institution', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const getWellnessPackage = async (
  token: string
): Promise<WellnessPackages[]> => {
  return await api
    .get('services/wellness-package', authorizedConfig(token))
    .then((res) => res.data);
};

export const addWellnessPackage = async (
  payload: AddWellnessPackages,
  token: string
): Promise<string> => {
  return await api
    .post('services/wellness-package', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const editWellnessPackage = async (
  payload: EditWellnessPackages,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .put(`services/wellness-package/${id}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const delWellnessPackage = async (
  payload: Delete,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .delete(`services/wellness-package/${id}`, {
      data: payload,
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => res.data);
};

export const getLaboratoryPackages = async (
  token: string
): Promise<LaboratoryPackages[]> => {
  return await api
    .get('services/laboratory-package', authorizedConfig(token))
    .then((res) => res.data);
};

export const addLaboratoryPackages = async (
  payload: UpsertLaboratory,
  token: string
): Promise<string> => {
  return await api
    .post('services/laboratory-package', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const editLaboratoryPackage = async (
  payload: UpsertLaboratory,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .put(`services/laboratory-package/${id}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const delLaboratoryPackage = async (
  id: number,
  token: string
): Promise<string> => {
  return await api
    .delete(`services/laboratory-package/${id}`, authorizedConfig(token))
    .then((res) => res.data);
};

export const getTestimonials = async (
  token: string
): Promise<Testimonials[]> => {
  return await api
    .get('services/testimonials', authorizedConfig(token))
    .then((res) => res.data);
};

export const addTestimonials = async (
  payload: UpsertTestimonials,
  token: string
): Promise<string> => {
  return await api
    .post('services/testimonials', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const editTestimonials = async (
  payload: UpsertTestimonials,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .put(`services/testimonials/${id}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const delTestimonials = async (
  id: number,
  token: string
): Promise<string> => {
  return await api
    .delete(`services/testimonials/${id}`, authorizedConfig(token))
    .then((res) => res.data);
};

export const getBrochures = async (token: string): Promise<Brochures[]> => {
  return await api
    .get('services/brochures', authorizedConfig(token))
    .then((res) => res.data);
};

export const addBrochures = async (
  payload: AddBrochures,
  token: string
): Promise<string> => {
  return await api
    .post('services/brochures', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const editBrochures = async (
  payload: EditBrochures,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .put(`services/brochures/${id}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const delBrochures = async (
  payload: DelBrochures,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .delete(`services/brochures/${id}`, {
      data: payload,
      ...authorizedConfig(token),
    })
    .then((res) => res.data);
};
export const getBranches = async (token: string): Promise<Branches[]> => {
  return await api
    .get('branches', authorizedConfig(token))
    .then((res) => res.data);
};

export const addBranches = async (
  payload: UpsertBranches,
  token: string
): Promise<string> => {
  return await api
    .post('branches', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const editBranches = async (
  payload: UpsertBranches,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .put(`branches/${id}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const deleteBranches = async (
  id: number,
  token: string
): Promise<string> => {
  return await api
    .delete(`branches/${id}`, authorizedConfig(token))
    .then((res) => res.data);
};

export const getPatientsDetails = async (
  token: string
): Promise<PatientsDetails[]> => {
  return await api
    .get('results/patients', authorizedConfig(token))
    .then((res) => res.data);
};

export const getDoctorsDetails = async (
  token: string
): Promise<DoctorDetails[]> => {
  return await api
    .get('results/doctors', authorizedConfig(token))
    .then((res) => res.data);
};

export const overrideDoctorPassword = async (
  payload: ResultAccPassword,
  token: string
): Promise<string> => {
  return await api
    .post(`results/doctor/override-password`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const changeDoctorEmail = async (
  payload: ResultAccPasswordEmail,
  token: string
): Promise<string> => {
  return await api
    .post(`results/doctor/change-email`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const overridePatientPassword = async (
  payload: ResultAccPassword,
  token: string
): Promise<string> => {
  return await api
    .post(`results/patient/override-password`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const changePatientEmail = async (
  payload: ResultAccPasswordEmail,
  token: string
): Promise<string> => {
  return await api
    .post(`results/patient/change-email`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const getServiceList = async (token: string): Promise<ServiceList[]> => {
  return await api
    .get('services/service-list', authorizedConfig(token))
    .then((res) => res.data);
};

export const addServiceList = async (
  payload: AddServiceList,
  token: string
): Promise<string> => {
  return await api
    .post('services/service-list', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const editServiceList = async (
  payload: EditServiceList,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .put(`services/service-list/${id}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const delServiceList = async (
  payload: DelService,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .delete(`services/service-list/${id}`, {
      data: payload,
      ...authorizedConfig(token),
    })
    .then((res) => res.data);
};

export const getAboutBanner = async (token: string): Promise<AboutBanner> => {
  return await api
    .get('about-banner', authorizedConfig(token))
    .then((res) => res.data);
};

export const editAboutBanner = async (
  payload: EditAboutBanner,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .put(`about-banner/${id}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const getAboutCoreValues = async (
  token: string
): Promise<AboutCoreValues[]> => {
  return await api
    .get('core-values', authorizedConfig(token))
    .then((res) => res.data);
};

export const addAboutCoreValues = async (
  payload: AddAboutCoreValues,
  token: string
): Promise<string> => {
  return await api
    .post('core-values', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const editAboutCoreValues = async (
  payload: EditAboutCoreValues,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .put(`core-values/${id}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const delAboutCoreValues = async (
  payload: Delete,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .delete(`core-values/${id}`, {
      data: payload,
      ...authorizedConfig(token),
    })
    .then((res) => res.data);
};

export const getServiceBanner = async (
  token: string
): Promise<ServiceBanner> => {
  return await api
    .get('services/banner', authorizedConfig(token))
    .then((res) => res.data);
};

export const editServiceBanner = async (
  payload: EditServiceBanner,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .put(`services/banner/${id}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const getDoctorsSchedule = async (
  token: string
): Promise<DoctorsSchedule[]> => {
  return await api
    .get('services/doctors-schedule', authorizedConfig(token))
    .then((res) => res.data);
};

export const addDoctorsSchedule = async (
  payload: AddDoctorsSchedule,
  token: string
): Promise<string> => {
  return await api
    .post('services/doctors-schedule', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const editDoctorsSchedule = async (
  payload: EditDoctorsSchedule,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .put(`services/doctors-schedule/${id}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const delDoctorsSchedule = async (
  payload: Delete,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .delete(`services/doctors-schedule/${id}`, {
      data: payload,
      ...authorizedConfig(token),
    })
    .then((res) => res.data);
};

export const getHospitalServices = async (
  token: string
): Promise<HospitalServices[]> => {
  return await api
    .get('home/services', authorizedConfig(token))
    .then((res) => res.data);
};

export const addHospitalServices = async (
  payload: AddHospitalServices,
  token: string
): Promise<string> => {
  return await api
    .post('home/services', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const editHospitalServices = async (
  payload: EditHospitalServices,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .put(`home/services/${id}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const delHospitalServices = async (
  payload: DeleteHospitalServices,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .delete(`home/services/${id}`, {
      data: payload,
      ...authorizedConfig(token),
    })
    .then((res) => res.data);
};
export const getFaqs = async (token: string): Promise<FAQS[]> => {
  return await api.get('faqs', authorizedConfig(token)).then((res) => res.data);
};

export const addFaqs = async (
  payload: AddFAQS,
  token: string
): Promise<string> => {
  return await api
    .post('faqs', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const editFaqs = async (
  payload: EditFAQS,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .put(`faqs/${id}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const delFaqs = async (
  id: number,
  deletedBy: string,
  token: string
): Promise<string> => {
  return await api
    .delete(`faqs/${id}`, {
      ...authorizedConfig(token),
      params: { deletedBy },
    })
    .then((res) => res.data);
};

export const getBoardDirectors = async (
  token: string
): Promise<BoardDirectors[]> => {
  return await api
    .get('about/board-directors', authorizedConfig(token))
    .then((res) => res.data);
};

export const addBoardDirectors = async (
  payload: AddBoardDirectors,
  token: string
): Promise<string> => {
  return await api
    .post('about/board-directors', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const editBoardDirectors = async (
  payload: EditBoardDirectors,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .put(`about/board-directors/${id}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const delBoardDirectors = async (
  payload: DeleteBoardDirectors,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .delete(`about/board-directors/${id}`, {
      data: payload,
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => res.data);
};

export const getDoctors = async (token: string): Promise<Doctors[]> => {
  return await api
    .get('doctors', authorizedConfig(token))
    .then((res) => res.data);
};

export const addDoctors = async (
  payload: AddDoctors,
  token: string
): Promise<string> => {
  return await api
    .post('doctors', payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const editDoctors = async (
  payload: EditDoctors,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .put(`doctors/${id}`, payload, authorizedConfig(token))
    .then((res) => res.data);
};

export const delDoctors = async (
  payload: DelDoctors,
  id: number,
  token: string
): Promise<string> => {
  return await api
    .delete(`doctors/${id}`, {
      data: payload,
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => res.data);
};
