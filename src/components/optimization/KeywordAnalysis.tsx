import React from "react";
import { Card, Badge, ProgressBar } from "@/components/ui";
import { CheckCircle, AlertTriangle, XCircle, Lightbulb } from "lucide-react";
import type { KeywordAnalysis as KeywordAnalysisType } from "@/types";

interface KeywordAnalysisProps {
  analysis: KeywordAnalysisType;
  showDetails?: boolean;
  className?: string;
}

export const KeywordAnalysis: React.FC<KeywordAnalysisProps> = ({
  analysis,
  showDetails = true,
  className = "",
}) => {
  const totalKeywords =
    analysis.integration_report.successfully_added.length +
    analysis.integration_report.partially_added.length +
    analysis.integration_report.not_added.length;

  const successRate =
    totalKeywords > 0
      ? (analysis.integration_report.successfully_added.length /
          totalKeywords) *
        100
      : 0;

  return (
    <Card className={`p-6 ${className}`}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            🎯 Keyword Integration Report
          </h3>
          <Badge
            variant={
              analysis.keyword_score >= 80
                ? "success"
                : analysis.keyword_score >= 60
                  ? "warning"
                  : "error"
            }
            className="text-lg px-3 py-1"
          >
            {Math.round(analysis.keyword_score)}% Score
          </Badge>
        </div>

        {/* Success Rate */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="font-medium text-gray-700">
              Integration Success Rate
            </span>
            <span className="text-sm font-medium text-gray-900">
              {Math.round(successRate)}%
            </span>
          </div>
          <ProgressBar
            progress={successRate}
            variant={
              successRate >= 80
                ? "success"
                : successRate >= 60
                  ? "warning"
                  : "error"
            }
            showPercentage={false}
          />
        </div>

        {/* Successfully Added Keywords */}
        <div className="space-y-3">
          <h4 className="font-medium text-success-600 flex items-center gap-2">
            <CheckCircle className="h-5 w-5" />
            Successfully Added (
            {analysis.integration_report.successfully_added.length})
          </h4>

          {analysis.integration_report.successfully_added.length > 0 ? (
            <div className="grid gap-3">
              {analysis.integration_report.successfully_added.map(
                (item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-success-50 rounded-lg border border-success-200"
                  >
                    <div className="flex items-center gap-3">
                      <Badge variant="success" size="sm">
                        {item.keyword}
                      </Badge>
                      <span className="text-sm text-gray-600">
                        → {item.location}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-success-600 font-medium">
                        {Math.round(item.confidence * 100)}% confidence
                      </span>
                    </div>
                  </div>
                )
              )}
            </div>
          ) : (
            <p className="text-sm text-gray-500 italic">
              No keywords were successfully added
            </p>
          )}
        </div>

        {/* Partially Added Keywords */}
        {analysis.integration_report.partially_added.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-medium text-warning-600 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Partially Added (
              {analysis.integration_report.partially_added.length})
            </h4>

            <div className="grid gap-3">
              {analysis.integration_report.partially_added.map(
                (item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-warning-50 rounded-lg border border-warning-200"
                  >
                    <div className="flex items-center gap-3">
                      <Badge variant="warning" size="sm">
                        {item.keyword}
                      </Badge>
                      <span className="text-sm text-gray-600">
                        → {item.location}
                      </span>
                    </div>
                    <span className="text-xs text-warning-600">
                      Needs refinement
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        )}

        {/* Not Added Keywords */}
        {analysis.integration_report.not_added.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-medium text-error-600 flex items-center gap-2">
              <XCircle className="h-5 w-5" />
              Not Added ({analysis.integration_report.not_added.length})
            </h4>

            <div className="space-y-2">
              {analysis.integration_report.not_added.map((item, index) => (
                <div
                  key={index}
                  className="p-3 bg-error-50 rounded-lg border border-error-200"
                >
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="error" size="sm">
                      {item.keyword}
                    </Badge>
                    <span className="text-xs text-error-600 font-medium">
                      {item.reason}
                    </span>
                  </div>
                  {item.suggestion && (
                    <div className="flex items-start gap-2">
                      <Lightbulb className="h-4 w-4 text-warning-500 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-gray-600">{item.suggestion}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Extracted Keywords Summary */}
        {showDetails && (
          <div className="pt-4 border-t border-gray-200 space-y-4">
            <h4 className="font-medium text-gray-900">
              Original Extracted Keywords
            </h4>

            <div className="grid gap-4">
              {Object.entries(analysis.extracted_keywords).map(
                ([category, keywords]) => (
                  <div key={category} className="space-y-2">
                    <h5 className="text-sm font-medium text-gray-700 capitalize">
                      {category.replace("_", " ")} ({keywords.length})
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {keywords.map((keyword, index) => (
                        <Badge key={index} variant="gray" size="sm">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        )}

        {/* Overall Assessment */}
        <div className="pt-4 border-t border-gray-200">
          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">
              Overall Assessment
            </h4>
            <p className="text-sm text-gray-600">
              {analysis.keyword_score >= 80
                ? "Excellent keyword integration! Your resume should perform very well with ATS systems."
                : analysis.keyword_score >= 60
                  ? "Good keyword integration with room for improvement. Consider manual adjustments for optimal results."
                  : "Keyword integration needs attention. Review the suggestions above to improve your ATS compatibility."}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
};
