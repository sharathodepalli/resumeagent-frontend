# SmartResume Agent Frontend

A modern, AI-powered resume optimization platform built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Features

- **AI-Powered Optimization**: Advanced algorithms analyze and optimize resumes for ATS compatibility
- **Keyword Transparency**: Complete visibility into keyword extraction and integration
- **Real-time Progress Tracking**: Live updates during AI processing with detailed step-by-step progress
- **Before/After Analysis**: Comprehensive comparison showing exact improvements
- **Mobile Responsive**: Perfect experience on all devices
- **Professional Design**: Corporate-friendly interface suitable for business users

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks + Context
- **File Upload**: react-dropzone
- **Icons**: Lucide React
- **API Integration**: Native fetch with custom hooks

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🌐 Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8001
NEXT_PUBLIC_MAX_FILE_SIZE=10485760
NEXT_PUBLIC_SUPPORTED_FORMATS=pdf,docx,txt
```

## 🔄 API Integration

This frontend integrates with the SmartResume Agent backend running at `http://localhost:8001`.

### Key API Endpoints:

- `POST /api/optimize-resume` - Start optimization process
- `GET /api/workflows/{id}` - Get workflow status and results
- `GET /api/workflows/{id}/download` - Download optimized resume

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Landing page
│   ├── optimize/          # Optimization workflow
│   └── results/[id]/      # Results display
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── forms/            # Form components
│   ├── layout/           # Layout components
│   └── optimization/     # Optimization-specific components
├── hooks/                # Custom React hooks
├── types/                # TypeScript type definitions
└── utils/                # Utility functions
```

## 🎨 Key Components

### Core UI Components

- `Button` - Styled button with variants and loading states
- `Card` - Container component with shadow and hover effects
- `ProgressBar` - Animated progress indicator
- `Badge` - Status and category indicators
- `LoadingSpinner` - Loading state indicator

### Form Components

- `FileUpload` - Drag & drop file upload with validation
- `JobDescriptionInput` - Text area with keyword extraction preview

### Optimization Components

- `ProgressTracker` - Real-time workflow progress display
- `KeywordAnalysis` - Detailed keyword integration report

## 🔍 Features Breakdown

### 1. Landing Page (`/`)

- Hero section with value proposition
- Feature highlights with icons and descriptions
- How-it-works process explanation
- Quick-start file upload
- Statistics and social proof

### 2. Optimization Workflow (`/optimize`)

- Multi-step wizard interface
- File upload with drag & drop
- Job description input with keyword preview
- Review and confirmation step
- Real-time processing with progress tracking

### 3. Results Page (`/results/[id]`)

- ATS score improvement display
- Detailed keyword integration analysis
- Success/failure reporting for each keyword
- Download functionality for optimized resume
- Recommendations for next steps

## 🎯 User Experience Features

### Keyword Transparency System

- **Extraction Display**: Shows all keywords found in job description
- **Integration Tracking**: Real-time status of keyword placement
- **Success/Failure Reporting**: Detailed explanations for each keyword
- **Visual Highlighting**: Color-coded keyword status indicators

### Progress Tracking

- **Multi-step Progress Bar**: Visual representation of completion
- **Agent Activity Display**: Shows which AI agent is currently working
- **Step-by-step Updates**: Detailed progress for each processing phase
- **Time Estimation**: Estimated completion time

### Responsive Design

- **Mobile-first approach**: Optimized for all screen sizes
- **Touch-friendly interactions**: Appropriate touch targets
- **Collapsible navigation**: Mobile-optimized menu system
- **Adaptive layouts**: Content adjusts to screen size

## 🔧 Development

### Running Locally

1. **Start the backend server** (required):

   ```bash
   cd /path/to/ResumeAgent
   python quick_start.py
   ```

2. **Start the frontend**:

   ```bash
   npm run dev
   ```

3. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8001
   - API Docs: http://localhost:8001/docs

### Code Quality

```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Formatting
npm run format
```

## 🚀 Deployment

### Build Commands

```bash
# Production build
npm run build

# Start production server
npm start
```

### Environment Setup

- Set `NEXT_PUBLIC_API_BASE_URL` to your production API URL
- Configure file size limits as needed
- Set up proper CORS on the backend for your domain

## 📊 Performance Features

- **Optimized Bundle**: Tree-shaking and code splitting
- **Image Optimization**: Next.js automatic image optimization
- **Lazy Loading**: Components loaded on demand
- **Caching**: Intelligent API response caching
- **Progressive Enhancement**: Works with JavaScript disabled

## 🔐 Security

- **File Validation**: Client-side file type and size validation
- **Input Sanitization**: Secure handling of user inputs
- **API Error Handling**: Graceful error handling and user feedback
- **CORS Protection**: Proper cross-origin request handling

## 📝 API Integration Examples

### File Upload

```typescript
const handleFileUpload = async (file: File, jobDescription: string) => {
  const formData = new FormData();
  formData.append("resume_file", file);
  formData.append("job_description", jobDescription);

  const response = await fetch("/api/optimize-resume", {
    method: "POST",
    body: formData,
  });

  const result = await response.json();
  return result.workflow_id;
};
```

### Real-time Progress

```typescript
const useWorkflowStatus = (workflowId: string) => {
  useEffect(() => {
    const interval = setInterval(async () => {
      const response = await fetch(`/api/workflows/${workflowId}`);
      const status = await response.json();
      setStatus(status);

      if (status.status === "completed") {
        clearInterval(interval);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [workflowId]);
};
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Add tests if applicable
5. Commit: `git commit -m 'Add feature'`
6. Push: `git push origin feature-name`
7. Open a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:

- Create an issue in the repository
- Contact the development team
- Check the API documentation at `/docs`

---

Built with ❤️ for job seekers worldwide. Transform your career with AI-powered resume optimization!
