import React from "react";

interface ProgressBarProps {
  progress: number; // 0-100
  showPercentage?: boolean;
  className?: string;
  variant?: "primary" | "success" | "warning" | "error";
  size?: "sm" | "md" | "lg";
  animated?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  showPercentage = true,
  className = "",
  variant = "primary",
  size = "md",
  animated = true,
}) => {
  const normalizedProgress = Math.min(100, Math.max(0, progress));

  const getColorClass = () => {
    switch (variant) {
      case "success":
        return "bg-success-500";
      case "warning":
        return "bg-warning-500";
      case "error":
        return "bg-error-500";
      default:
        return "bg-primary-500";
    }
  };

  const getSizeClass = () => {
    switch (size) {
      case "sm":
        return "h-1.5";
      case "lg":
        return "h-4";
      default:
        return "h-2.5";
    }
  };

  return (
    <div className={`w-full ${className}`}>
      {showPercentage && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Progress</span>
          <span className="text-sm font-medium text-gray-700">
            {Math.round(normalizedProgress)}%
          </span>
        </div>
      )}
      <div className={`w-full bg-gray-200 rounded-full ${getSizeClass()}`}>
        <div
          className={`${getSizeClass()} rounded-full transition-all duration-300 ease-out ${getColorClass()} ${
            animated ? "transition-all duration-500" : ""
          }`}
          style={{ width: `${normalizedProgress}%` }}
        />
      </div>
    </div>
  );
};
