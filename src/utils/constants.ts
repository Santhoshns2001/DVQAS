export const STORAGE_KEYS = {
  accessToken: "vqa_access_token",
  refreshToken: "vqa_refresh_token",
  user: "vqa_user",
} as const;

export const ROUTES = {
  login: "/login",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",
  dashboard: "/dashboard",
  users: "/users",
  audits: "/audits",
} as const;

export const ROLE_LABELS: Record<string, string> = {
  admin: "Administrator",
  quality_manager: "Quality Manager",
  auditor: "Auditor",
  viewer: "Viewer",
};
