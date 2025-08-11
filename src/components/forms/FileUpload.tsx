import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, File, X, AlertCircle } from "lucide-react";
import { Card, Button, ProgressBar } from "@/components/ui";

const MAX_FILE_SIZE = parseInt(
  process.env.NEXT_PUBLIC_MAX_FILE_SIZE || "10485760"
); // 10MB
const ACCEPTED_TYPES = {
  "application/pdf": [".pdf"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [
    ".docx",
  ],
  "text/plain": [".txt"],
};

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  className?: string;
  disabled?: boolean;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  onFileSelect,
  className = "",
  disabled = false,
}) => {
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateFile = (file: File): { isValid: boolean; error?: string } => {
    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      return {
        isValid: false,
        error: `File size must be less than ${Math.round(MAX_FILE_SIZE / (1024 * 1024))}MB`,
      };
    }

    // Check file type
    const fileExtension = file.name.split(".").pop()?.toLowerCase();
    const supportedExtensions = [".pdf", ".docx", ".txt"];
    if (
      !fileExtension ||
      !supportedExtensions.some((ext) => ext.includes(fileExtension))
    ) {
      return {
        isValid: false,
        error: `Unsupported file type. Please upload: PDF, DOCX, or TXT files`,
      };
    }

    return { isValid: true };
  };

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;

      const validation = validateFile(file);
      if (!validation.isValid) {
        setError(validation.error || "Invalid file");
        return;
      }

      setError(null);
      setSelectedFile(file);
      setIsUploading(true);
      setUploadProgress(0);

      // Simulate upload progress
      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsUploading(false);
            // Use setTimeout to defer the callback to the next tick
            setTimeout(() => onFileSelect(file), 0);
            return 100;
          }
          return prev + 10;
        });
      }, 100);
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive, fileRejections } =
    useDropzone({
      onDrop,
      accept: ACCEPTED_TYPES,
      maxSize: MAX_FILE_SIZE,
      multiple: false,
      disabled: disabled || isUploading,
    });

  const removeFile = () => {
    setSelectedFile(null);
    setUploadProgress(0);
    setError(null);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  // Handle file rejection errors
  React.useEffect(() => {
    if (fileRejections.length > 0) {
      const rejection = fileRejections[0];
      if (rejection.errors[0]) {
        setError(rejection.errors[0].message);
      }
    }
  }, [fileRejections]);

  return (
    <div className={className}>
      {!selectedFile ? (
        <Card className="border-2 border-dashed border-gray-300 hover:border-primary-400 transition-colors">
          <div
            {...getRootProps()}
            className={`p-8 text-center cursor-pointer transition-colors ${
              isDragActive
                ? "border-primary-500 bg-primary-50"
                : disabled
                  ? "cursor-not-allowed opacity-50"
                  : "hover:bg-gray-50"
            }`}
          >
            <input {...getInputProps()} />
            <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            {isDragActive ? (
              <p className="text-lg font-medium text-primary-600">
                Drop the resume file here...
              </p>
            ) : (
              <div>
                <p className="text-lg font-medium text-gray-900 mb-2">
                  Upload your resume
                </p>
                <p className="text-sm text-gray-500 mb-4">
                  Drag & drop or click to browse
                </p>
                <p className="text-xs text-gray-400">
                  Supports: PDF, DOCX, TXT • Max size:{" "}
                  {Math.round(MAX_FILE_SIZE / (1024 * 1024))}MB
                </p>
              </div>
            )}
          </div>
        </Card>
      ) : (
        <Card>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <File className="h-8 w-8 text-primary-500" />
              <div>
                <p className="font-medium text-gray-900">{selectedFile.name}</p>
                <p className="text-sm text-gray-500">
                  {formatFileSize(selectedFile.size)}
                </p>
              </div>
            </div>
            {!isUploading && (
              <Button
                onClick={removeFile}
                variant="outline"
                size="sm"
                className="p-2"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>

          {isUploading && (
            <div className="mb-4">
              <ProgressBar
                progress={uploadProgress}
                variant="primary"
                showPercentage={true}
                animated={true}
              />
            </div>
          )}

          {uploadProgress === 100 && !isUploading && (
            <div className="flex items-center gap-2 text-success-600">
              <span className="text-sm font-medium">✅ Upload complete</span>
            </div>
          )}
        </Card>
      )}

      {error && (
        <div className="mt-3 p-3 bg-error-50 border border-error-200 rounded-md">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-error-500" />
            <span className="text-sm text-error-700">{error}</span>
          </div>
        </div>
      )}
    </div>
  );
};
