export interface User {
  id: string;
  email: string;
  name: string;
  created_at: string;
  preferences: UserPreferences;
  usage_stats: {
    resumes_optimized: number;
    keywords_added: number;
    avg_ats_improvement: number;
  };
}

export interface UserPreferences {
  default_format: "pdf" | "docx";
  notification_settings: boolean;
}

export interface CreateUserRequest {
  email: string;
  name: string;
  preferences?: UserPreferences;
}
