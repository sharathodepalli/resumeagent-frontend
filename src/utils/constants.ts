export const APP_NAME = "SmartResume Agent";
export const APP_DESCRIPTION = "AI-powered resume optimization with keyword tracking and ATS scoring";

export const MAX_FILE_SIZE = parseInt(process.env.NEXT_PUBLIC_MAX_FILE_SIZE || "10485760"); // 10MB
export const SUPPORTED_FILE_TYPES = ["pdf", "docx", "txt"];
export const ACCEPTED_MIME_TYPES = {
  "application/pdf": [".pdf"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
  "text/plain": [".txt"],
};

export const PROGRESS_STEPS = [
  { key: "upload", label: "Upload Resume", description: "Select and upload your resume file" },
  { key: "job_description", label: "Job Description", description: "Enter the target job description" },
  { key: "processing", label: "AI Processing", description: "AI is optimizing your resume" },
  { key: "results", label: "Results", description: "Review and download your optimized resume" },
];

export const KEYWORD_CATEGORIES = {
  technical_skills: { label: "Technical Skills", color: "blue", icon: "💻" },
  soft_skills: { label: "Soft Skills", color: "green", icon: "🤝" },
  industry_terms: { label: "Industry Terms", color: "purple", icon: "🏢" },
};

export const KEYWORD_STATUS_COLORS = {
  new: "#10b981",
  enhanced: "#f59e0b", 
  strategic: "#3b82f6",
  failed: "#ef4444",
};

export const API_POLLING_INTERVAL = 2000; // 2 seconds
export const TOAST_DURATION = 5000; // 5 seconds
