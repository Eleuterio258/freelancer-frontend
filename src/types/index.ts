// ============================================================
// Enums
// ============================================================
export type AccountType = 'INDIVIDUAL' | 'ADMIN' | 'FREELANCER' | 'COMPANY';
export type AccountStatus = 'ACTIVE' | 'INACTIVE' | 'BLOCKED';

// ============================================================
// API Response wrappers (legacy compatibility)
// ============================================================
export interface ApiResponse<T = any> {
  object?: T;
  content?: T;
  mensagem?: string;
  result?: any;
  HttpStatus?: any;
  accessToken?: string;
}

// ============================================================
// Auth / User (aligned with backend UserDto + AuthPayload)
// ============================================================
export interface UserDto {
  id: number;
  email: string;
  userName: string | null;
  accountType: AccountType;
  status: AccountStatus;
  firebaseTokens?: string[];
}

export interface AuthPayload {
  token: string;
  user: UserDto;
}

// Legacy alias for gradual migration
export interface User {
  id?: number;
  email?: string;
  accessToken?: string;
  tokenType?: string;
  roles?: string[];
  tipoDeConta?: string;
  accountType?: AccountType;
  userName?: string | null;
  status?: AccountStatus;
  user?: {
    id?: any;
    nickName?: string;
    nome?: string;
    apelido?: string;
    foto?: string;
    contacto?: string;
    genero?: string;
    dataNascimento?: string;
    nacionalidade?: string;
    description?: string;
    skills?: Skill[];
  };
}

// ============================================================
// Profiles (aligned with backend DTOs)
// ============================================================
export interface CompanyDto {
  id: number;
  userId: number;
  nomeEmpresa: string;
  contactoEmpresa: string;
  enderecoEmpresa: string;
  youtubeVideoLink: string | null;
  nuit: string | null;
}

export interface FreelancerDto {
  id: number;
  userId: number;
  firstName: string;
  middleName: string | null;
  lastName: string;
  birthDate: string | null;
  gender: string | null;
  contact: string | null;
  address: string | null;
  summary: string | null;
  areaActuacao: string | null;
  youtubeVideoLink: string | null;
}

export interface IndividualDto {
  id: number;
  userId: number;
  firstName: string;
  middleName: string | null;
  lastName: string;
  birthDate: string | null;
  gender: string | null;
  contact: string | null;
  address: string | null;
  summary: string | null;
  status: string | null;
  updatedOn: string | null;
}

export interface CompanyProfileInput {
  nomeEmpresa: string;
  contactoEmpresa: string;
  enderecoEmpresa: string;
  youtubeVideoLink?: string;
  nuit?: string;
}

export interface FreelancerProfileInput {
  firstName: string;
  middleName?: string;
  lastName: string;
  birthDate?: string;
  gender?: string;
  contact?: string;
  address?: string;
  summary?: string;
  areaActuacao?: string;
  youtubeVideoLink?: string;
}

export interface IndividualProfileInput {
  firstName: string;
  middleName?: string;
  lastName: string;
  birthDate?: string;
  gender?: string;
  contact?: string;
  address?: string;
  summary?: string;
  status?: string;
}

// ============================================================
// Category / SubCategory
// ============================================================
export interface CategoryDto {
  id: number;
  name: string;
  description: string | null;
  createdOn: string | null;
  updatedOn: string | null;
  imageUrls: string[] | null;
}

export interface SubCategoryDto {
  id: number;
  name: string;
  description: string | null;
  categoryId: number;
  createdAt: string | null;
  updatedAt: string | null;
  imageUrls: string[] | null;
}

export interface SubCategory {
  id: any;
  Date?: string;
  name: string;
  description?: string;
  imgPath?: string;
  categoryId?: number;
}

export interface Category {
  id: any;
  date?: string;
  name: string;
  description?: string;
  imgPath?: string;
  price?: number;
  subCategory?: SubCategory[];
  service?: Service[];
}

// ============================================================
// Service
// ============================================================
export interface ServiceDto {
  id: number;
  name: string;
  description: string | null;
  viewsCount: number | null;
  price: number | null;
  categoryId: number | null;
  subcategoryId: number | null;
  creatorId: number | null;
  visibility: string | null;
  imageUrls: string[] | null;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface CreateServiceInput {
  name: string;
  description?: string;
  price?: number;
  categoryId?: number;
  subcategoryId?: number;
  visibility?: string;
  imageUrls?: string[];
}

export interface UpdateServiceInput {
  id: number;
  name: string;
  description?: string;
  price?: number;
  categoryId?: number;
  subcategoryId?: number;
  visibility?: string;
  imageUrls?: string[];
}

export interface ImageUrl {
  id?: any;
  path?: string;
  url?: string;
}

export interface Rate {
  id?: any;
  nrEstrela?: number;
  userId?: any;
}

export interface Comment {
  id?: any;
  description?: string;
  createdAt?: string;
  user?: User;
  commentedItemId?: any;
}

export interface Service {
  id: any;
  name: string;
  description?: string;
  breveDes?: string;
  price?: number;
  nrview?: number;
  updatedOn?: string;
  pdfPortifolio?: string;
  imageUrl?: ImageUrl[];
  imageUrls?: string[];
  comments?: Comment[];
  rates?: Rate[];
  subCategory?: SubCategory;
  categoryId?: number;
  subcategoryId?: number;
  creatorId?: number;
  owner?: User;
}

export interface PaginaServico {
  content: Service[];
  totalPages: number;
  totalElements: number;
  number: number;
  size: number;
}

// ============================================================
// Contest
// ============================================================
export interface ContestDto {
  id: number;
  userId: number;
  createdAt: string | null;
  description: string | null;
  status: boolean;
  finalDate: string | null;
  name: string;
  prize: number | null;
  updatedAt: string | null;
  categoryId: number | null;
  notified: boolean;
  imageUrls: string[] | null;
}

export interface CreateContestInput {
  description?: string;
  status?: boolean;
  finalDate?: string;
  name: string;
  prize?: number;
  categoryId?: number;
  notified?: boolean;
  imageUrls?: string[];
}

export interface UpdateContestInput {
  id: number;
  description?: string;
  status?: boolean;
  finalDate?: string;
  name: string;
  prize?: number;
  categoryId?: number;
  notified?: boolean;
  imageUrls?: string[];
}

export interface ContestSheetDto {
  id: number;
  contestId: number;
  selectedServiceId: number | null;
  finalDate: string | null;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface CreateContestSheetInput {
  contestId: number;
  selectedServiceId?: number;
  finalDate?: string;
}

export interface Concurso {
  id: any;
  nome?: string;
  descricao?: string;
  preco?: number;
  prazo?: string;
  estado?: string;
  categoria?: string;
  foto?: string;
  ficheiro?: string;
  owner?: User;
  createdAt?: string;
  name?: string;
  description?: string;
  prize?: number;
  finalDate?: string;
  status?: boolean;
  categoryId?: number;
  imageUrls?: string[];
}

export interface FichaConcurso {
  id?: any;
  concurso?: Concurso;
  user?: User;
  proposta?: string;
  aprovado?: boolean;
}

// ============================================================
// Post / Forum
// ============================================================
export interface PostDto {
  id: number;
  categoria: string | null;
  titulo: string | null;
  content: string | null;
  views: number | null;
  createdBy: number | null;
  createdOn: string | null;
  updatedOn: string | null;
}

export interface CreatePostInput {
  categoria?: string;
  titulo: string;
  content: string;
}

export interface UpdatePostInput {
  id: number;
  categoria?: string;
  titulo: string;
  content: string;
}

export interface PostCommentDto {
  id: number;
  postId: number;
  userId: number;
  content: string | null;
  parentCommentId: number | null;
  createdOn: string | null;
  updatedOn: string | null;
}

export interface AddPostCommentInput {
  postId: number;
  content: string;
  parentCommentId?: number;
}

export interface UpdatePostCommentInput {
  id: number;
  content: string;
}

export interface ForumPost {
  id: any;
  titulo?: string;
  content?: string;
  categoria?: string;
  createdBy?: string | number;
  createdAt?: string;
  comments?: Comment[];
}

// ============================================================
// Chat
// ============================================================
export interface ChatDto {
  id: number;
  userSenderId: number;
  userReceiverId: number;
  lastMessage: MessageDto | null;
  createdOn: string | null;
  updatedOn: string | null;
}

export interface MessageDto {
  id: number;
  chatId: number;
  senderId: number;
  senderName: string | null;
  recipientId: number;
  recipientName: string | null;
  content: string | null;
  readStatus: boolean;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface CreateChatInput {
  targetUserId: number;
}

export interface SendMessageInput {
  chatId: number;
  content: string;
}

export interface ChatMessage {
  id?: any;
  message?: string;
  messageto?: string;
  messagefrom?: string;
  to?: string;
  timestamp?: string;
  lido?: boolean;
  content?: string;
  senderId?: number;
  senderName?: string;
  recipientId?: number;
  recipientName?: string;
  readStatus?: boolean;
  createdAt?: string;
}

export interface MessageModel {
  id?: any;
  content?: string;
  sender?: string;
  idItem?: string;
  lido?: boolean;
}

// ============================================================
// Skill
// ============================================================
export interface SkillDto {
  id: number;
  skillName: string;
}

export interface CreateSkillInput {
  skillName: string;
}

export interface UpdateSkillInput {
  id: number;
  skillName: string;
}

export interface Skill {
  id?: any;
  name?: string;
  skillName?: string;
}

// ============================================================
// Ad
// ============================================================
export interface AdDto {
  id: number;
  creationDate: string | null;
  adLocation: string | null;
  validity: string | null;
  isVisible: boolean;
  createdAt: string | null;
  updatedAt: string | null;
  companyIds: number[] | null;
  imageUrls: string[] | null;
}

export interface CreateAdInput {
  companyId?: number;
  creationDate?: string;
  adLocation?: string;
  validity?: string;
  isVisible?: boolean;
  imageUrls?: string[];
}

export interface UpdateAdInput {
  adId: number;
  creationDate?: string;
  adLocation?: string;
  validity?: string;
  isVisible?: boolean;
  imageUrls?: string[];
}

export interface Publicidade {
  id?: any;
  foto1?: string;
  foto2?: string;
  link?: string;
  titulo?: string;
  imageUrls?: string[];
}

// ============================================================
// Document
// ============================================================
export interface DocumentDto {
  id: number;
  userId: number;
  documentType: string | null;
  categoryId: number | null;
  status: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  files: DocumentFileDto[] | null;
}

export interface DocumentFileDto {
  id: number;
  documentId: number;
  fileName: string | null;
  filePath: string | null;
  fileHash: string | null;
  status: string | null;
  uploadedAt: string | null;
}

export interface CreateDocumentInput {
  documentType?: string;
  categoryId?: number;
}

export interface AddDocumentFileInput {
  documentId: number;
  fileName: string;
  filePath: string;
  fileHash: string;
}

// ============================================================
// Course / Lecture (legacy — backend does not support)
// ============================================================
export interface CourseOrLecture {
  id: any;
  name: string;
  speaker?: string;
  description?: string;
  link?: string;
  program?: string;
  course?: boolean;
  price?: number;
  nrview?: number;
  duracao?: string;
  publico?: string;
  tipo?: string;
  imageUrl?: ImageUrl[];
}

// ============================================================
// Notification (legacy — backend does not support)
// ============================================================
export interface Notificacao {
  id: any;
  remetent?: string;
  content?: string;
  serviceid?: any;
  lido?: boolean;
  createdAt?: string;
}

// ============================================================
// Tags (legacy — backend does not support)
// ============================================================
export interface Tag {
  id?: any;
  palavraChave: string;
}

// ============================================================
// Page (Pagination)
// ============================================================
export interface Page<T = any> {
  content: T[];
  totalPages: number;
  totalElements: number;
  number: number;
  size: number;
}

// ============================================================
// Auth Inputs
// ============================================================
export interface LoginInput {
  email: string;
  password: string;
  firebaseToken?: string;
}

export interface RegisterInput {
  email: string;
  password: string;
  accountType: AccountType;
  status?: AccountStatus;
}

export interface ChangePasswordInput {
  currentPassword: string;
  newPassword: string;
}

export interface PasswordResetRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
}

export interface FirebaseTokenRequest {
  firebaseToken: string;
}
