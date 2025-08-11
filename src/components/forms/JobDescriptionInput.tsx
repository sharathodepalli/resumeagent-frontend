import React, { useState, useEffect } from "react";
import { Card, Badge } from "@/components/ui";
import {
  Target,
  AlertCircle,
  TrendingUp,
  Building2,
  Award,
} from "lucide-react";
import { useJobAnalysis } from "@/hooks/useJobAnalysis";

interface JobDescriptionInputProps {
  value: string;
  onChange: (value: string) => void;
  onKeywordsExtracted?: (keywords: string[]) => void;
  onAnalysisComplete?: (analysis: any) => void;
  className?: string;
  disabled?: boolean;
}

export const JobDescriptionInput: React.FC<JobDescriptionInputProps> = ({
  value,
  onChange,
  onKeywordsExtracted,
  onAnalysisComplete,
  className = "",
  disabled = false,
}) => {
  const {
    analyzeJobDescription,
    isAnalyzing,
    error: analysisError,
    lastAnalysis,
    clearError,
  } = useJobAnalysis();

  const [error, setError] = useState<string | null>(null);

  // API-based job description analysis
  useEffect(() => {
    if (!value.trim()) {
      return;
    }

    const timer = setTimeout(async () => {
      setError(null);
      clearError();

      const analysis = await analyzeJobDescription(value);
      if (analysis) {
        onKeywordsExtracted?.(analysis.keywords);
        onAnalysisComplete?.(analysis);
      }
    }, 1000); // Debounce for 1 second

    return () => clearTimeout(timer);
  }, [
    value,
    analyzeJobDescription,
    onKeywordsExtracted,
    onAnalysisComplete,
    clearError,
  ]);

  const validateInput = (): string | null => {
    if (!value.trim()) return "Job description is required";
    if (value.length < 50)
      return "Job description must be at least 50 characters";
    if (value.length > 10000)
      return "Job description must be less than 10,000 characters";
    return null;
  };

  const validationError = validateInput();
  const characterCount = value.length;
  const maxChars = 10000;

  return (
    <div className={className}>
      <Card>
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Target className="h-5 w-5 text-primary-500" />
            <h3 className="text-lg font-semibold text-gray-900">
              Target Job Description
            </h3>
          </div>

          <div className="space-y-2">
            <textarea
              value={value}
              onChange={(e) => onChange(e.target.value)}
              disabled={disabled}
              placeholder="Paste the complete job description here...

Example:
Software Engineer - Full Stack
Requirements: React, Node.js, AWS
Experience with TypeScript and modern web development..."
              className={`w-full h-48 p-4 border rounded-md resize-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                validationError
                  ? "border-error-300 focus:ring-error-500"
                  : "border-gray-300"
              } ${disabled ? "bg-gray-100 cursor-not-allowed" : "bg-white"}`}
            />

            <div className="flex justify-between items-center text-sm">
              <span
                className={`${
                  characterCount > maxChars * 0.9
                    ? "text-warning-600"
                    : characterCount > maxChars
                      ? "text-error-600"
                      : "text-gray-500"
                }`}
              >
                {characterCount.toLocaleString()} / {maxChars.toLocaleString()}{" "}
                characters
              </span>

              {isAnalyzing && (
                <div className="flex items-center gap-2 text-primary-600 bg-primary-50 px-3 py-2 rounded-md">
                  <div className="animate-spin h-4 w-4 border-2 border-primary-600 border-t-transparent rounded-full"></div>
                  <span className="text-sm font-medium">
                    🔍 Analyzing job description... Please wait
                  </span>
                </div>
              )}

              {lastAnalysis &&
                lastAnalysis.keywords.length > 0 &&
                !isAnalyzing && (
                  <span className="text-success-600">
                    ✅ {lastAnalysis.keywords.length} keywords detected
                  </span>
                )}
            </div>
          </div>

          {/* Validation Error */}
          {(validationError || analysisError) && (
            <div className="flex items-center gap-2 p-3 bg-error-50 border border-error-200 rounded-md">
              <AlertCircle className="h-4 w-4 text-error-500" />
              <span className="text-sm text-error-700">
                {validationError || analysisError?.message}
              </span>
            </div>
          )}

          {/* Job Analysis Results */}
          {lastAnalysis && (
            <div className="space-y-4">
              {/* Job Info */}
              {(lastAnalysis.job_title || lastAnalysis.company) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {lastAnalysis.job_title && (
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-primary-500" />
                      <span className="text-sm font-medium text-gray-700">
                        Position: {lastAnalysis.job_title}
                      </span>
                    </div>
                  )}
                  {lastAnalysis.company && (
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-primary-500" />
                      <span className="text-sm font-medium text-gray-700">
                        Company: {lastAnalysis.company}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Confidence Score */}
              {lastAnalysis.analysis_confidence && (
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-success-500" />
                  <span className="text-sm text-gray-700">
                    Analysis Confidence:
                    <Badge
                      variant={
                        lastAnalysis.analysis_confidence > 0.8
                          ? "success"
                          : lastAnalysis.analysis_confidence > 0.6
                            ? "warning"
                            : "error"
                      }
                      size="sm"
                      className="ml-1"
                    >
                      {Math.round(lastAnalysis.analysis_confidence * 100)}%
                    </Badge>
                  </span>
                </div>
              )}

              {/* Keywords */}
              {lastAnalysis.keywords.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-medium text-gray-900 flex items-center gap-2">
                    🎯 Detected Keywords & Skills
                    <Badge variant="info" size="sm">
                      {lastAnalysis.keywords.length}
                    </Badge>
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {lastAnalysis.keywords.map(
                      (keyword: string, index: number) => (
                        <Badge
                          key={index}
                          variant="primary"
                          size="sm"
                          className="transition-all hover:scale-105"
                        >
                          {keyword}
                        </Badge>
                      )
                    )}
                  </div>
                </div>
              )}

              {/* Technical Skills */}
              {lastAnalysis.technical_skills &&
                lastAnalysis.technical_skills.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-900 flex items-center gap-2">
                      🛠️ Technical Skills
                      <Badge variant="gray" size="sm">
                        {lastAnalysis.technical_skills.length}
                      </Badge>
                    </h4>

                    <div className="flex flex-wrap gap-2">
                      {lastAnalysis.technical_skills.map(
                        (skill: string, index: number) => (
                          <Badge
                            key={index}
                            variant="gray"
                            size="sm"
                            className="transition-all hover:scale-105"
                          >
                            {skill}
                          </Badge>
                        )
                      )}
                    </div>
                  </div>
                )}

              <p className="text-xs text-gray-500">
                💡 These insights will be used to optimize your resume for
                better ATS matching
              </p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};
