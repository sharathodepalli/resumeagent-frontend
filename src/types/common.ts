export type ButtonVariant = "primary" | "secondary" | "success" | "outline" | "error";
export type ButtonSize = "sm" | "md" | "lg";

export type BadgeVariant = "success" | "warning" | "error" | "info" | "primary";

export type CardVariant = "default" | "hover" | "bordered";

export type ProgressVariant = "primary" | "success" | "warning" | "error";

export interface ToastMessage {
  id: string;
  type: "success" | "error" | "warning" | "info";
  title: string;
  message?: string;
  duration?: number;
}

export interface LoadingState {
  isLoading: boolean;
  message?: string;
  progress?: number;
}
