// src/types/clients.ts
export type Client = {
  id: string;
  clientName: string;
  contactPerson?: string | null;
  email?: string | null;
  phone?: string | null;
  address?: string | null;
  city?: string | null;
  country?: string | null;
  industry?: string | null;
  clientNTN?: string | null;
  clientGST?: string | null;
  sitePerson?: string | null;
  siteAddress?: string | null;
  sitePersonContact?: string | null;
  createdAt?: string;
  updatedAt?: string;
};
