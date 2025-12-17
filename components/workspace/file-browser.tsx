"use client";

import { useState, useRef } from "react";
import { createFolder } from "./actions";
import toast from "react-hot-toast";
import { Upload, FolderPlus, X } from "lucide-react";

interface FileBrowserProps {
  folderId?: string;
  onFileUploaded?: () => void;
  onFolderCreated?: () => void;
}

export function FileBrowser({ folderId, onFileUploaded, onFolderCreated }: FileBrowserProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [folderName, setFolderName] = useState("");
  const [tags, setTags] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFiles = Array.from(e.dataTransfer.files);
      setFiles(prev => [...prev, ...droppedFiles]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      setFiles(prev => [...prev, ...selectedFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleFileUpload = async () => {
    if (files.length === 0) return;

    setIsUploading(true);
    let successCount = 0;
    let errorCount = 0;

    for (const file of files) {
      try {
        const formData = new FormData();
        formData.append("file", file);
        if (folderId) {
          formData.append("folderId", folderId);
        }
        if (tags) {
          formData.append("tags", tags);
        }

        const response = await fetch("/api/workspace/upload", {
          method: "POST",
          body: formData,
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.error || "Upload failed");
        }

        successCount++;
      } catch (error) {
        console.error("Upload error:", error);
        errorCount++;
      }
    }

    if (successCount > 0) {
      toast.success(`${successCount} file(s) uploaded successfully!`);
      setFiles([]);
      setTags("");
      onFileUploaded?.();
    }

    if (errorCount > 0) {
      toast.error(`${errorCount} file(s) failed to upload`);
    }

    setIsUploading(false);
  };

  const handleFolderCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!folderName) return;

    setIsCreatingFolder(true);
    try {
      await createFolder(folderName);
      toast.success("Folder created successfully!");
      setFolderName("");
      onFolderCreated?.();
    } catch {
      toast.error("Could not create folder.");
    }
    setIsCreatingFolder(false);
  };

  return (
    <div className="space-y-6">
      {/* File Upload Area */}
      <div className="space-y-4">
        <div
          className={`relative border-2 border-dashed rounded-lg p-6 transition-colors ${
            dragActive
              ? "border-indigo-500 bg-indigo-50"
              : "border-gray-300 hover:border-gray-400"
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="text-center">
            <Upload className="mx-auto h-12 w-12 text-gray-400" />
            <div className="mt-4">
              <label htmlFor="file-upload" className="cursor-pointer">
                <span className="mt-2 block text-sm font-medium text-gray-900">
                  Drop files here or click to browse
                </span>
                <input
                  ref={fileInputRef}
                  id="file-upload"
                  name="file-upload"
                  type="file"
                  multiple
                  className="sr-only"
                  onChange={handleFileChange}
                  accept=".pdf,.doc,.docx,.txt,.csv,.jpg,.jpeg,.png,.gif"
                />
              </label>
              <p className="mt-1 text-xs text-gray-500">
                PDF, DOC, TXT, CSV, Images up to 10MB
              </p>
            </div>
          </div>
        </div>

        {/* Selected Files */}
        {files.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-gray-900">Selected Files:</h4>
            <div className="space-y-2">
              {files.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-2 bg-gray-50 rounded-md"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {file.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <button
                    onClick={() => removeFile(index)}
                    className="ml-2 p-1 text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Tags Input */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Tags (optional)
              </label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="e.g., resume, important, project"
                className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>

            {/* Upload Button */}
            <button
              onClick={handleFileUpload}
              disabled={isUploading}
              className="w-full inline-flex justify-center items-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
            >
              <Upload className="w-4 h-4 mr-2" />
              {isUploading ? "Uploading..." : `Upload ${files.length} file(s)`}
            </button>
          </div>
        )}
      </div>

      {/* Create Folder */}
      {!folderId && (
        <div className="border-t pt-4">
          <form onSubmit={handleFolderCreate} className="flex items-center space-x-2">
            <FolderPlus className="h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={folderName}
              onChange={(e) => setFolderName(e.target.value)}
              placeholder="New folder name"
              className="flex-1 border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            <button
              type="submit"
              disabled={!folderName || isCreatingFolder}
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
            >
              {isCreatingFolder ? "Creating..." : "Create"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
