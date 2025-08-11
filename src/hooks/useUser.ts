import { useState, useEffect } from "react";
import type { User, UserWorkflows, WorkflowSummary } from "@/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

export interface CreateUserRequest {
  email: string;
  name: string;
  preferences?: {
    default_format: "pdf" | "docx";
    notification_settings: boolean;
  };
}

export const useUser = () => {
  const [user, setUser] = useState<User | null>(null);
  const [workflows, setWorkflows] = useState<WorkflowSummary[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createUser = async (userData: CreateUserRequest): Promise<User> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        throw new Error(`User creation failed: ${response.statusText}`);
      }

      const newUser: User = await response.json();
      setUser(newUser);
      return newUser;
    } catch (err) {
      console.error("User creation failed:", err);
      const errorMessage = err instanceof Error ? err.message : "User creation failed";
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const loadUserWorkflows = async (userId: string, page: number = 1, perPage: number = 10) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/workflows?user_id=${userId}&page=${page}&per_page=${perPage}`
      );

      if (!response.ok) {
        throw new Error(`Failed to load workflows: ${response.statusText}`);
      }

      const data: UserWorkflows = await response.json();
      setWorkflows(data.workflows);
      return data;
    } catch (err) {
      console.error("Failed to load workflows:", err);
      const errorMessage = err instanceof Error ? err.message : "Failed to load workflows";
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    user,
    workflows,
    isLoading,
    error,
    createUser,
    loadUserWorkflows,
    setUser,
  };
};
