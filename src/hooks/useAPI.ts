import { useState, useEffect } from "react";
import type { WorkflowStatus } from "@/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";
const POLLING_INTERVAL = 2000; // 2 seconds

export const useWorkflowStatus = (workflowId: string | null) => {
  const [status, setStatus] = useState<WorkflowStatus | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!workflowId) return;

    let interval: NodeJS.Timeout;
    
    const fetchStatus = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        const response = await fetch(`${API_BASE_URL}/api/workflows/${workflowId}`);
        
        if (!response.ok) {
          throw new Error(`Failed to fetch workflow status: ${response.statusText}`);
        }

        const data: WorkflowStatus = await response.json();
        setStatus(data);

        // Stop polling when completed or failed
        if (data.status === "completed" || data.status === "failed") {
          clearInterval(interval);
        }
      } catch (err) {
        console.error("Failed to fetch workflow status:", err);
        setError(err instanceof Error ? err.message : "Unknown error occurred");
        clearInterval(interval);
      } finally {
        setIsLoading(false);
      }
    };

    // Initial fetch
    fetchStatus();

    // Set up polling if still processing
    interval = setInterval(fetchStatus, POLLING_INTERVAL);

    return () => clearInterval(interval);
  }, [workflowId]);

  return { status, isLoading, error };
};

export const useResumeOptimization = () => {
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [workflowId, setWorkflowId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startOptimization = async (file: File, jobDescription: string) => {
    setIsOptimizing(true);
    setError(null);
    
    try {
      // Debug logging
      console.log("Starting optimization with:", {
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type,
        jobDescriptionLength: jobDescription.length
      });

      // Create FormData for file upload
      const formData = new FormData();
      formData.append("resume_file", file);
      formData.append("user_id", "frontend-user"); // Add default user_id

      // Add job_description as query parameter instead of form data
      const url = new URL(`${API_BASE_URL}/api/optimize-resume`);
      url.searchParams.append("job_description", jobDescription);

      // Log FormData contents
      for (let [key, value] of formData.entries()) {
        console.log(`FormData ${key}:`, value instanceof File ? `File: ${value.name}` : value);
      }
      console.log("Request URL:", url.toString());

      const response = await fetch(url.toString(), {
        method: "POST",
        body: formData,
      });

      console.log("Response status:", response.status);
      console.log("Response headers:", Object.fromEntries(response.headers.entries()));

      if (!response.ok) {
        // Get error details from response
        const errorText = await response.text();
        console.error("Error response body:", errorText);
        
        try {
          const errorJson = JSON.parse(errorText);
          throw new Error(`Optimization failed (${response.status}): ${errorJson.detail || errorJson.message || response.statusText}`);
        } catch {
          throw new Error(`Optimization failed (${response.status}): ${errorText || response.statusText}`);
        }
      }

      const result = await response.json();
      console.log("Optimization started successfully:", {
        workflowId: result.workflow_id,
        status: result.status,
        message: result.message,
        estimatedTime: result.estimated_time
      });
      setWorkflowId(result.workflow_id);
      return result;
    } catch (err) {
      console.error("Optimization failed:", err);
      const errorMessage = err instanceof Error ? err.message : "Failed to start optimization";
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsOptimizing(false);
    }
  };

  const downloadResult = async (workflowId: string, filename?: string) => {
    try {
      console.log("Attempting to download optimized resume for workflow:", workflowId);
      
      const response = await fetch(`${API_BASE_URL}/api/workflows/${workflowId}/download`);
      
      if (!response.ok) {
        console.error("Download request failed:", {
          status: response.status,
          statusText: response.statusText,
          headers: Object.fromEntries(response.headers.entries())
        });
        throw new Error(`Download failed (${response.status}): ${response.statusText}`);
      }

      // Check content type to determine file format
      const contentType = response.headers.get('content-type');
      const contentDisposition = response.headers.get('content-disposition');
      
      console.log("Download response headers:", {
        contentType,
        contentDisposition
      });

      // Extract filename from content-disposition header if available
      let downloadFilename = filename;
      if (contentDisposition && contentDisposition.includes('filename=')) {
        const filenameMatch = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
        if (filenameMatch) {
          downloadFilename = filenameMatch[1].replace(/['"]/g, '');
          console.log("Using filename from backend header:", downloadFilename);
        }
      }

      // Use simple fallback WITHOUT adding any extensions - backend handles this
      if (!downloadFilename) {
        downloadFilename = `optimized-resume-${workflowId}`;
        console.log("Using fallback filename (no extension added):", downloadFilename);
      }

      const blob = await response.blob();
      console.log("Download blob created:", {
        size: blob.size,
        type: blob.type,
        filename: downloadFilename
      });
      
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = downloadFilename;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      console.log("Download completed successfully:", downloadFilename);
    } catch (err) {
      console.error("Download failed:", err);
      throw err;
    }
  };

  return {
    startOptimization,
    downloadResult,
    isOptimizing,
    workflowId,
    error,
  };
};
