"use client";

import { useState } from "react";
import { Sparkles, Megaphone, Copy, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { FeatureGate } from "@/components/subscription/feature-gate";

interface BrandVoiceData {
  businessName: string;
  industry: string;
  targetAudience: string;
  personality: string[];
  values: string;
  tone: string;
  competitors: string;
}

export function BrandVoiceGenerator() {
  const [formData, setFormData] = useState<BrandVoiceData>({
    businessName: "",
    industry: "",
    targetAudience: "",
    personality: [],
    values: "",
    tone: "",
    competitors: "",
  });
  const [generatedVoice, setGeneratedVoice] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [showForm, setShowForm] = useState(true);

  const personalityOptions = [
    "Professional", "Friendly", "Innovative", "Trustworthy", "Playful",
    "Authoritative", "Approachable", "Creative", "Reliable", "Bold",
    "Caring", "Expert", "Energetic", "Sophisticated", "Down-to-earth"
  ];

  const handlePersonalityChange = (personality: string) => {
    setFormData(prev => ({
      ...prev,
      personality: prev.personality.includes(personality)
        ? prev.personality.filter(p => p !== personality)
        : [...prev.personality, personality]
    }));
  };

  const handleGenerate = async () => {
    if (!formData.businessName || !formData.industry || !formData.targetAudience) {
      toast.error("Please fill in the required fields");
      return;
    }

    setIsGenerating(true);
    try {
      const response = await fetch("/api/ai/business/brand-voice", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to generate brand voice");
      }

      const data = await response.json();
      setGeneratedVoice(data.content);
      setShowForm(false);
      toast.success("Brand voice generated successfully!");
    } catch (error) {
      console.error("Brand voice generation error:", error);
      toast.error(error instanceof Error ? error.message : "Failed to generate brand voice");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedVoice);
    toast.success("Brand voice copied to clipboard!");
  };

  if (!showForm && generatedVoice) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Your Brand Voice Guide</h3>
          <div className="flex space-x-3">
            <button
              onClick={handleCopy}
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
            >
              <Copy className="w-4 h-4 mr-2" />
              Copy
            </button>
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-indigo-600 bg-indigo-100 rounded-md hover:bg-indigo-200"
            >
              Edit Details
            </button>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="prose max-w-none">
            <pre className="whitespace-pre-wrap text-gray-700 font-sans text-sm leading-relaxed">
              {generatedVoice}
            </pre>
          </div>
        </div>
      </div>
    );
  }

  return (
    <FeatureGate feature="brandVoices" showUsage={true}>
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex items-center mb-6">
          <Megaphone className="w-6 h-6 text-purple-600 mr-3" />
          <h3 className="text-lg font-semibold text-gray-900">AI Brand Voice Generator</h3>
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
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-purple-500 focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Industry *
            </label>
            <input
              type="text"
              value={formData.industry}
              onChange={(e) => setFormData(prev => ({ ...prev, industry: e.target.value }))}
              placeholder="e.g., Technology, Healthcare, Retail"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-purple-500 focus:border-purple-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Core Values
            </label>
            <textarea
              value={formData.values}
              onChange={(e) => setFormData(prev => ({ ...prev, values: e.target.value }))}
              placeholder="What does your business stand for?"
              rows={3}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-purple-500 focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Preferred Tone
            </label>
            <select
              value={formData.tone}
              onChange={(e) => setFormData(prev => ({ ...prev, tone: e.target.value }))}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-purple-500 focus:border-purple-500"
            >
              <option value="">Select tone</option>
              <option value="formal">Formal & Professional</option>
              <option value="casual">Casual & Conversational</option>
              <option value="friendly">Friendly & Warm</option>
              <option value="authoritative">Authoritative & Expert</option>
              <option value="playful">Playful & Fun</option>
              <option value="inspiring">Inspiring & Motivational</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Key Competitors (optional)
          </label>
          <input
            type="text"
            value={formData.competitors}
            onChange={(e) => setFormData(prev => ({ ...prev, competitors: e.target.value }))}
            placeholder="List 2-3 main competitors to differentiate from"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-purple-500 focus:border-purple-500"
          />
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="inline-flex items-center px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-pink-600 border border-transparent rounded-md shadow-sm hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Generate Brand Voice
            </>
          )}
        </button>
      </div>
    </div>
    </FeatureGate>
  );
}
