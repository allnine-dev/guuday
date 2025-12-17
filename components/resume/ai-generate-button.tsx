"use client";

import { useState } from "react";
import { updateResumeWithAI } from "./actions";
import toast from "react-hot-toast";
import { Sparkles } from "lucide-react";

interface AiGenerateButtonProps {
  resumeId: string;
  onGenerated?: () => void;
}

export function AiGenerateButton({ resumeId, onGenerated }: AiGenerateButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      await updateResumeWithAI(resumeId);
      toast.success("Resume enhanced with AI!");
      onGenerated?.();
    } catch (error) {
      console.error("AI generation error:", error);
      toast.error(error instanceof Error ? error.message : "Failed to generate with AI");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <button
      onClick={handleGenerate}
      disabled={isGenerating}
      className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-indigo-600 border border-transparent rounded-md shadow-sm hover:from-purple-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
    >
      <Sparkles className="w-4 h-4 mr-2" />
      {isGenerating ? "Enhancing..." : "Enhance with AI"}
    </button>
  );
}
