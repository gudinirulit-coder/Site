export interface AdminService {
  id: number;
  title: string;
  price: string;
  is_active: boolean;
  sort_order: number;
  updated_at: string;
}

export interface SelectedServicePayload {
  id: number;
  title: string;
  price: string;
}

export interface LeadSubmissionPayload {
  application: {
    name: string;
    phone: string;
    email: string;
    budget: string;
    preferred_contact_method: string;
    comments: string | null;
    selected_services: SelectedServicePayload[];
  };
  behavior: {
    metrics: Record<string, unknown>;
  };
}
