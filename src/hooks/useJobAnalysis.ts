"use client";

import { useState, useCallback } from 'react';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

export interface JobAnalysisResponse {
  keywords_detected: number;
  keywords: string[];
  technical_skills: string[];
  job_title: string;
  company: string;
  analysis_confidence: number;
}

export interface JobAnalysisError {
  message: string;
  code?: number;
}

export const useJobAnalysis = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<JobAnalysisError | null>(null);
  const [lastAnalysis, setLastAnalysis] = useState<JobAnalysisResponse | null>(null);
  const [lastAnalyzedText, setLastAnalyzedText] = useState<string>('');

  const analyzeJobDescription = useCallback(async (jobDescription: string): Promise<JobAnalysisResponse | null> => {
    if (!jobDescription.trim()) {
      setError({ message: 'Job description is required' });
      return null;
    }

    if (jobDescription.length < 20) {
      setError({ message: 'Job description too short (minimum 20 characters)', code: 400 });
      return null;
    }

    // Prevent duplicate analysis for the same text
    if (jobDescription === lastAnalyzedText && lastAnalysis) {
      console.log('Skipping duplicate analysis for same job description');
      return lastAnalysis;
    }

    // If already analyzing this text, don't start another request
    if (isAnalyzing && jobDescription === lastAnalyzedText) {
      console.log('Analysis already in progress for this job description');
      return null;
    }

    setIsAnalyzing(true);
    setError(null);
    setLastAnalyzedText(jobDescription);

    try {
      console.log('Starting job description analysis for text length:', jobDescription.length);

      // Create form data as required by the API
      const formData = new FormData();
      formData.append('job_description', jobDescription);

      const response = await fetch(`${API_BASE_URL}/api/analyze-job-description`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        if (response.status === 400) {
          throw new Error('Job description too short (less than 20 characters)');
        }
        if (response.status === 500) {
          throw new Error('Analysis failed - please try again');
        }
        throw new Error(`Analysis failed with status: ${response.status}`);
      }

      const data: JobAnalysisResponse = await response.json();
      console.log('Job analysis completed successfully:', {
        keywordsDetected: data.keywords_detected,
        confidence: data.analysis_confidence,
        jobTitle: data.job_title,
        company: data.company
      });
      setLastAnalysis(data);
      return data;

    } catch (err) {
      console.error('Job analysis failed:', err);
      const errorMessage = err instanceof Error ? err.message : 'Failed to analyze job description';
      setError({ 
        message: errorMessage,
        code: err instanceof Error && err.message.includes('400') ? 400 : 500
      });
      // Reset the last analyzed text on error so user can retry
      setLastAnalyzedText('');
      return null;
    } finally {
      setIsAnalyzing(false);
    }
  }, [lastAnalyzedText, lastAnalysis, isAnalyzing]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const clearAnalysis = useCallback(() => {
    setLastAnalysis(null);
    setError(null);
  }, []);

  return {
    analyzeJobDescription,
    isAnalyzing,
    error,
    lastAnalysis,
    clearError,
    clearAnalysis,
  };
};
