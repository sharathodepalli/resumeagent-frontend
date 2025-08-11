export interface WorkflowProgress {
  step: "upload" | "job_description" | "processing" | "results";
  stepNumber: number;
  totalSteps: number;
  isLoading: boolean;
  error?: string;
}

export interface FileUploadState {
  file: File | null;
  isUploading: boolean;
  uploadProgress: number;
  error?: string;
}

export interface JobDescriptionState {
  content: string;
  keywords: string[];
  isAnalyzing: boolean;
  error?: string;
}
