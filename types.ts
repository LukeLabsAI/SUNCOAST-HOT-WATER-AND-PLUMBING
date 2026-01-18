
export interface Review {
  name: string;
  rating: number;
  time: string;
  comment: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface QuoteFormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}
