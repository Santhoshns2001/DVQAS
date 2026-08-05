import type { UserRole } from "./auth.types";

export type UserStatus = "active" | "invited" | "suspended";

export interface ManagedUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  plant: string;
  status: UserStatus;
  lastActive: string; // ISO date
  auditsCompleted: number;
}

export interface UserFormValues {
  id?: string;
  fullName: string;
  email: string;
  role: UserRole;
  plant: string;
  status: UserStatus;
}
