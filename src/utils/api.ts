import type { OptimizeResumeRequest, OptimizeResumeResponse, WorkflowStatus, UserWorkflows, HealthStatus, SystemStatus, CreateUserRequest, User } from "@/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8001";

class APIClient {
  private baseURL: string;

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    };

    // Remove Content-Type header for FormData
    if (options.body instanceof FormData) {
      delete (config.headers as Record<string, string>)["Content-Type"];
    }

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error);
      throw error;
    }
  }

  // Resume optimization
  async optimizeResume(file: File, jobDescription: string, options?: OptimizeResumeRequest["options"]): Promise<OptimizeResumeResponse> {
    const formData = new FormData();
    formData.append("resume_file", file);
    formData.append("job_description", jobDescription);
    
    if (options) {
      formData.append("options", JSON.stringify(options));
    }

    return this.request<OptimizeResumeResponse>("/api/optimize-resume", {
      method: "POST",
      body: formData,
    });
  }

  async getWorkflowStatus(workflowId: string): Promise<WorkflowStatus> {
    return this.request<WorkflowStatus>(`/api/workflows/${workflowId}`);
  }

  async downloadResult(workflowId: string): Promise<Blob> {
    const response = await fetch(`${this.baseURL}/api/workflows/${workflowId}/download`);
    if (!response.ok) {
      throw new Error(`Download failed: ${response.status} ${response.statusText}`);
    }
    return response.blob();
  }

  // User management
  async createUser(userData: CreateUserRequest): Promise<User> {
    return this.request<User>("/api/users", {
      method: "POST",
      body: JSON.stringify(userData),
    });
  }

  async getUserProfile(userId: string): Promise<User> {
    return this.request<User>(`/api/users/${userId}`);
  }

  async getUserWorkflows(userId: string, page = 1, perPage = 10): Promise<UserWorkflows> {
    return this.request<UserWorkflows>(`/api/workflows?user_id=${userId}&page=${page}&per_page=${perPage}`);
  }

  // System status
  async healthCheck(): Promise<HealthStatus> {
    return this.request<HealthStatus>("/health");
  }

  async getSystemStatus(): Promise<SystemStatus> {
    return this.request<SystemStatus>("/status");
  }
}

export const apiClient = new APIClient();
export default apiClient;
