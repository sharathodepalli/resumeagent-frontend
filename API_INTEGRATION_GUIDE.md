# 🔌 SmartResume Agent - API Integration Guide

## 📋 Backend API Reference

**Base URL:** `http://localhost:8001`  
**Documentation:** `http://localhost:8001/docs` (Interactive Swagger UI)  
**API Status:** `http://localhost:8001/status`

---

## 🚀 Quick Start for Frontend Developers

### **1. Start the Backend Server**

```bash
cd /path/to/ResumeAgent
python quick_start.py
```

Server will be available at: `http://localhost:8001`

### **2. Test API Connection**

```bash
curl http://localhost:8001/health
# Expected: {"status": "healthy", "timestamp": "..."}
```

---

## 📡 Core API Endpoints

### **Resume Optimization Workflow**

#### **1. Optimize Resume** - `POST /api/optimize-resume`

**Purpose:** Main endpoint to start resume optimization process

**Request:**

```typescript
interface OptimizeResumeRequest {
  resume_file: File; // PDF, DOCX, or TXT file
  job_description: string; // Target job description text
  user_id?: string; // Optional user identifier
  options?: {
    include_keywords?: boolean;
    ats_optimization?: boolean;
    preserve_formatting?: boolean;
  };
}
```

**Response:**

```typescript
interface OptimizeResumeResponse {
  workflow_id: string; // Unique workflow identifier
  status: "processing" | "completed" | "failed";
  message: string;
  estimated_time: number; // Seconds
  progress: {
    current_step: string;
    completed_steps: string[];
    total_steps: number;
  };
}
```

**Frontend Implementation:**

```typescript
const optimizeResume = async (file: File, jobDescription: string) => {
  const formData = new FormData();
  formData.append("resume_file", file);
  formData.append("job_description", jobDescription);

  const response = await fetch("/api/optimize-resume", {
    method: "POST",
    body: formData,
  });

  return response.json();
};
```

#### **2. Get Workflow Status** - `GET /api/workflows/{workflow_id}`

**Purpose:** Track optimization progress and get results

**Response:**

```typescript
interface WorkflowStatus {
  id: string;
  status: "processing" | "completed" | "failed";
  progress_percentage: number;
  current_agent: string;
  steps_completed: WorkflowStep[];
  results?: {
    optimized_resume_url: string;
    keyword_analysis: KeywordAnalysis;
    ats_score: {
      original: number;
      optimized: number;
      improvement: number;
    };
    processing_time: number;
  };
  error_message?: string;
}

interface WorkflowStep {
  agent_name: string;
  step_name: string;
  status: "pending" | "processing" | "completed" | "failed";
  started_at?: string;
  completed_at?: string;
  output?: any;
}

interface KeywordAnalysis {
  extracted_keywords: {
    technical_skills: string[];
    soft_skills: string[];
    industry_terms: string[];
  };
  integration_report: {
    successfully_added: KeywordPlacement[];
    partially_added: KeywordPlacement[];
    not_added: KeywordFailure[];
  };
  keyword_score: number;
}

interface KeywordPlacement {
  keyword: string;
  location: string; // "summary", "skills", "experience_1", etc.
  context: string; // How it was integrated
  confidence: number; // 0-1 confidence score
}

interface KeywordFailure {
  keyword: string;
  reason: string;
  suggestion?: string;
}
```

**Frontend Implementation:**

```typescript
const useWorkflowStatus = (workflowId: string) => {
  const [status, setStatus] = useState<WorkflowStatus>();

  useEffect(() => {
    const pollStatus = async () => {
      try {
        const response = await fetch(`/api/workflows/${workflowId}`);
        const data = await response.json();
        setStatus(data);

        // Stop polling when completed or failed
        if (data.status === "completed" || data.status === "failed") {
          clearInterval(interval);
        }
      } catch (error) {
        console.error("Failed to fetch workflow status:", error);
      }
    };

    // Poll every 2 seconds
    const interval = setInterval(pollStatus, 2000);
    pollStatus(); // Initial call

    return () => clearInterval(interval);
  }, [workflowId]);

  return status;
};
```

#### **3. Download Optimized Resume** - `GET /api/workflows/{workflow_id}/download`

**Purpose:** Download the optimized resume file

**Response:** Binary file (PDF or DOCX)

**Frontend Implementation:**

```typescript
const downloadOptimizedResume = async (workflowId: string) => {
  const response = await fetch(`/api/workflows/${workflowId}/download`);
  const blob = await response.blob();

  // Create download link
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `optimized-resume-${workflowId}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};
```

### **User Management**

#### **4. Create User** - `POST /api/users`

**Request:**

```typescript
interface CreateUserRequest {
  email: string;
  name: string;
  preferences?: {
    default_format: "pdf" | "docx";
    notification_settings: boolean;
  };
}
```

**Response:**

```typescript
interface User {
  id: string;
  email: string;
  name: string;
  created_at: string;
  preferences: UserPreferences;
  usage_stats: {
    resumes_optimized: number;
    keywords_added: number;
    avg_ats_improvement: number;
  };
}
```

#### **5. Get User Workflows** - `GET /api/workflows?user_id={user_id}`

**Response:**

```typescript
interface UserWorkflows {
  workflows: WorkflowSummary[];
  total_count: number;
  pagination: {
    page: number;
    per_page: number;
    total_pages: number;
  };
}

interface WorkflowSummary {
  id: string;
  created_at: string;
  status: string;
  job_title?: string; // Extracted from job description
  company?: string; // Extracted from job description
  ats_score_improvement?: number;
  keywords_added?: number;
}
```

### **System Information**

#### **6. Health Check** - `GET /health`

**Response:**

```typescript
interface HealthStatus {
  status: "healthy" | "degraded" | "unhealthy";
  timestamp: string;
  version: string;
  database: "connected" | "disconnected";
  ai_agents: "ready" | "not_ready";
}
```

#### **7. System Status** - `GET /status`

**Response:**

```typescript
interface SystemStatus {
  uptime: number;
  active_workflows: number;
  total_resumes_processed: number;
  average_processing_time: number;
  ai_agents: {
    [agent_name: string]: {
      status: "active" | "inactive";
      queue_length: number;
      average_response_time: number;
    };
  };
  database: {
    connection_status: "connected" | "disconnected";
    total_users: number;
    total_workflows: number;
  };
}
```

---

## 🎯 Frontend State Management

### **Recommended State Structure**

```typescript
// Global app state
interface AppState {
  user: User | null;
  currentWorkflow: WorkflowStatus | null;
  workflowHistory: WorkflowSummary[];
  ui: {
    isUploading: boolean;
    uploadProgress: number;
    currentStep: "upload" | "job_description" | "processing" | "results";
    showKeywordAnalysis: boolean;
    showComparison: boolean;
  };
}

// Context providers
const AppProvider = ({ children }) => {
  const [state, setState] = useState<AppState>(initialState);

  return (
    <AppContext.Provider value={{ state, setState }}>
      {children}
    </AppContext.Provider>
  );
};
```

### **Custom Hooks for API Integration**

```typescript
// Resume optimization hook
const useResumeOptimization = () => {
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [workflowId, setWorkflowId] = useState<string | null>(null);

  const startOptimization = async (file: File, jobDescription: string) => {
    setIsOptimizing(true);
    try {
      const result = await optimizeResume(file, jobDescription);
      setWorkflowId(result.workflow_id);
      return result;
    } catch (error) {
      console.error("Optimization failed:", error);
      throw error;
    } finally {
      setIsOptimizing(false);
    }
  };

  return { startOptimization, isOptimizing, workflowId };
};

// User management hook
const useUser = () => {
  const [user, setUser] = useState<User | null>(null);
  const [workflows, setWorkflows] = useState<WorkflowSummary[]>([]);

  const createUser = async (userData: CreateUserRequest) => {
    const newUser = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    }).then((r) => r.json());

    setUser(newUser);
    return newUser;
  };

  const loadUserWorkflows = async (userId: string) => {
    const data = await fetch(`/api/workflows?user_id=${userId}`).then((r) =>
      r.json()
    );
    setWorkflows(data.workflows);
  };

  return { user, workflows, createUser, loadUserWorkflows };
};
```

---

## 🔄 Real-time Progress Implementation

### **Progress Polling Component**

```typescript
const ProgressTracker: React.FC<{ workflowId: string }> = ({ workflowId }) => {
  const status = useWorkflowStatus(workflowId);

  if (!status) return <div>Loading...</div>;

  return (
    <div className="progress-container">
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${status.progress_percentage}%` }}
        />
      </div>

      <div className="progress-details">
        <p>Processing Agent: {status.current_agent}</p>
        <p>Progress: {status.progress_percentage}%</p>

        <div className="steps">
          {status.steps_completed.map((step, index) => (
            <div key={index} className={`step ${step.status}`}>
              <span className="step-icon">
                {step.status === "completed"
                  ? "✅"
                  : step.status === "processing"
                  ? "🔄"
                  : "⏳"}
              </span>
              <span className="step-name">{step.step_name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
```

### **WebSocket Alternative (If Needed)**

```typescript
// If real-time updates are needed, implement WebSocket
const useWebSocketProgress = (workflowId: string) => {
  const [progress, setProgress] = useState<WorkflowStatus>();

  useEffect(() => {
    const ws = new WebSocket(`ws://localhost:8001/ws/workflow/${workflowId}`);

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setProgress(data);
    };

    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
      // Fallback to polling
    };

    return () => ws.close();
  }, [workflowId]);

  return progress;
};
```

---

## 🎨 Component Examples

### **File Upload Component**

```typescript
const FileUpload: React.FC = () => {
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = async (file: File) => {
    if (!file) return;

    setIsUploading(true);
    setUploadProgress(0);

    const formData = new FormData();
    formData.append("resume_file", file);

    try {
      const xhr = new XMLHttpRequest();

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          const progress = (event.loaded / event.total) * 100;
          setUploadProgress(progress);
        }
      };

      xhr.onload = () => {
        if (xhr.status === 200) {
          setUploadProgress(100);
          // Handle success
        }
      };

      xhr.open("POST", "/api/upload");
      xhr.send(formData);
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="file-upload">
      <Dropzone onDrop={handleFileUpload}>{/* Dropzone content */}</Dropzone>

      {isUploading && (
        <div className="upload-progress">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
          <p>{Math.round(uploadProgress)}% uploaded</p>
        </div>
      )}
    </div>
  );
};
```

### **Keyword Analysis Component**

```typescript
const KeywordAnalysis: React.FC<{ analysis: KeywordAnalysis }> = ({
  analysis,
}) => {
  return (
    <div className="keyword-analysis">
      <h3>🔍 Keyword Analysis Report</h3>

      {/* Successfully Added Keywords */}
      <div className="keyword-section">
        <h4>
          ✅ Successfully Added (
          {analysis.integration_report.successfully_added.length})
        </h4>
        <div className="keyword-grid">
          {analysis.integration_report.successfully_added.map((item, index) => (
            <div key={index} className="keyword-item success">
              <span className="keyword">{item.keyword}</span>
              <span className="location">→ {item.location}</span>
              <span className="confidence">
                {Math.round(item.confidence * 100)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Partially Added Keywords */}
      <div className="keyword-section">
        <h4>
          ⚠️ Partially Added (
          {analysis.integration_report.partially_added.length})
        </h4>
        <div className="keyword-grid">
          {analysis.integration_report.partially_added.map((item, index) => (
            <div key={index} className="keyword-item warning">
              <span className="keyword">{item.keyword}</span>
              <span className="location">→ {item.location}</span>
              <span className="context">{item.context}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Not Added Keywords */}
      <div className="keyword-section">
        <h4>❌ Not Added ({analysis.integration_report.not_added.length})</h4>
        <div className="keyword-grid">
          {analysis.integration_report.not_added.map((item, index) => (
            <div key={index} className="keyword-item error">
              <span className="keyword">{item.keyword}</span>
              <span className="reason">{item.reason}</span>
              {item.suggestion && (
                <span className="suggestion">💡 {item.suggestion}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
```

---

## 🔧 Environment Setup

### **Environment Variables**

```env
# Frontend Configuration
NEXT_PUBLIC_API_BASE_URL=http://localhost:8001
NEXT_PUBLIC_WS_URL=ws://localhost:8001
NEXT_PUBLIC_MAX_FILE_SIZE=10485760  # 10MB
NEXT_PUBLIC_SUPPORTED_FORMATS=pdf,docx,txt

# Development
NODE_ENV=development
```

### **TypeScript Configuration**

```json
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "es6"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"],
      "@/components/*": ["./src/components/*"],
      "@/hooks/*": ["./src/hooks/*"],
      "@/utils/*": ["./src/utils/*"],
      "@/types/*": ["./src/types/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

---

## 🚀 Getting Started Script

```bash
#!/bin/bash
# setup-frontend.sh

echo "🚀 Setting up SmartResume Agent Frontend..."

# Create Next.js project
npx create-next-app@latest smartresume-frontend --typescript --tailwind --eslint --app

cd smartresume-frontend

# Install additional dependencies
npm install @tanstack/react-query framer-motion react-dropzone react-hook-form lucide-react recharts react-highlight-words

# Install dev dependencies
npm install -D @types/react-highlight-words

# Create folder structure
mkdir -p src/{components,hooks,utils,types,constants}
mkdir -p src/components/{ui,forms,charts,layout}

echo "✅ Frontend setup complete!"
echo "📝 Next steps:"
echo "1. Copy API integration code"
echo "2. Implement components from UI specification"
echo "3. Test with backend API at http://localhost:8001"
```

---

This API integration guide provides all the technical details GitHub Copilot needs to build a fully functional frontend that communicates seamlessly with your SmartResume Agent backend.
