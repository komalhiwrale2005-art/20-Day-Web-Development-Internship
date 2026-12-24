// Address information
export interface Address {
  city: string;
}

// Company information
export interface Company {
  name: string;
}

// User API response structure
export interface User {
  id: number;
  name: string;
  email: string;
  address: Address;
  company: Company;
}

// API status types
export type ApiStatus = "loading" | "success" | "error" | "empty";