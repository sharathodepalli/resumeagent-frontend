"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button, Card, Badge, LoadingSpinner } from "@/components/ui";
import { KeywordAnalysis } from "@/components/optimization/KeywordAnalysis";
import { ProgressTracker } from "@/components/optimization/ProgressTracker";
import { useWorkflowStatus, useResumeOptimization } from "@/hooks/useAPI";
import {
  Download,
  ArrowLeft,
  TrendingUp,
  CheckCircle,
  RefreshCw,
  Eye,
  Share2,
} from "lucide-react";

export default function ResultsPage() {
  const params = useParams();
  const router = useRouter();
  const workflowId = params.workflowId as string;

  const { status, isLoading, error } = useWorkflowStatus(workflowId);
  const { downloadResult } = useResumeOptimization();
  const [isDownloading, setIsDownloading] = useState(false);

  // Redirect to optimize page if no workflow ID
  useEffect(() => {
    if (!workflowId) {
      router.push("/optimize");
    }
  }, [workflowId, router]);

  const handleDownload = async () => {
    // For completed workflows, we can attempt to download using the workflow ID
    if (!isCompleted) {
      console.error("Download not available:", {
        hasStatus: !!status,
        currentStatus: status?.status,
        isCompleted,
      });
      return;
    }

    setIsDownloading(true);
    try {
      console.log("Starting download for workflow:", workflowId);
      // Let the downloadResult function determine the correct filename and format
      await downloadResult(workflowId);
    } catch (err) {
      console.error("Download failed:", err);
      // Handle error - could show toast notification
      alert(
        `Download failed: ${err instanceof Error ? err.message : "Unknown error"}`
      );
    } finally {
      setIsDownloading(false);
    }
  };

  const handleNewOptimization = () => {
    router.push("/optimize");
  };

  if (isLoading && !status) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <LoadingSpinner size="lg" className="mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Loading Results...
            </h2>
            <p className="text-gray-600">Fetching your optimization results</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <div className="text-error-500 mb-4">⚠️</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Unable to Load Results
            </h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <div className="space-x-4">
              <Button onClick={() => window.location.reload()}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Retry
              </Button>
              <Button variant="outline" onClick={handleNewOptimization}>
                Start New Optimization
              </Button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!status) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Workflow Not Found
            </h2>
            <p className="text-gray-600 mb-6">
              The requested optimization workflow could not be found.
            </p>
            <Button onClick={handleNewOptimization}>
              Start New Optimization
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const isProcessing = status.status === "processing";
  const isCompleted = status.status === "completed";
  const hasFailed = status.status === "failed";

  // Debug logging
  console.log("Results page status:", {
    status: status?.status,
    hasResults: !!status?.results,
    hasOptimizedResumeUrl: !!status?.results?.optimized_resume_url,
    isCompleted,
    isProcessing,
    hasFailed,
    fullStatus: status,
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-8">
          <Link href="/optimize">
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Optimization
            </Button>
          </Link>
        </div>

        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {isProcessing
              ? "Processing Your Resume"
              : isCompleted
                ? "Optimization Complete!"
                : "Optimization Results"}
          </h1>
          <p className="text-gray-600">
            {isProcessing
              ? "AI agents are working on your resume optimization"
              : isCompleted
                ? "Your resume has been successfully optimized with AI-powered keyword integration"
                : "View your optimization results and analysis"}
          </p>
        </div>

        {/* Processing State */}
        {isProcessing && (
          <div className="max-w-3xl mx-auto">
            <ProgressTracker status={status} />
          </div>
        )}

        {/* Failed State */}
        {hasFailed && (
          <div className="max-w-2xl mx-auto">
            <Card className="p-8 text-center border-error-200">
              <div className="text-error-500 text-4xl mb-4">❌</div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Optimization Failed
              </h2>
              <p className="text-gray-600 mb-6">
                {status.error_message ||
                  "An unexpected error occurred during processing."}
              </p>
              <div className="space-x-4">
                <Button onClick={handleNewOptimization}>Try Again</Button>
                <Button variant="outline">Contact Support</Button>
              </div>
            </Card>
          </div>
        )}

        {/* Completed State */}
        {isCompleted && (
          <div className="max-w-6xl mx-auto space-y-8">
            {/* Success Banner */}
            <Card className="p-6 border-success-200 bg-success-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <CheckCircle className="h-8 w-8 text-success-500" />
                  <div>
                    <h3 className="text-lg font-semibold text-success-800">
                      Resume Successfully Optimized!
                    </h3>
                    <p className="text-success-700">
                      {status.filename && `File: ${status.filename}`}
                      {status.optimization_level &&
                        ` • Level: ${status.optimization_level}`}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={handleDownload}
                    isLoading={isDownloading}
                    className="btn-gradient text-white"
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Download Resume
                  </Button>
                </div>
              </div>
            </Card>

            {/* Show detailed results if available, otherwise show basic completion info */}
            {status.results ? (
              <>
                {/* ATS Score Improvement */}
                <div className="grid md:grid-cols-3 gap-6">
                  <Card className="text-center p-6">
                    <div className="text-3xl font-bold text-gray-400 mb-2">
                      {status.results.ats_score.original}%
                    </div>
                    <div className="text-sm text-gray-600">
                      Original ATS Score
                    </div>
                  </Card>

                  <Card className="text-center p-6 border-primary-200 bg-primary-50">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <TrendingUp className="h-6 w-6 text-primary-600" />
                      <div className="text-3xl font-bold text-primary-600">
                        +{status.results.ats_score.improvement}%
                      </div>
                    </div>
                    <div className="text-sm text-primary-700 font-medium">
                      Improvement
                    </div>
                  </Card>

                  <Card className="text-center p-6 border-success-200 bg-success-50">
                    <div className="text-3xl font-bold text-success-600 mb-2">
                      {status.results.ats_score.optimized}%
                    </div>
                    <div className="text-sm text-success-700 font-medium">
                      Optimized ATS Score
                    </div>
                  </Card>
                </div>

                {/* Keyword Analysis */}
                <KeywordAnalysis
                  analysis={status.results.keyword_analysis}
                  showDetails={true}
                />
              </>
            ) : (
              /* Basic completion info when detailed results aren't available */
              <Card className="p-6">
                <div className="text-center space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Optimization Completed Successfully!
                  </h3>
                  <p className="text-gray-600">
                    Your resume has been processed and optimized. The enhanced
                    version is ready for download.
                  </p>
                  <div className="grid md:grid-cols-2 gap-4 max-w-md mx-auto">
                    {status.filename && (
                      <div className="text-sm">
                        <span className="font-medium text-gray-700">
                          Original File:
                        </span>
                        <br />
                        {status.filename}
                      </div>
                    )}
                    {status.optimization_level && (
                      <div className="text-sm">
                        <span className="font-medium text-gray-700">
                          Optimization Level:
                        </span>
                        <br />
                        {status.optimization_level}
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Button
                onClick={handleDownload}
                isLoading={isDownloading}
                size="lg"
                className="btn-gradient text-white"
              >
                <Download className="mr-2 h-5 w-5" />
                Download Optimized Resume
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={handleNewOptimization}
              >
                <RefreshCw className="mr-2 h-5 w-5" />
                Optimize Another Resume
              </Button>

              <Button variant="outline" size="lg">
                <Share2 className="mr-2 h-5 w-5" />
                Share Results
              </Button>
            </div>

            {/* Additional Actions */}
            <Card className="p-6 bg-gray-50">
              <h3 className="font-semibold text-gray-900 mb-4">Next Steps</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium text-gray-800">
                    ✅ What You Can Do Now:
                  </h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Download your optimized resume</li>
                    <li>• Apply to jobs with confidence</li>
                    <li>• Track your application success</li>
                    <li>• Share feedback on results</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-gray-800">💡 Pro Tips:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Review the optimized content carefully</li>
                    <li>• Customize for each job application</li>
                    <li>• Keep your original for reference</li>
                    <li>• Update with new skills regularly</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
