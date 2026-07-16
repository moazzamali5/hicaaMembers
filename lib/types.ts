export interface Member {
  id?: string; // Firebase uses string IDs
  card_no: string;
  name: string;
  contact: string;
  type: string;
  level: string;
  discount: number;
  birthday?: string;
  gender?: string;
  issued_store: string;
  mobile_number?: string;
  address?: string;
  remark?: string;
  per_use_card: string;
  allow_credit: boolean;
  lunar_birthday?: string;
  expiry_date?: string;
  email?: string;
  salesperson?: string;
  profile_image?: string;
  password_hash?: string;
  created_at?: string;
  updated_at?: string;
}

export interface MemberFormData {
  card_no: string;
  name: string;
  contact: string;
  type: string;
  level: string;
  discount: number;
  birthday?: string;
  gender?: string;
  issued_store: string;
  mobile_number?: string;
  address?: string;
  remark?: string;
  per_use_card: string;
  allow_credit: boolean;
  lunar_birthday?: string;
  expiry_date?: string;
  email?: string;
  salesperson?: string;
  profile_image?: string;
}

export interface AdminFilters {
  dateFrom?: string;
  dateTo?: string;
  search?: string;
  searchType?: 'name' | 'contact' | 'card_no';
}
