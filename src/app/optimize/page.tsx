"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button, Card, ProgressBar, Badge } from "@/components/ui";
import { FileUpload } from "@/components/forms/FileUpload";
import { JobDescriptionInput } from "@/components/forms/JobDescriptionInput";
import { useResumeOptimization } from "@/hooks/useAPI";
import { useJobAnalysis } from "@/hooks/useJobAnalysis";
import {
  Upload,
  Target,
  Brain,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  AlertCircle,
} from "lucide-react";

type Step = "upload" | "job_description" | "review" | "processing";

export default function OptimizePage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<Step>("upload");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [extractedKeywords, setExtractedKeywords] = useState<string[]>([]);
  const [jobAnalysis, setJobAnalysis] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const { startOptimization, isOptimizing, workflowId } =
    useResumeOptimization();
  const { isAnalyzing: isAnalyzingJob } = useJobAnalysis();

  const steps = [
    { key: "upload", label: "Upload Resume", icon: Upload },
    { key: "job_description", label: "Job Description", icon: Target },
    { key: "review", label: "Review & Confirm", icon: CheckCircle },
    { key: "processing", label: "AI Processing", icon: Brain },
  ];

  const currentStepIndex = steps.findIndex((step) => step.key === currentStep);

  const handleFileSelect = (file: File) => {
    setResumeFile(file);
    setError(null);
  };

  const handleJobDescriptionChange = (value: string) => {
    setJobDescription(value);
    setError(null);
  };

  const handleKeywordsExtracted = (keywords: string[]) => {
    setExtractedKeywords(keywords);
  };

  const handleAnalysisComplete = (analysis: any) => {
    setJobAnalysis(analysis);
  };

  const validateCurrentStep = (): boolean => {
    switch (currentStep) {
      case "upload":
        return !!resumeFile;
      case "job_description":
        // Don't allow progression while analyzing or if job description is too short
        return jobDescription.trim().length >= 50 && !isAnalyzingJob;
      case "review":
        return (
          !!resumeFile && jobDescription.trim().length >= 50 && !isAnalyzingJob
        );
      default:
        return true;
    }
  };

  const getStepValidationMessage = (): string | null => {
    switch (currentStep) {
      case "upload":
        return !resumeFile ? "Please upload a resume file" : null;
      case "job_description":
        if (jobDescription.trim().length < 50) {
          return "Job description must be at least 50 characters";
        }
        if (isAnalyzingJob) {
          return "Please wait while we analyze the job description...";
        }
        return null;
      case "review":
        if (!resumeFile) return "Resume file is required";
        if (jobDescription.trim().length < 50)
          return "Valid job description is required";
        if (isAnalyzingJob) return "Job description analysis in progress...";
        return null;
      default:
        return null;
    }
  };

  const nextStep = () => {
    if (!validateCurrentStep()) {
      setError("Please complete the current step before proceeding");
      return;
    }

    const stepOrder: Step[] = [
      "upload",
      "job_description",
      "review",
      "processing",
    ];
    const currentIndex = stepOrder.indexOf(currentStep);

    if (currentIndex < stepOrder.length - 1) {
      setCurrentStep(stepOrder[currentIndex + 1]);
      setError(null);
    }
  };

  const prevStep = () => {
    const stepOrder: Step[] = [
      "upload",
      "job_description",
      "review",
      "processing",
    ];
    const currentIndex = stepOrder.indexOf(currentStep);

    if (currentIndex > 0) {
      setCurrentStep(stepOrder[currentIndex - 1]);
      setError(null);
    }
  };

  const handleStartOptimization = async () => {
    if (!resumeFile || !jobDescription.trim()) {
      setError("Please provide both resume file and job description");
      return;
    }

    try {
      setCurrentStep("processing");
      const result = await startOptimization(resumeFile, jobDescription);

      // Redirect to results page
      router.push(`/results/${result.workflow_id}`);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to start optimization"
      );
      setCurrentStep("review"); // Go back to review step
    }
  };

  const getStepContent = () => {
    switch (currentStep) {
      case "upload":
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-gray-900">
                Upload Your Resume
              </h2>
              <p className="text-gray-600">
                Upload your current resume in PDF, DOCX, or TXT format
              </p>
            </div>

            <FileUpload
              onFileSelect={handleFileSelect}
              className="max-w-md mx-auto"
            />

            {resumeFile && (
              <div className="text-center">
                <Badge
                  variant="success"
                  className="inline-flex items-center gap-2"
                >
                  <CheckCircle className="h-4 w-4" />
                  Resume uploaded successfully
                </Badge>
              </div>
            )}
          </div>
        );

      case "job_description":
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-gray-900">
                Target Job Description
              </h2>
              <p className="text-gray-600">
                Paste the complete job description to extract relevant keywords
              </p>
            </div>

            <JobDescriptionInput
              value={jobDescription}
              onChange={handleJobDescriptionChange}
              onKeywordsExtracted={handleKeywordsExtracted}
              onAnalysisComplete={handleAnalysisComplete}
              className="max-w-2xl mx-auto"
            />
          </div>
        );

      case "review":
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-gray-900">
                Review & Confirm
              </h2>
              <p className="text-gray-600">
                Review your inputs before starting the AI optimization process
              </p>
            </div>

            <div className="max-w-2xl mx-auto space-y-6">
              {/* Resume File Review */}
              <Card>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary-100 rounded-lg">
                    <Upload className="h-6 w-6 text-primary-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">Resume File</h3>
                    <p className="text-sm text-gray-600">
                      {resumeFile?.name} (
                      {((resumeFile?.size || 0) / (1024 * 1024)).toFixed(2)} MB)
                    </p>
                  </div>
                  <Badge variant="success">Ready</Badge>
                </div>
              </Card>

              {/* Job Description Review */}
              <Card>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary-100 rounded-lg">
                      <Target className="h-6 w-6 text-primary-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">
                        Job Description
                      </h3>
                      <p className="text-sm text-gray-600">
                        {jobDescription.length} characters •{" "}
                        {extractedKeywords.length} keywords detected
                      </p>
                    </div>
                    <Badge variant="success">Ready</Badge>
                  </div>

                  {extractedKeywords.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="font-medium text-gray-900">
                        Keywords to integrate:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {extractedKeywords
                          .slice(0, 10)
                          .map((keyword, index) => (
                            <Badge key={index} variant="primary" size="sm">
                              {keyword}
                            </Badge>
                          ))}
                        {extractedKeywords.length > 10 && (
                          <Badge variant="gray" size="sm">
                            +{extractedKeywords.length - 10} more
                          </Badge>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </Card>

              <div className="text-center p-6 bg-primary-50 rounded-lg">
                <Brain className="h-12 w-12 text-primary-500 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">
                  Ready for AI Optimization
                </h3>
                <p className="text-sm text-gray-600">
                  Our AI agents will analyze your resume and integrate relevant
                  keywords while maintaining natural language and context.
                </p>
              </div>
            </div>
          </div>
        );

      case "processing":
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-gray-900">
                AI Processing Your Resume
              </h2>
              <p className="text-gray-600">
                Please wait while our AI agents optimize your resume...
              </p>
            </div>

            <div className="max-w-md mx-auto">
              <Card className="text-center p-8">
                <div className="animate-pulse mb-6">
                  <Brain className="h-16 w-16 text-primary-500 mx-auto" />
                </div>
                <ProgressBar
                  progress={25}
                  variant="primary"
                  animated={true}
                  className="mb-4"
                />
                <p className="text-sm text-gray-600">
                  Initializing optimization process...
                </p>
              </Card>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Progress Indicator */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === currentStepIndex;
              const isCompleted = index < currentStepIndex;

              return (
                <div
                  key={step.key}
                  className={`flex items-center ${index < steps.length - 1 ? "flex-1" : ""}`}
                >
                  <div className="flex flex-col items-center">
                    <div
                      className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-colors ${
                        isCompleted
                          ? "bg-success-500 border-success-500 text-white"
                          : isActive
                            ? "bg-primary-500 border-primary-500 text-white"
                            : "bg-white border-gray-300 text-gray-400"
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="h-6 w-6" />
                      ) : (
                        <Icon className="h-6 w-6" />
                      )}
                    </div>
                    <span
                      className={`mt-2 text-sm font-medium text-center ${
                        isActive
                          ? "text-primary-600"
                          : isCompleted
                            ? "text-success-600"
                            : "text-gray-500"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>

                  {index < steps.length - 1 && (
                    <div
                      className={`flex-1 h-0.5 mx-4 ${
                        index < currentStepIndex
                          ? "bg-success-500"
                          : "bg-gray-300"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Step Content */}
        <div className="max-w-4xl mx-auto">
          <Card className="p-8">
            {getStepContent()}

            {/* Error Message */}
            {error && (
              <div className="mt-6 p-4 bg-error-50 border border-error-200 rounded-md">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-error-500" />
                  <span className="text-sm text-error-700">{error}</span>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            {currentStep !== "processing" && (
              <div className="space-y-4">
                {/* Validation Message */}
                {getStepValidationMessage() && (
                  <div className="flex items-center justify-center gap-2 p-3 bg-primary-50 border border-primary-200 rounded-md">
                    {isAnalyzingJob ? (
                      <>
                        <div className="animate-spin h-4 w-4 border-2 border-primary-500 border-t-transparent rounded-full"></div>
                        <span className="text-sm text-primary-700">
                          {getStepValidationMessage()}
                        </span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-4 w-4 text-primary-500" />
                        <span className="text-sm text-primary-700">
                          {getStepValidationMessage()}
                        </span>
                      </>
                    )}
                  </div>
                )}

                <div className="flex justify-between">
                  <Button
                    onClick={prevStep}
                    variant="outline"
                    disabled={currentStepIndex === 0}
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Previous
                  </Button>

                  {currentStep === "review" ? (
                    <Button
                      onClick={handleStartOptimization}
                      disabled={!validateCurrentStep() || isOptimizing}
                      isLoading={isOptimizing}
                      className="btn-gradient text-white"
                    >
                      Start AI Optimization
                      <Brain className="ml-2 h-4 w-4" />
                    </Button>
                  ) : (
                    <Button
                      onClick={nextStep}
                      disabled={!validateCurrentStep()}
                      isLoading={
                        isAnalyzingJob && currentStep === "job_description"
                      }
                    >
                      {isAnalyzingJob && currentStep === "job_description"
                        ? "Analyzing..."
                        : "Next Step"}
                      {!isAnalyzingJob && (
                        <ArrowRight className="ml-2 h-4 w-4" />
                      )}
                    </Button>
                  )}
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
