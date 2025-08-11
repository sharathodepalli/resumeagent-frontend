"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button, Card, Badge, ProgressBar } from "@/components/ui";
import {
  Plus,
  TrendingUp,
  Users,
  Award,
  Clock,
  Download,
  Eye,
  MoreHorizontal,
  Calendar,
  Target,
} from "lucide-react";

// Mock data - in real app this would come from API
const mockUserStats = {
  resumes_optimized: 12,
  keywords_added: 247,
  avg_ats_improvement: 42,
  success_rate: 94,
};

const mockWorkflows = [
  {
    id: "wf-001",
    created_at: "2025-01-08T10:30:00Z",
    status: "completed",
    job_title: "Senior Frontend Developer",
    company: "Google",
    ats_score_improvement: 35,
    keywords_added: 18,
    processing_time: 180,
  },
  {
    id: "wf-002",
    created_at: "2025-01-07T15:45:00Z",
    status: "completed",
    job_title: "Product Manager",
    company: "Microsoft",
    ats_score_improvement: 28,
    keywords_added: 15,
    processing_time: 165,
  },
  {
    id: "wf-003",
    created_at: "2025-01-06T09:15:00Z",
    status: "processing",
    job_title: "Data Scientist",
    company: "Netflix",
    ats_score_improvement: null,
    keywords_added: null,
    processing_time: null,
  },
  {
    id: "wf-004",
    created_at: "2025-01-05T14:20:00Z",
    status: "completed",
    job_title: "DevOps Engineer",
    company: "Amazon",
    ats_score_improvement: 52,
    keywords_added: 22,
    processing_time: 195,
  },
];

export default function DashboardPage() {
  const [user] = useState({ name: "John Doe", email: "john@example.com" });
  const [workflows] = useState(mockWorkflows);
  const [stats] = useState(mockUserStats);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge variant="success">Completed</Badge>;
      case "processing":
        return <Badge variant="warning">Processing</Badge>;
      case "failed":
        return <Badge variant="error">Failed</Badge>;
      default:
        return <Badge variant="gray">Unknown</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome back, {user.name}! 👋
            </h1>
            <p className="text-gray-600 mt-1">
              Track your resume optimizations and performance metrics
            </p>
          </div>

          <Link href="/optimize">
            <Button size="lg" className="btn-gradient text-white mt-4 md:mt-0">
              <Plus className="mr-2 h-5 w-5" />
              New Optimization
            </Button>
          </Link>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Resumes Optimized</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.resumes_optimized}
                </p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Keywords Added</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.keywords_added}
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <Target className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg. ATS Improvement</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.avg_ats_improvement}%
                </p>
              </div>
              <div className="p-3 bg-purple-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Success Rate</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.success_rate}%
                </p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Award className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* Recent Optimizations */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Recent Optimizations
            </h2>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>

          <div className="space-y-4">
            {workflows.map((workflow) => (
              <div
                key={workflow.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-medium text-gray-900">
                        {workflow.job_title}
                      </h3>
                      {getStatusBadge(workflow.status)}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {formatDate(workflow.created_at)}
                      </span>
                      {workflow.company && <span>• {workflow.company}</span>}
                      {workflow.processing_time && (
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {Math.round(workflow.processing_time / 60)}m{" "}
                          {workflow.processing_time % 60}s
                        </span>
                      )}
                    </div>
                  </div>

                  {workflow.status === "completed" &&
                    workflow.ats_score_improvement && (
                      <div className="text-right">
                        <div className="text-sm text-gray-600">
                          ATS Improvement
                        </div>
                        <div className="text-lg font-semibold text-success-600">
                          +{workflow.ats_score_improvement}%
                        </div>
                      </div>
                    )}

                  {workflow.status === "processing" && (
                    <div className="flex items-center gap-2">
                      <ProgressBar
                        progress={65}
                        variant="primary"
                        showPercentage={false}
                        className="w-24"
                      />
                      <span className="text-sm text-gray-600">65%</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 ml-4">
                  {workflow.status === "completed" && (
                    <>
                      <Link href={`/results/${workflow.id}`}>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                      </Link>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                    </>
                  )}

                  {workflow.status === "processing" && (
                    <Link href={`/results/${workflow.id}`}>
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        Track
                      </Button>
                    </Link>
                  )}

                  <Button variant="outline" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {workflows.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 text-4xl mb-4">📄</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No optimizations yet
              </h3>
              <p className="text-gray-600 mb-6">
                Start by uploading your resume and target job description
              </p>
              <Link href="/optimize">
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Create First Optimization
                </Button>
              </Link>
            </div>
          )}
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Quick Actions
            </h3>
            <div className="space-y-3">
              <Link href="/optimize">
                <Button variant="outline" className="w-full justify-start">
                  <Plus className="mr-2 h-4 w-4" />
                  Start New Optimization
                </Button>
              </Link>
              <Button variant="outline" className="w-full justify-start">
                <TrendingUp className="mr-2 h-4 w-4" />
                View Analytics
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="mr-2 h-4 w-4" />
                Download All Resumes
              </Button>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Tips & Insights
            </h3>
            <div className="space-y-3 text-sm">
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="font-medium text-blue-800">💡 Pro Tip</p>
                <p className="text-blue-700">
                  Optimize your resume for each specific job to increase your
                  ATS score by up to 40%
                </p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="font-medium text-green-800">🎯 Best Practice</p>
                <p className="text-green-700">
                  Include industry-specific keywords and technical skills
                  mentioned in the job description
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
