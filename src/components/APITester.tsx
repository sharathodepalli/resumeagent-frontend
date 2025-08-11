"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { useHealthCheck, useSystemStatus } from "@/hooks/useSystemStatus";
import { useUser } from "@/hooks/useUser";
import { useResumeOptimization } from "@/hooks/useAPI";
import { useJobAnalysis } from "@/hooks/useJobAnalysis";

const APITester: React.FC = () => {
  const {
    health,
    isLoading: healthLoading,
    error: healthError,
    refetch: refetchHealth,
  } = useHealthCheck();
  const {
    status: systemStatus,
    isLoading: statusLoading,
    error: statusError,
    refetch: refetchStatus,
  } = useSystemStatus();
  const {
    user,
    isLoading: userLoading,
    error: userError,
    createUser,
  } = useUser();
  const {
    startOptimization,
    isOptimizing,
    error: optimizationError,
  } = useResumeOptimization();
  const {
    analyzeJobDescription,
    isAnalyzing,
    error: jobAnalysisError,
    lastAnalysis,
  } = useJobAnalysis();

  const [testResults, setTestResults] = useState<
    Record<string, "pending" | "success" | "error">
  >({});
  const [jobDescriptionText, setJobDescriptionText] = useState("");

  const updateTestResult = (
    endpoint: string,
    result: "pending" | "success" | "error"
  ) => {
    setTestResults((prev) => ({ ...prev, [endpoint]: result }));
  };

  const testHealthEndpoint = async () => {
    updateTestResult("health", "pending");
    try {
      await refetchHealth();
      updateTestResult("health", "success");
    } catch {
      updateTestResult("health", "error");
    }
  };

  const testStatusEndpoint = async () => {
    updateTestResult("status", "pending");
    try {
      await refetchStatus();
      updateTestResult("status", "success");
    } catch {
      updateTestResult("status", "error");
    }
  };

  const testUserCreation = async () => {
    updateTestResult("users", "pending");
    try {
      await createUser({
        email: "test@example.com",
        name: "Test User",
        preferences: {
          default_format: "pdf",
          notification_settings: true,
        },
      });
      updateTestResult("users", "success");
    } catch {
      updateTestResult("users", "error");
    }
  };

  const testOptimizeEndpoint = async () => {
    updateTestResult("optimize", "pending");

    // Create a dummy file for testing
    const dummyFile = new File(["dummy resume content"], "test-resume.txt", {
      type: "text/plain",
    });
    const dummyJobDescription =
      "Software Engineer position requiring JavaScript, React, and Node.js experience.";

    try {
      await startOptimization(dummyFile, dummyJobDescription);
      updateTestResult("optimize", "success");
    } catch {
      updateTestResult("optimize", "error");
    }
  };

  const getStatusBadge = (
    status: "pending" | "success" | "error" | undefined
  ) => {
    switch (status) {
      case "success":
        return <Badge variant="success">✅ Success</Badge>;
      case "error":
        return <Badge variant="error">❌ Failed</Badge>;
      case "pending":
        return <Badge variant="warning">🔄 Testing...</Badge>;
      default:
        return <Badge variant="gray">⏳ Not tested</Badge>;
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        🔌 API Integration Test Dashboard
      </h1>

      {/* Health Check Section */}
      <Card className="mb-6">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Health Check Endpoint</h2>
            {getStatusBadge(testResults.health)}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-600 mb-2">
                Endpoint: <code>/health</code>
              </p>
              <Button
                onClick={testHealthEndpoint}
                disabled={healthLoading}
                className="w-full"
              >
                {healthLoading ? (
                  <LoadingSpinner size="sm" />
                ) : (
                  "Test Health Check"
                )}
              </Button>
            </div>

            <div className="bg-gray-50 p-3 rounded">
              <h4 className="font-medium mb-2">Response:</h4>
              {healthError ? (
                <div className="text-red-600 text-sm">{healthError}</div>
              ) : health ? (
                <pre className="text-xs overflow-x-auto">
                  {JSON.stringify(health, null, 2)}
                </pre>
              ) : (
                <div className="text-gray-500 text-sm">No data</div>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* System Status Section */}
      <Card className="mb-6">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">System Status Endpoint</h2>
            {getStatusBadge(testResults.status)}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-600 mb-2">
                Endpoint: <code>/status</code>
              </p>
              <Button
                onClick={testStatusEndpoint}
                disabled={statusLoading}
                className="w-full"
              >
                {statusLoading ? (
                  <LoadingSpinner size="sm" />
                ) : (
                  "Test System Status"
                )}
              </Button>
            </div>

            <div className="bg-gray-50 p-3 rounded">
              <h4 className="font-medium mb-2">Response:</h4>
              {statusError ? (
                <div className="text-red-600 text-sm">{statusError}</div>
              ) : systemStatus ? (
                <div className="text-xs space-y-1">
                  <div>Uptime: {systemStatus.uptime}s</div>
                  <div>Active Workflows: {systemStatus.active_workflows}</div>
                  <div>
                    Total Processed: {systemStatus.total_resumes_processed}
                  </div>
                  <div>
                    DB Status: {systemStatus.database.connection_status}
                  </div>
                </div>
              ) : (
                <div className="text-gray-500 text-sm">No data</div>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* User Management Section */}
      <Card className="mb-6">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">User Management</h2>
            {getStatusBadge(testResults.users)}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-600 mb-2">
                Endpoint: <code>POST /api/users</code>
              </p>
              <Button
                onClick={testUserCreation}
                disabled={userLoading}
                className="w-full"
              >
                {userLoading ? (
                  <LoadingSpinner size="sm" />
                ) : (
                  "Test User Creation"
                )}
              </Button>
            </div>

            <div className="bg-gray-50 p-3 rounded">
              <h4 className="font-medium mb-2">Response:</h4>
              {userError ? (
                <div className="text-red-600 text-sm">{userError}</div>
              ) : user ? (
                <div className="text-xs space-y-1">
                  <div>ID: {user.id}</div>
                  <div>Email: {user.email}</div>
                  <div>Name: {user.name}</div>
                  <div>
                    Resumes Optimized: {user.usage_stats.resumes_optimized}
                  </div>
                </div>
              ) : (
                <div className="text-gray-500 text-sm">No data</div>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Resume Optimization Section */}
      <Card className="mb-6">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Resume Optimization</h2>
            {getStatusBadge(testResults.optimize)}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-600 mb-2">
                Endpoint: <code>POST /api/optimize-resume</code>
              </p>
              <Button
                onClick={testOptimizeEndpoint}
                disabled={isOptimizing}
                className="w-full"
              >
                {isOptimizing ? (
                  <LoadingSpinner size="sm" />
                ) : (
                  "Test Resume Optimization"
                )}
              </Button>
            </div>

            <div className="bg-gray-50 p-3 rounded">
              <h4 className="font-medium mb-2">Response:</h4>
              {optimizationError ? (
                <div className="text-red-600 text-sm">{optimizationError}</div>
              ) : (
                <div className="text-gray-500 text-sm">
                  Test will send dummy file
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Summary Section */}
      <Card>
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">
            🎯 API Integration Summary
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">4</div>
              <div className="text-sm text-gray-600">Total Endpoints</div>
            </div>

            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {
                  Object.values(testResults).filter((r) => r === "success")
                    .length
                }
              </div>
              <div className="text-sm text-gray-600">Successful</div>
            </div>

            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {Object.values(testResults).filter((r) => r === "error").length}
              </div>
              <div className="text-sm text-gray-600">Failed</div>
            </div>

            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {
                  Object.values(testResults).filter((r) => r === "pending")
                    .length
                }
              </div>
              <div className="text-sm text-gray-600">Testing</div>
            </div>
          </div>

          {/* Job Description Analysis Test */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">
              📝 Job Description Analysis Test
            </h3>

            <div className="space-y-3">
              <textarea
                value={jobDescriptionText}
                onChange={(e) => setJobDescriptionText(e.target.value)}
                placeholder="Paste a job description here to test the analysis API..."
                className="w-full h-32 p-3 border border-gray-300 rounded-md resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />

              <div className="flex gap-2">
                <Button
                  onClick={() => analyzeJobDescription(jobDescriptionText)}
                  disabled={isAnalyzing || !jobDescriptionText.trim()}
                  variant="primary"
                  size="sm"
                >
                  {isAnalyzing ? (
                    <LoadingSpinner size="sm" />
                  ) : (
                    "Analyze Job Description"
                  )}
                </Button>

                <Button
                  onClick={() => setJobDescriptionText("")}
                  variant="outline"
                  size="sm"
                >
                  Clear
                </Button>
              </div>

              {jobAnalysisError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                  <p className="text-sm text-red-700">
                    ❌ Error: {jobAnalysisError.message}
                  </p>
                </div>
              )}

              {lastAnalysis && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-md space-y-3">
                  <h4 className="font-medium text-green-900">
                    ✅ Analysis Results:
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="font-medium">Job Title:</span>{" "}
                      {lastAnalysis.job_title || "N/A"}
                    </div>
                    <div>
                      <span className="font-medium">Company:</span>{" "}
                      {lastAnalysis.company || "N/A"}
                    </div>
                    <div>
                      <span className="font-medium">Keywords Found:</span>{" "}
                      {lastAnalysis.keywords_detected}
                    </div>
                    <div>
                      <span className="font-medium">Confidence:</span>{" "}
                      {Math.round(lastAnalysis.analysis_confidence * 100)}%
                    </div>
                  </div>

                  {lastAnalysis.keywords.length > 0 && (
                    <div>
                      <p className="font-medium text-green-900 mb-2">
                        Keywords:
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {lastAnalysis.keywords.map(
                          (keyword: string, index: number) => (
                            <Badge key={index} variant="info" size="sm">
                              {keyword}
                            </Badge>
                          )
                        )}
                      </div>
                    </div>
                  )}

                  {lastAnalysis.technical_skills &&
                    lastAnalysis.technical_skills.length > 0 && (
                      <div>
                        <p className="font-medium text-green-900 mb-2">
                          Technical Skills:
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {lastAnalysis.technical_skills.map(
                            (skill: string, index: number) => (
                              <Badge key={index} variant="gray" size="sm">
                                {skill}
                              </Badge>
                            )
                          )}
                        </div>
                      </div>
                    )}
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-medium text-blue-900 mb-2">
              📝 Expected API Documentation URLs:
            </h3>
            <ul className="text-sm space-y-1 text-blue-800">
              <li>
                • Interactive Docs: <code>http://localhost:8000/docs</code>
              </li>
              <li>
                • API Status: <code>http://localhost:8000/status</code>
              </li>
              <li>
                • Health Check: <code>http://localhost:8000/health</code>
              </li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default APITester;
