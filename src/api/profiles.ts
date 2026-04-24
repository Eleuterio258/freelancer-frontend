import api from './axios';
import type {
  CompanyDto,
  FreelancerDto,
  IndividualDto,
  CompanyProfileInput,
  FreelancerProfileInput,
  IndividualProfileInput,
} from '../types';

export const profilesApi = {
  // Company
  getCompanyProfile: () =>
    api.get<CompanyDto>('api/company/profile'),

  updateCompanyProfile: (data: CompanyProfileInput) =>
    api.put<CompanyDto>('api/company/profile', data),

  // Freelancer
  getFreelancerProfile: () =>
    api.get<FreelancerDto>('api/freelancer/profile'),

  updateFreelancerProfile: (data: FreelancerProfileInput) =>
    api.put<FreelancerDto>('api/freelancer/profile', data),

  // Individual
  getIndividualProfile: () =>
    api.get<IndividualDto>('api/individual/profile'),

  updateIndividualProfile: (data: IndividualProfileInput) =>
    api.put<IndividualDto>('api/individual/profile', data),
};
