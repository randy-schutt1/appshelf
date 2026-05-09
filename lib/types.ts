export type PrivacyStatus = "private" | "unlisted" | "shared";
export type DeploymentStatus = "draft" | "deploying" | "live" | "failed" | null;

export type App = {
  id: string;
  user_id: string;
  name: string;
  slug: string;
  description: string | null;
  icon_url: string | null;
  app_url: string | null;
  category: string | null;
  privacy_status: PrivacyStatus;
  github_repo_url: string | null;
  github_branch: string | null;
  vercel_project_id: string | null;
  deployment_status: DeploymentStatus;
  pwa_theme_color: string;
  pwa_background_color: string;
  pwa_display: string;
  archived_at: string | null;
  created_at: string;
  updated_at: string;
};

export type Profile = {
  id: string;
  email: string;
  name: string | null;
  avatar_url: string | null;
  created_at: string;
};
