import React from "react";
import { Card, ProgressBar, LoadingSpinner } from "@/components/ui";
import { CheckCircle, Clock, AlertCircle, Brain } from "lucide-react";
import type { WorkflowStatus } from "@/types";

interface ProgressTrackerProps {
  status: WorkflowStatus;
  className?: string;
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({
  status,
  className = "",
}) => {
  const getStepIcon = (stepStatus: string) => {
    switch (stepStatus) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-success-500" />;
      case "processing":
        return <LoadingSpinner size="sm" color="primary" />;
      case "failed":
        return <AlertCircle className="h-5 w-5 text-error-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStepStatusColor = (stepStatus: string) => {
    switch (stepStatus) {
      case "completed":
        return "text-success-600 bg-success-50 border-success-200";
      case "processing":
        return "text-primary-600 bg-primary-50 border-primary-200";
      case "failed":
        return "text-error-600 bg-error-50 border-error-200";
      default:
        return "text-gray-500 bg-gray-50 border-gray-200";
    }
  };

  return (
    <Card className={`p-6 ${className}`}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <Brain className="h-6 w-6 text-primary-500" />
            AI Processing Progress
          </h3>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary-600">
              {Math.round(status.progress_percentage)}%
            </div>
            <div className="text-sm text-gray-500">Complete</div>
          </div>
        </div>

        {/* Overall Progress Bar */}
        <div className="space-y-2">
          <ProgressBar
            progress={status.progress_percentage}
            variant={status.status === "failed" ? "error" : "primary"}
            showPercentage={false}
            animated={status.status === "processing"}
          />
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">
              Current Agent:{" "}
              <span className="font-medium">{status.current_agent}</span>
            </span>
            <span className="text-gray-600">
              Status:{" "}
              <span
                className={`font-medium capitalize ${
                  status.status === "completed"
                    ? "text-success-600"
                    : status.status === "failed"
                      ? "text-error-600"
                      : "text-primary-600"
                }`}
              >
                {status.status}
              </span>
            </span>
          </div>
        </div>

        {/* Step Details */}
        <div className="space-y-3">
          <h4 className="font-medium text-gray-900">Processing Steps</h4>
          <div className="space-y-2">
            {status.steps_completed.map((step, index) => (
              <div
                key={index}
                className={`flex items-center gap-3 p-3 rounded-lg border ${getStepStatusColor(step.status)}`}
              >
                {getStepIcon(step.status)}
                <div className="flex-1">
                  <div className="font-medium text-sm">
                    {step.agent_name}: {step.step_name}
                  </div>
                  <div className="text-xs text-gray-500">
                    {step.started_at && (
                      <>
                        Started:{" "}
                        {new Date(step.started_at).toLocaleTimeString()}
                      </>
                    )}
                    {step.completed_at && (
                      <>
                        {" "}
                        • Completed:{" "}
                        {new Date(step.completed_at).toLocaleTimeString()}
                      </>
                    )}
                  </div>
                </div>
                <div className="text-xs font-medium capitalize">
                  {step.status}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Status Messages */}
        {status.status === "processing" && (
          <div className="p-4 bg-primary-50 rounded-lg border border-primary-200">
            <div className="flex items-center gap-2">
              <LoadingSpinner size="sm" color="primary" />
              <span className="text-sm font-medium text-primary-700">
                AI agents are optimizing your resume...
              </span>
            </div>
            <p className="text-sm text-primary-600 mt-1">
              This process typically takes 2-3 minutes. Please don't close this
              page.
            </p>
          </div>
        )}

        {status.status === "failed" && status.error_message && (
          <div className="p-4 bg-error-50 rounded-lg border border-error-200">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-error-500" />
              <span className="text-sm font-medium text-error-700">
                Processing Failed
              </span>
            </div>
            <p className="text-sm text-error-600 mt-1">
              {status.error_message}
            </p>
          </div>
        )}

        {status.status === "completed" && (
          <div className="p-4 bg-success-50 rounded-lg border border-success-200">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-success-500" />
              <span className="text-sm font-medium text-success-700">
                Optimization Complete!
              </span>
            </div>
            <p className="text-sm text-success-600 mt-1">
              Your resume has been successfully optimized with keyword
              integration.
            </p>
          </div>
        )}
      </div>
    </Card>
  );
};
