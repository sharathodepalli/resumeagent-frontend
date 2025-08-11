// API Response Types
export interface OptimizeResumeRequest {
  resume_file: File;
  job_description: string;
  user_id?: string;
  options?: {
    include_keywords?: boolean;
    ats_optimization?: boolean;
    preserve_formatting?: boolean;
  };
}

export interface OptimizeResumeResponse {
  workflow_id: string;
  status: "processing" | "completed" | "failed";
  message: string;
  estimated_time: number;
  progress: {
    current_step: string;
    completed_steps: string[];
    total_steps: number;
  };
}

export interface WorkflowStatus {
  id: string;
  status: "processing" | "completed" | "failed";
  progress_percentage: number;
  current_agent: string;
  steps_completed: WorkflowStep[];
  filename?: string; // Added to match actual backend response
  job_description?: string; // Added to match actual backend response
  optimization_level?: string; // Added to match actual backend response
  results?: {
    optimized_resume_url: string;
    keyword_analysis: KeywordAnalysis;
    ats_score: {
      original: number;
      optimized: number;
      improvement: number;
    };
    processing_time: number;
  };
  error_message?: string;
}

export interface WorkflowStep {
  agent_name: string;
  step_name: string;
  status: "pending" | "processing" | "completed" | "failed";
  started_at?: string;
  completed_at?: string;
  output?: any;
}

export interface KeywordAnalysis {
  extracted_keywords: {
    technical_skills: string[];
    soft_skills: string[];
    industry_terms: string[];
  };
  integration_report: {
    successfully_added: KeywordPlacement[];
    partially_added: KeywordPlacement[];
    not_added: KeywordFailure[];
  };
  keyword_score: number;
}

export interface KeywordPlacement {
  keyword: string;
  location: string; // "summary", "skills", "experience_1", etc.
  context: string; // How it was integrated
  confidence: number; // 0-1 confidence score
}

export interface KeywordFailure {
  keyword: string;
  reason: string;
  suggestion?: string;
}

export interface WorkflowSummary {
  id: string;
  created_at: string;
  status: string;
  job_title?: string;
  company?: string;
  ats_score_improvement?: number;
  keywords_added?: number;
}

export interface UserWorkflows {
  workflows: WorkflowSummary[];
  total_count: number;
  pagination: {
    page: number;
    per_page: number;
    total_pages: number;
  };
}

export interface HealthStatus {
  status: "healthy" | "degraded" | "unhealthy";
  timestamp: string;
  version: string;
  database: "connected" | "disconnected";
  ai_agents: "ready" | "not_ready";
}

export interface SystemStatus {
  uptime: number;
  active_workflows: number;
  total_resumes_processed: number;
  average_processing_time: number;
  ai_agents: {
    [agent_name: string]: {
      status: "active" | "inactive";
      queue_length: number;
      average_response_time: number;
    };
  };
  database: {
    connection_status: "connected" | "disconnected";
    total_users: number;
    total_workflows: number;
  };
}
