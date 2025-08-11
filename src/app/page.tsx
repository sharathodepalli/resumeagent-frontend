"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button, Card, Badge } from "@/components/ui";
import { FileUpload } from "@/components/forms/FileUpload";
import {
  Upload,
  Target,
  Brain,
  Download,
  CheckCircle,
  Star,
  TrendingUp,
  Users,
  Award,
  ArrowRight,
  Play,
} from "lucide-react";

export default function HomePage() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Optimization",
      description:
        "Advanced algorithms analyze and optimize your resume for maximum ATS compatibility",
      gradient: "from-blue-500 to-purple-600",
    },
    {
      icon: Target,
      title: "Keyword Transparency",
      description:
        "See exactly which keywords are added and where they're placed in your resume",
      gradient: "from-green-500 to-blue-500",
    },
    {
      icon: TrendingUp,
      title: "ATS Score Tracking",
      description:
        "Real-time ATS compatibility scoring with before/after comparisons",
      gradient: "from-purple-500 to-pink-500",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Upload Resume",
      description: "Upload your current resume in PDF, DOCX, or TXT format",
      icon: Upload,
    },
    {
      number: "02",
      title: "Job Description",
      description:
        "Paste the target job description to extract relevant keywords",
      icon: Target,
    },
    {
      number: "03",
      title: "AI Processing",
      description:
        "Our AI agents optimize your resume with transparent keyword integration",
      icon: Brain,
    },
    {
      number: "04",
      title: "Download Results",
      description:
        "Get your optimized resume with detailed analysis and improvement report",
      icon: Download,
    },
  ];

  const stats = [
    { label: "Resumes Optimized", value: "10,000+", icon: Users },
    { label: "Average ATS Score Improvement", value: "45%", icon: TrendingUp },
    { label: "Success Rate", value: "94%", icon: Award },
    { label: "User Satisfaction", value: "4.9/5", icon: Star },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 via-white to-purple-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="primary" className="w-fit">
                  🚀 AI-Powered Resume Optimization
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                  Optimize Your Resume for{" "}
                  <span className="text-gradient">Any Job</span> in Minutes
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  AI-powered resume optimization with complete keyword
                  transparency and ATS scoring. See exactly how your resume
                  improves.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="btn-gradient text-white">
                  Start Optimizing Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Demo
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div key={index} className="text-center">
                      <div className="inline-flex items-center justify-center w-10 h-10 bg-primary-100 rounded-lg mb-2">
                        <Icon className="h-5 w-5 text-primary-600" />
                      </div>
                      <div className="font-bold text-lg text-gray-900">
                        {stat.value}
                      </div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Upload */}
            <div className="space-y-6">
              <Card className="p-8">
                <h3 className="text-xl font-semibold mb-4 text-center">
                  Quick Start - Upload Your Resume
                </h3>
                <FileUpload onFileSelect={setUploadedFile} className="mb-4" />
                {uploadedFile && (
                  <Link href="/optimize">
                    <Button className="w-full btn-gradient text-white">
                      Continue to Job Description
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                )}
              </Card>

              <div className="text-center text-sm text-gray-500">
                ✅ No account required • ⚡ Results in minutes • 🔒 Secure &
                private
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="primary" className="w-fit mx-auto">
              ✨ Key Features
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
              Why Choose SmartResume Agent?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete transparency, real-time progress tracking, and
              professional results that get you noticed by ATS systems and
              hiring managers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} variant="hover" className="text-center p-8">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-2xl mb-6`}
                  >
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="primary" className="w-fit mx-auto">
              🔄 Simple Process
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Four simple steps to transform your resume with AI-powered
              optimization
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative">
                  <Card className="text-center p-6 h-full">
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <div className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                    </div>
                    <div className="pt-4">
                      <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg mb-4">
                        <Icon className="h-6 w-6 text-primary-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </Card>

                  {/* Connector Line */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gray-300" />
                  )}
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link href="/optimize">
              <Button size="lg" className="btn-gradient text-white">
                Start Your Optimization
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800">
        <div className="container mx-auto px-4 text-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Ready to Land Your Dream Job?
            </h2>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto">
              Join thousands of job seekers who have successfully optimized
              their resumes with complete transparency and amazing results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/optimize">
                <Button size="lg" variant="secondary">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-primary-600"
              >
                View Sample Results
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
