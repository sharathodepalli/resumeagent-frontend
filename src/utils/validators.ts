import { SUPPORTED_FILE_TYPES, MAX_FILE_SIZE } from "./constants";

export function validateFile(file: File): { isValid: boolean; error?: string } {
  // Check file size
  if (file.size > MAX_FILE_SIZE) {
    return {
      isValid: false,
      error: `File size must be less than ${Math.round(MAX_FILE_SIZE / (1024 * 1024))}MB`,
    };
  }

  // Check file type
  const fileExtension = file.name.split('.').pop()?.toLowerCase();
  if (!fileExtension || !SUPPORTED_FILE_TYPES.includes(fileExtension)) {
    return {
      isValid: false,
      error: `Unsupported file type. Please upload: ${SUPPORTED_FILE_TYPES.join(", ")}`,
    };
  }

  return { isValid: true };
}

export function validateJobDescription(description: string): { isValid: boolean; error?: string } {
  if (!description.trim()) {
    return {
      isValid: false,
      error: "Job description cannot be empty",
    };
  }

  if (description.length < 50) {
    return {
      isValid: false,
      error: "Job description must be at least 50 characters long",
    };
  }

  if (description.length > 10000) {
    return {
      isValid: false,
      error: "Job description must be less than 10,000 characters",
    };
  }

  return { isValid: true };
}

export function validateEmail(email: string): { isValid: boolean; error?: string } {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!email.trim()) {
    return {
      isValid: false,
      error: "Email is required",
    };
  }

  if (!emailRegex.test(email)) {
    return {
      isValid: false,
      error: "Please enter a valid email address",
    };
  }

  return { isValid: true };
}
