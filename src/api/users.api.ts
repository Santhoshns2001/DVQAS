import { axiosClient } from "./axiosClient";
import type { ManagedUser, UserFormValues } from "@/types/user.types";

const USE_MOCK = import.meta.env.VITE_USE_MOCK_API !== "false";

function delay<T>(value: T, ms = 500): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

let mockUsers: ManagedUser[] = [
  {
    id: "usr_1001",
    fullName: "Ananya Rao",
    email: "ananya.rao@vqa-motors.com",
    role: "quality_manager",
    plant: "Plant 3 – Chassis & Trim",
    status: "active",
    lastActive: "2026-08-04T07:12:00Z",
    auditsCompleted: 482,
  },
  {
    id: "usr_1002",
    fullName: "Karthik Iyer",
    email: "karthik.iyer@vqa-motors.com",
    role: "auditor",
    plant: "Plant 1 – Body Shop",
    status: "active",
    lastActive: "2026-08-04T06:50:00Z",
    auditsCompleted: 903,
  },
  {
    id: "usr_1003",
    fullName: "Meera Nair",
    email: "meera.nair@vqa-motors.com",
    role: "auditor",
    plant: "Plant 2 – Paint Shop",
    status: "invited",
    lastActive: "2026-07-29T11:00:00Z",
    auditsCompleted: 0,
  },
  {
    id: "usr_1004",
    fullName: "Rohan Deshmukh",
    email: "rohan.deshmukh@vqa-motors.com",
    role: "admin",
    plant: "HQ – Quality Systems",
    status: "active",
    lastActive: "2026-08-03T18:22:00Z",
    auditsCompleted: 12,
  },
  {
    id: "usr_1005",
    fullName: "Priya Menon",
    email: "priya.menon@vqa-motors.com",
    role: "viewer",
    plant: "Plant 3 – Chassis & Trim",
    status: "suspended",
    lastActive: "2026-06-11T09:05:00Z",
    auditsCompleted: 56,
  },
];

export const usersApi = {
  async list(): Promise<ManagedUser[]> {
    if (USE_MOCK) return delay([...mockUsers]);
    const { data } = await axiosClient.get<ManagedUser[]>("/users");
    return data;
  },

  async create(values: UserFormValues): Promise<ManagedUser> {
    if (USE_MOCK) {
      const newUser: ManagedUser = {
        id: `usr_${Math.floor(Math.random() * 9000 + 1000)}`,
        fullName: values.fullName,
        email: values.email,
        role: values.role,
        plant: values.plant,
        status: values.status,
        lastActive: new Date().toISOString(),
        auditsCompleted: 0,
      };
      mockUsers = [newUser, ...mockUsers];
      return delay(newUser);
    }
    const { data } = await axiosClient.post<ManagedUser>("/users", values);
    return data;
  },

  async update(values: UserFormValues): Promise<ManagedUser> {
    if (USE_MOCK) {
      mockUsers = mockUsers.map((u) =>
        u.id === values.id ? { ...u, ...values } : u
      );
      const updated = mockUsers.find((u) => u.id === values.id)!;
      return delay(updated);
    }
    const { data } = await axiosClient.put<ManagedUser>(`/users/${values.id}`, values);
    return data;
  },

  async remove(id: string): Promise<void> {
    if (USE_MOCK) {
      mockUsers = mockUsers.filter((u) => u.id !== id);
      return delay(undefined);
    }
    await axiosClient.delete(`/users/${id}`);
  },
};
