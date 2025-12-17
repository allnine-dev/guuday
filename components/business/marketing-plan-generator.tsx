"use client";

import { useState } from "react";
import { Sparkles, Target, Download, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { FeatureGate } from "@/components/subscription/feature-gate";

interface MarketingPlanData {
  businessName: string;
  industry: string;
  targetAudience: string;
  budget: string;
  goals: string[];
  channels: string[];
  timeline: string;
  uniqueValue: string;
}

export function MarketingPlanGenerator() {
  const [formData, setFormData] = useState<MarketingPlanData>({
    businessName: "",
    industry: "",
    targetAudience: "",
    budget: "",
    goals: [],
    channels: [],
    timeline: "",
    uniqueValue: "",
  });
  const [generatedPlan, setGeneratedPlan] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [showForm, setShowForm] = useState(true);

  const goalOptions = [
    "Increase brand awareness",
    "Generate leads",
    "Drive website traffic",
    "Boost sales",
    "Build customer loyalty",
    "Launch new product",
    "Enter new market",
    "Improve online presence"
  ];

  const channelOptions = [
    "Social Media (Facebook, Instagram)",
    "Google Ads",
    "Content Marketing",
    "Email Marketing",
    "SEO",
    "LinkedIn",
    "YouTube",
    "Influencer Marketing",
    "Print Advertising",
    "Local Events",
    "Referral Program",
    "Partnerships"
  ];

  const handleArrayChange = (field: 'goals' | 'channels', value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter(item => item !== value)
        : [...prev[field], value]
    }));
  };

  const handleGenerate = async () => {
    if (!formData.businessName || !formData.targetAudience || formData.goals.length === 0) {
      toast.error("Please fill in the required fields and select at least one goal");
      return;
    }

    setIsGenerating(true);
    try {
      const response = await fetch("/api/ai/business/marketing-plan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to generate marketing plan");
      }

      const data = await response.json();
      setGeneratedPlan(data.content);
      setShowForm(false);
      toast.success("Marketing plan generated successfully!");
    } catch (error) {
      console.error("Marketing plan generation error:", error);
      toast.error(error instanceof Error ? error.message : "Failed to generate marketing plan");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([generatedPlan], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `${formData.businessName || 'business'}-marketing-plan.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  if (!showForm && generatedPlan) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Your Marketing Plan</h3>
          <div className="flex space-x-3">
            <button
              onClick={handleDownload}
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
            >
              <Download className="w-4 h-4 mr-2" />
              Download
            </button>
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-green-600 bg-green-100 rounded-md hover:bg-green-200"
            >
              Edit Details
            </button>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="prose max-w-none">
            <pre className="whitespace-pre-wrap text-gray-700 font-sans text-sm leading-relaxed">
              {generatedPlan}
            </pre>
          </div>
        </div>
      </div>
    );
  }

  return (
    <FeatureGate feature="marketingPlans" showUsage={true}>
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex items-center mb-6">
          <Target className="w-6 h-6 text-green-600 mr-3" />
          <h3 className="text-lg font-semibold text-gray-900">AI Marketing Plan Generator</h3>
        </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Business Name *
            </label>
            <input
              type="text"
              value={formData.businessName}
              onChange={(e) => setFormData(prev => ({ ...prev, businessName: e.target.value }))}
              placeholder="Your business name"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Industry
            </label>
            <input
              type="text"
              value={formData.industry}
              onChange={(e) => setFormData(prev => ({ ...prev, industry: e.target.value }))}
              placeholder="e.g., Technology, Healthcare, Retail"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Target Audience *
          </label>
          <textarea
            value={formData.targetAudience}
            onChange={(e) => setFormData(prev => ({ ...prev, targetAudience: e.target.value }))}
            placeholder="Describe your ideal customers (demographics, interests, behaviors)"
            rows={3}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-green-500 focus:border-green-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Marketing Goals * (select all that apply)
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {goalOptions.map((goal) => (
              <button
                key={goal}
                onClick={() => handleArrayChange('goals', goal)}
                className={`px-3 py-2 text-sm text-left rounded-md border transition-colors ${
                  formData.goals.includes(goal)
                    ? 'bg-green-100 border-green-300 text-green-700'
                    : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {goal}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Preferred Marketing Channels (select up to 6)
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {channelOptions.map((channel) => (
              <button
                key={channel}
                onClick={() => handleArrayChange('channels', channel)}
                className={`px-3 py-2 text-sm text-left rounded-md border transition-colors ${
                  formData.channels.includes(channel)
                    ? 'bg-green-100 border-green-300 text-green-700'
                    : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
                disabled={!formData.channels.includes(channel) && formData.channels.length >= 6}
              >
                {channel}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Monthly Marketing Budget
            </label>
            <select
              value={formData.budget}
              onChange={(e) => setFormData(prev => ({ ...prev, budget: e.target.value }))}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-green-500 focus:border-green-500"
            >
              <option value="">Select budget range</option>
              <option value="under-500">Under $500</option>
              <option value="500-1000">$500 - $1,000</option>
              <option value="1000-2500">$1,000 - $2,500</option>
              <option value="2500-5000">$2,500 - $5,000</option>
              <option value="5000-10000">$5,000 - $10,000</option>
              <option value="over-10000">Over $10,000</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Campaign Timeline
            </label>
            <select
              value={formData.timeline}
              onChange={(e) => setFormData(prev => ({ ...prev, timeline: e.target.value }))}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-green-500 focus:border-green-500"
            >
              <option value="">Select timeline</option>
              <option value="1-month">1 month</option>
              <option value="3-months">3 months</option>
              <option value="6-months">6 months</option>
              <option value="12-months">12 months</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Unique Value Proposition
          </label>
          <textarea
            value={formData.uniqueValue}
            onChange={(e) => setFormData(prev => ({ ...prev, uniqueValue: e.target.value }))}
            placeholder="What makes your business unique? Why should customers choose you?"
            rows={3}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-green-500 focus:border-green-500"
          />
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="inline-flex items-center px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-green-600 to-teal-600 border border-transparent rounded-md shadow-sm hover:from-green-700 hover:to-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Generate Marketing Plan
            </>
          )}
        </button>
      </div>
    </div>
    </FeatureGate>
  );
}
