import { axiosClient } from "./axiosClient";
import type {
  ForgotPasswordPayload,
  LoginPayload,
  LoginResponse,
  ResetPasswordPayload,
} from "@/types/auth.types";

const USE_MOCK = import.meta.env.VITE_USE_MOCK_API !== "false";

function delay<T>(value: T, ms = 700): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export const authApi = {
  async login(payload: LoginPayload): Promise<LoginResponse> {
    if (USE_MOCK) {
      if (!payload.email || payload.password.length < 4) {
        return Promise.reject({
          response: { data: { message: "Invalid email or password." } },
        });
      }
      return delay({
        user: {
          id: "usr_1001",
          fullName: "Ananya Rao",
          email: payload.email,
          role: "quality_manager",
          plant: "Plant 3 – Chassis & Trim",
        },
        accessToken: "mock-access-token." + Date.now(),
        refreshToken: "mock-refresh-token." + Date.now(),
      });
    }
    const { data } = await axiosClient.post<LoginResponse>("/auth/login", payload);
    return data;
  },

  async forgotPassword(payload: ForgotPasswordPayload): Promise<{ message: string }> {
    if (USE_MOCK) {
      return delay({
        message: `If an account exists for ${payload.email}, a reset link has been sent.`,
      });
    }
    const { data } = await axiosClient.post("/auth/forgot-password", payload);
    return data;
  },

  async resetPassword(payload: ResetPasswordPayload): Promise<{ message: string }> {
    if (USE_MOCK) {
      return delay({ message: "Password reset successfully." });
    }
    const { data } = await axiosClient.post("/auth/reset-password", payload);
    return data;
  },

  async logout(): Promise<void> {
    if (USE_MOCK) return delay(undefined, 150);
    await axiosClient.post("/auth/logout");
  },
};
