# 📁 SmartResume Frontend - Project Structure Guide

## 🎯 Complete Project Organization

This guide provides the exact folder structure and file organization that GitHub Copilot should create for the SmartResume Agent frontend.

---

## 📂 Recommended Folder Structure

```
smartresume-frontend/
├── public/
│   ├── icons/
│   │   ├── favicon.ico
│   │   ├── logo.svg
│   │   ├── upload-icon.svg
│   │   ├── keyword-icon.svg
│   │   └── ats-icon.svg
│   ├── images/
│   │   ├── hero-bg.jpg
│   │   ├── demo-resume.png
│   │   └── optimization-flow.svg
│   └── robots.txt
├── src/
│   ├── app/                        # Next.js 14 App Router
│   │   ├── globals.css            # Global styles with Tailwind
│   │   ├── layout.tsx             # Root layout component
│   │   ├── page.tsx               # Landing page (/)
│   │   ├── optimize/
│   │   │   ├── page.tsx           # Optimization workflow (/optimize)
│   │   │   └── layout.tsx         # Optimization layout
│   │   ├── results/
│   │   │   └── [workflowId]/
│   │   │       └── page.tsx       # Results page (/results/[id])
│   │   ├── dashboard/
│   │   │   ├── page.tsx           # User dashboard (/dashboard)
│   │   │   └── analytics/
│   │   │       └── page.tsx       # Analytics page (/dashboard/analytics)
│   │   └── api/                   # API route handlers (if needed)
│   │       └── upload/
│   │           └── route.ts       # File upload endpoint
│   ├── components/
│   │   ├── ui/                    # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── ProgressBar.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Tooltip.tsx
│   │   │   └── index.ts           # Export all UI components
│   │   ├── layout/                # Layout components
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Navigation.tsx
│   │   │   └── Sidebar.tsx
│   │   ├── forms/                 # Form components
│   │   │   ├── FileUpload.tsx
│   │   │   ├── JobDescriptionInput.tsx
│   │   │   ├── UserRegistration.tsx
│   │   │   └── OptimizationForm.tsx
│   │   ├── optimization/          # Optimization-specific components
│   │   │   ├── ProgressTracker.tsx
│   │   │   ├── KeywordAnalysis.tsx
│   │   │   ├── BeforeAfterComparison.tsx
│   │   │   ├── ResumeHighlighter.tsx
│   │   │   ├── ATSScoreDisplay.tsx
│   │   │   └── OptimizationResults.tsx
│   │   ├── dashboard/             # Dashboard components
│   │   │   ├── WorkflowHistory.tsx
│   │   │   ├── UserStats.tsx
│   │   │   ├── AnalyticsChart.tsx
│   │   │   └── QuickActions.tsx
│   │   └── common/               # Common components
│   │       ├── LoadingSpinner.tsx
│   │       ├── ErrorBoundary.tsx
│   │       ├── NotificationToast.tsx
│   │       └── ConfirmDialog.tsx
│   ├── hooks/                     # Custom React hooks
│   │   ├── useAPI.ts             # API integration hooks
│   │   ├── useWorkflowStatus.ts  # Workflow tracking
│   │   ├── useFileUpload.ts      # File upload management
│   │   ├── useUser.ts            # User management
│   │   ├── useLocalStorage.ts    # Local storage utilities
│   │   └── useDebounce.ts        # Debouncing utility
│   ├── utils/                     # Utility functions
│   │   ├── api.ts                # API client configuration
│   │   ├── formatters.ts         # Data formatting utilities
│   │   ├── validators.ts         # Form validation
│   │   ├── constants.ts          # App constants
│   │   ├── storage.ts            # Storage utilities
│   │   └── helpers.ts            # General helper functions
│   ├── types/                     # TypeScript type definitions
│   │   ├── api.ts                # API response types
│   │   ├── user.ts               # User-related types
│   │   ├── workflow.ts           # Workflow-related types
│   │   ├── common.ts             # Common shared types
│   │   └── index.ts              # Type exports
│   ├── contexts/                  # React Context providers
│   │   ├── AppContext.tsx        # Global app state
│   │   ├── UserContext.tsx       # User state management
│   │   ├── WorkflowContext.tsx   # Workflow state
│   │   └── ThemeContext.tsx      # Theme/UI preferences
│   ├── styles/                    # Additional stylesheets
│   │   ├── components.css        # Component-specific styles
│   │   ├── animations.css        # Animation definitions
│   │   └── utilities.css         # Utility classes
│   └── lib/                       # Third-party library configurations
│       ├── queryClient.ts        # React Query configuration
│       ├── analytics.ts          # Analytics setup
│       └── auth.ts               # Authentication setup (if needed)
├── .env.local                     # Environment variables
├── .env.example                   # Environment variables template
├── next.config.js                 # Next.js configuration
├── tailwind.config.js             # Tailwind CSS configuration
├── tsconfig.json                  # TypeScript configuration
├── package.json                   # Dependencies and scripts
├── README.md                      # Project documentation
└── .gitignore                     # Git ignore rules
```

---

## 🔧 Key Configuration Files

### **1. package.json**

```json
{
  "name": "smartresume-frontend",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit",
    "format": "prettier --write .",
    "test": "jest",
    "test:watch": "jest --watch"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "next": "^14.0.0",
    "typescript": "^5.0.0",
    "@tanstack/react-query": "^4.0.0",
    "framer-motion": "^10.0.0",
    "react-dropzone": "^14.0.0",
    "react-hook-form": "^7.0.0",
    "lucide-react": "^0.300.0",
    "recharts": "^2.8.0",
    "react-highlight-words": "^0.20.0",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "@types/react-highlight-words": "^0.16.4",
    "autoprefixer": "^10.0.1",
    "eslint": "^8",
    "eslint-config-next": "^14.0.0",
    "postcss": "^8",
    "prettier": "^3.0.0",
    "tailwindcss": "^3.3.0",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0"
  }
}
```

### **2. tailwind.config.js**

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eff6ff",
          100: "#dbeafe",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          900: "#1e3a8a",
        },
        success: {
          50: "#ecfdf5",
          100: "#d1fae5",
          500: "#10b981",
          600: "#059669",
          700: "#047857",
        },
        warning: {
          50: "#fffbeb",
          100: "#fef3c7",
          500: "#f59e0b",
          600: "#d97706",
        },
        error: {
          50: "#fef2f2",
          100: "#fee2e2",
          500: "#ef4444",
          600: "#dc2626",
        },
        keyword: {
          new: "#10b981",
          enhanced: "#f59e0b",
          strategic: "#3b82f6",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["Fira Code", "monospace"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
        "pulse-slow": "pulse 3s infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
```

### **3. next.config.js**

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ["localhost"],
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://localhost:8001/api/:path*",
      },
    ];
  },
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
};

module.exports = nextConfig;
```

---

## 📋 Component Implementation Guide

### **1. Core UI Components (src/components/ui/)**

#### **Button.tsx**

```typescript
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/helpers";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-primary-500 text-white hover:bg-primary-600",
        secondary:
          "border border-primary-500 text-primary-500 hover:bg-primary-50",
        success: "bg-success-500 text-white hover:bg-success-600",
        outline: "border border-gray-300 hover:bg-gray-50",
      },
      size: {
        sm: "h-9 px-3",
        md: "h-10 px-4 py-2",
        lg: "h-11 px-8",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button: React.FC<ButtonProps> = ({
  className,
  variant,
  size,
  ...props
}) => {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
};
```

#### **ProgressBar.tsx**

```typescript
interface ProgressBarProps {
  progress: number; // 0-100
  showPercentage?: boolean;
  className?: string;
  variant?: "primary" | "success" | "warning";
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  showPercentage = true,
  className,
  variant = "primary",
}) => {
  const getColorClass = () => {
    switch (variant) {
      case "success":
        return "bg-success-500";
      case "warning":
        return "bg-warning-500";
      default:
        return "bg-primary-500";
    }
  };

  return (
    <div className={cn("w-full", className)}>
      <div className="flex justify-between items-center mb-1">
        {showPercentage && (
          <span className="text-sm font-medium text-gray-700">
            {Math.round(progress)}%
          </span>
        )}
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div
          className={cn(
            "h-2.5 rounded-full transition-all duration-300 ease-out",
            getColorClass()
          )}
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>
    </div>
  );
};
```

### **2. Optimization Components (src/components/optimization/)**

#### **KeywordAnalysis.tsx**

```typescript
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { KeywordAnalysis as KeywordAnalysisType } from "@/types/workflow";

interface KeywordAnalysisProps {
  analysis: KeywordAnalysisType;
  showDetails?: boolean;
}

export const KeywordAnalysis: React.FC<KeywordAnalysisProps> = ({
  analysis,
  showDetails = false,
}) => {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        🎯 Keyword Integration Report
      </h3>

      {/* Successfully Added */}
      <div className="mb-6">
        <h4 className="font-medium text-success-600 mb-2 flex items-center gap-2">
          ✅ Successfully Added (
          {analysis.integration_report.successfully_added.length})
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {analysis.integration_report.successfully_added.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-2 bg-success-50 rounded-lg"
            >
              <Badge variant="success">{item.keyword}</Badge>
              <span className="text-sm text-gray-600">→ {item.location}</span>
              <span className="text-xs text-success-600">
                {Math.round(item.confidence * 100)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Partially Added */}
      {analysis.integration_report.partially_added.length > 0 && (
        <div className="mb-6">
          <h4 className="font-medium text-warning-600 mb-2 flex items-center gap-2">
            ⚠️ Partially Added (
            {analysis.integration_report.partially_added.length})
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {analysis.integration_report.partially_added.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-2 bg-warning-50 rounded-lg"
              >
                <Badge variant="warning">{item.keyword}</Badge>
                <span className="text-sm text-gray-600">→ {item.location}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Not Added */}
      {analysis.integration_report.not_added.length > 0 && (
        <div className="mb-4">
          <h4 className="font-medium text-error-600 mb-2 flex items-center gap-2">
            ❌ Not Added ({analysis.integration_report.not_added.length})
          </h4>
          <div className="space-y-2">
            {analysis.integration_report.not_added.map((item, index) => (
              <div key={index} className="p-2 bg-error-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <Badge variant="error">{item.keyword}</Badge>
                  <span className="text-sm text-error-600">{item.reason}</span>
                </div>
                {item.suggestion && (
                  <p className="text-xs text-gray-600 mt-1">
                    💡 {item.suggestion}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Keyword Score */}
      <div className="pt-4 border-t">
        <div className="flex items-center justify-between">
          <span className="font-medium">Overall Keyword Score:</span>
          <Badge
            variant={
              analysis.keyword_score >= 80
                ? "success"
                : analysis.keyword_score >= 60
                ? "warning"
                : "error"
            }
          >
            {Math.round(analysis.keyword_score)}%
          </Badge>
        </div>
      </div>
    </Card>
  );
};
```

### **3. Form Components (src/components/forms/)**

#### **FileUpload.tsx**

```typescript
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, File, X } from "lucide-react";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  acceptedTypes?: string[];
  maxSize?: number; // in bytes
  className?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  onFileSelect,
  acceptedTypes = [".pdf", ".docx", ".txt"],
  maxSize = 10 * 1024 * 1024, // 10MB
  className,
}) => {
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (file) {
        setSelectedFile(file);
        setIsUploading(true);

        // Simulate upload progress
        const interval = setInterval(() => {
          setUploadProgress((prev) => {
            if (prev >= 100) {
              clearInterval(interval);
              setIsUploading(false);
              onFileSelect(file);
              return 100;
            }
            return prev + 10;
          });
        }, 100);
      }
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        [".docx"],
      "text/plain": [".txt"],
    },
    maxSize,
    multiple: false,
  });

  const removeFile = () => {
    setSelectedFile(null);
    setUploadProgress(0);
  };

  return (
    <div className={className}>
      {!selectedFile ? (
        <div
          {...getRootProps()}
          className={cn(
            "border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer transition-colors",
            isDragActive
              ? "border-primary-500 bg-primary-50"
              : "hover:border-gray-400"
          )}
        >
          <input {...getInputProps()} />
          <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          {isDragActive ? (
            <p>Drop the resume file here...</p>
          ) : (
            <div>
              <p className="text-lg font-medium text-gray-900 mb-2">
                Upload your resume
              </p>
              <p className="text-sm text-gray-500 mb-4">
                Drag & drop or click to browse
              </p>
              <p className="text-xs text-gray-400">
                Supports: {acceptedTypes.join(", ")} • Max size:{" "}
                {maxSize / (1024 * 1024)}MB
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <File className="h-8 w-8 text-primary-500" />
              <div>
                <p className="font-medium text-gray-900">{selectedFile.name}</p>
                <p className="text-sm text-gray-500">
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>
            </div>
            <button
              onClick={removeFile}
              className="p-1 hover:bg-gray-100 rounded"
            >
              <X className="h-4 w-4 text-gray-500" />
            </button>
          </div>

          {isUploading && (
            <ProgressBar
              progress={uploadProgress}
              variant="primary"
              showPercentage={true}
            />
          )}

          {uploadProgress === 100 && !isUploading && (
            <div className="flex items-center gap-2 text-success-600">
              <span className="text-sm">✅ Upload complete</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
```

---

## 🔄 State Management Structure

### **Global App Context (src/contexts/AppContext.tsx)**

```typescript
interface AppState {
  user: User | null;
  currentWorkflow: WorkflowStatus | null;
  workflowHistory: WorkflowSummary[];
  ui: {
    isLoading: boolean;
    error: string | null;
    currentStep: "upload" | "job_description" | "processing" | "results";
    showMobileMenu: boolean;
  };
}

const initialState: AppState = {
  user: null,
  currentWorkflow: null,
  workflowHistory: [],
  ui: {
    isLoading: false,
    error: null,
    currentStep: "upload",
    showMobileMenu: false,
  },
};

export const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};
```

---

## 🚀 Implementation Priority

### **Phase 1: Core Structure (Week 1)**

1. Set up Next.js project with folder structure
2. Implement basic UI components (Button, Card, ProgressBar)
3. Create layout components (Header, Footer, Navigation)
4. Set up Tailwind CSS with custom design system

### **Phase 2: Core Functionality (Week 2-3)**

1. File upload component with drag & drop
2. Job description input form
3. Progress tracking components
4. API integration hooks
5. Basic optimization workflow

### **Phase 3: Advanced Features (Week 4-5)**

1. Keyword analysis and highlighting
2. Before/after comparison views
3. User dashboard and workflow history
4. Real-time progress updates
5. Results display and download

### **Phase 4: Polish & Testing (Week 6)**

1. Mobile responsiveness
2. Error handling and loading states
3. Accessibility improvements
4. Performance optimization
5. Testing and bug fixes

---

This project structure guide provides GitHub Copilot with a complete blueprint for organizing and implementing the SmartResume Agent frontend with proper separation of concerns and scalable architecture.
