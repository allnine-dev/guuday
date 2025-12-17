"use client";

import { useState } from "react";
import { File as FileType } from "@prisma/client";
import { 
  MoreVertical, 
  FileText, 
  Sparkles, 
  Download, 
  Trash2, 
  Edit3,
  Tag
} from "lucide-react";
import toast from "react-hot-toast";

interface FileActionsProps {
  file: FileType;
  onFileUpdated?: () => void;
  onFileDeleted?: () => void;
}

export function FileActions({ file, onFileUpdated, onFileDeleted }: FileActionsProps) {
  const [showMenu, setShowMenu] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [summary, setSummary] = useState(file.summary || "");

  const handleSummarize = async () => {
    setIsProcessing(true);
    try {
      const response = await fetch(`/api/workspace/files/${file.id}/summarize`, {
        method: "POST",
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to summarize file");
      }

      const data = await response.json();
      setSummary(data.summary);
      toast.success("File summarized successfully!");
      onFileUpdated?.();
    } catch (error) {
      console.error("Summarization error:", error);
      toast.error(error instanceof Error ? error.message : "Failed to summarize file");
    } finally {
      setIsProcessing(false);
      setShowMenu(false);
    }
  };

  const handleImprove = async () => {
    setIsProcessing(true);
    try {
      const response = await fetch("/api/ai/improve", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: file.summary || "File content",
          type: "file",
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to improve file");
      }

      const data = await response.json();
      toast.success("File improvement suggestions generated!");
      // TODO: Show improvement suggestions in a modal
    } catch (error) {
      console.error("Improvement error:", error);
      toast.error(error instanceof Error ? error.message : "Failed to improve file");
    } finally {
      setIsProcessing(false);
      setShowMenu(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this file?")) return;

    setIsProcessing(true);
    try {
      const response = await fetch(`/api/workspace/files/${file.id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete file");
      }

      toast.success("File deleted successfully!");
      onFileDeleted?.();
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Failed to delete file");
    } finally {
      setIsProcessing(false);
      setShowMenu(false);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const getFileIcon = (mimeType: string) => {
    if (mimeType.startsWith("image/")) return "🖼️";
    if (mimeType === "application/pdf") return "📄";
    if (mimeType.includes("word")) return "📝";
    if (mimeType === "text/plain") return "📄";
    if (mimeType === "text/csv") return "📊";
    return "📄";
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1 min-w-0">
          <div className="text-2xl">{getFileIcon(file.mimeType || file.type)}</div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-medium text-gray-900 truncate">
              {file.name}
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              {formatFileSize(file.size)} • {new Date(file.createdAt).toLocaleDateString()}
            </p>
            {file.tags && (
              <div className="flex items-center mt-2">
                <Tag className="h-3 w-3 text-gray-400 mr-1" />
                <span className="text-xs text-gray-500">{file.tags}</span>
              </div>
            )}
            {summary && (
              <p className="text-xs text-gray-600 mt-2 line-clamp-2">
                {summary}
              </p>
            )}
          </div>
        </div>

        {/* Actions Menu */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1 text-gray-400 hover:text-gray-600"
            disabled={isProcessing}
          >
            <MoreVertical className="h-4 w-4" />
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-1 w-48 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-10">
              <div className="py-1">
                <button
                  onClick={handleSummarize}
                  disabled={isProcessing}
                  className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 disabled:opacity-50"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Summarize
                </button>
                <button
                  onClick={handleImprove}
                  disabled={isProcessing}
                  className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 disabled:opacity-50"
                >
                  <Sparkles className="h-4 w-4 mr-2" />
                  AI Improve
                </button>
                <button
                  onClick={() => {/* TODO: Implement download */}}
                  className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </button>
                <button
                  onClick={handleDelete}
                  disabled={isProcessing}
                  className="flex items-center w-full px-4 py-2 text-sm text-red-700 hover:bg-red-50 disabled:opacity-50"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
