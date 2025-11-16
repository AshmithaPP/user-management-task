export interface User {
  id: number;
  userName: string;
  userCode?: string;
  countries: string[];
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

export interface CountryOption {
  value: string;
  label: string;
  code: string;
}

export type ModalMode = 'create' | 'edit' | 'view';

export interface ToastState {
  message: string;
  type: 'success' | 'error' | 'warning';
  id: string;
}

export interface ApiError {
  message: string;
  status: number;
}

export interface ValidationErrors {
  userName?: string;
  countries?: string;
  userCode?: string;
}