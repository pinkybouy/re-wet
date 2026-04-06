export interface Listing {
  id: string;
  created_at: string;
  expires_at: string;
  status: "active" | "sold" | "deleted";
  brand: string;
  thickness: string;
  condition: string;
  size: string;
  price: number;
  description: string | null;
  contact_email: string;
  contact_phone: string | null;
  location: string | null;
  management_token: string;
  images: string[] | null;
}

export interface ListingPublic {
  id: string;
  created_at: string;
  brand: string;
  thickness: string;
  condition: string;
  size: string;
  price: number;
  description: string | null;
  location: string | null;
  status: string;
  images: string[] | null;
}
