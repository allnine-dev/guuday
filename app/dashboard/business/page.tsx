"use client";

import { useState } from "react";
import { BusinessPlanGenerator } from "@/components/business/business-plan-generator";
import { BrandVoiceGenerator } from "@/components/business/brand-voice-generator";
import { MarketingPlanGenerator } from "@/components/business/marketing-plan-generator";
import {
  FileText,
  Megaphone,
  Target,
  BookOpen,
  Users,
  TrendingUp,
  CheckCircle,
  ExternalLink
} from "lucide-react";

export default function BusinessPage() {
  const [activeTab, setActiveTab] = useState<'guide' | 'plan' | 'brand' | 'marketing'>('guide');

  const businessSteps = [
    {
      title: "Validate Your Business Idea",
      description: "Research your market, identify your target audience, and validate demand for your product or service.",
      icon: <CheckCircle className="w-5 h-5 text-green-600" />,
    },
    {
      title: "Create a Business Plan",
      description: "Develop a comprehensive roadmap that outlines your business goals, strategies, and financial projections.",
      icon: <FileText className="w-5 h-5 text-blue-600" />,
    },
    {
      title: "Choose Your Business Structure",
      description: "Select the right legal structure (LLC, Corporation, etc.) based on your needs and tax implications.",
      icon: <Users className="w-5 h-5 text-purple-600" />,
    },
    {
      title: "Register Your Business",
      description: "File the necessary paperwork with government agencies and obtain required licenses and permits.",
      icon: <BookOpen className="w-5 h-5 text-indigo-600" />,
    },
    {
      title: "Develop Your Brand",
      description: "Create a strong brand identity including your logo, brand voice, and marketing materials.",
      icon: <Megaphone className="w-5 h-5 text-pink-600" />,
    },
    {
      title: "Launch & Market",
      description: "Execute your marketing plan, launch your business, and start acquiring customers.",
      icon: <TrendingUp className="w-5 h-5 text-green-600" />,
    },
  ];

  const partners = [
    {
      name: "Tailor Brands",
      description: "Complete business formation services including LLC setup, logos, and branding tools.",
      url: "https://www.tailorbrands.com/",
      category: "Business Formation & Branding"
    },
    {
      name: "LegalZoom",
      description: "Legal services for business formation, contracts, and compliance.",
      url: "https://www.legalzoom.com/",
      category: "Legal Services"
    },
    {
      name: "QuickBooks",
      description: "Accounting and bookkeeping software for small businesses.",
      url: "https://quickbooks.intuit.com/",
      category: "Accounting & Finance"
    },
    {
      name: "Shopify",
      description: "E-commerce platform to build and manage your online store.",
      url: "https://www.shopify.com/",
      category: "E-commerce"
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
          🌤️ Guuday Business
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
          Your comprehensive guide to starting and growing a successful business,
          powered by AI tools and expert resources.
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'guide', label: 'Business Guide', icon: BookOpen },
            { id: 'plan', label: 'Business Plan', icon: FileText },
            { id: 'brand', label: 'Brand Voice', icon: Megaphone },
            { id: 'marketing', label: 'Marketing Plan', icon: Target },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as any)}
              className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === id
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Icon className="w-4 h-4 mr-2" />
              {label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="mt-8">
        {activeTab === 'guide' && (
          <div className="space-y-8">
            {/* Business Steps */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Your Step-by-Step Guide to Starting a Business
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {businessSteps.map((step, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        {step.icon}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {index + 1}. {step.title}
                        </h3>
                        <p className="text-gray-600 text-sm">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Partners */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Recommended Business Partners
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {partners.map((partner, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                          {partner.name}
                        </h3>
                        <p className="text-sm text-indigo-600 mb-2">
                          {partner.category}
                        </p>
                        <p className="text-gray-600 text-sm mb-4">
                          {partner.description}
                        </p>
                        <a
                          href={partner.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800"
                        >
                          Learn more
                          <ExternalLink className="w-3 h-3 ml-1" />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Disclaimer */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">
                Important Disclaimer
              </h3>
              <p className="text-yellow-700 text-sm">
                The information provided here is for educational purposes only and is not intended
                to be a substitute for professional legal, financial, or business advice. Always
                consult with qualified professionals before making any business decisions.
                Partner recommendations are provided for informational purposes and do not
                constitute endorsements.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'plan' && <BusinessPlanGenerator />}
        {activeTab === 'brand' && <BrandVoiceGenerator />}
        {activeTab === 'marketing' && <MarketingPlanGenerator />}
      </div>
    </div>
  );
}
