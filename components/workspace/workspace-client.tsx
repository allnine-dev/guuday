"use client";

import { useState } from "react";
import { FileBrowser } from "./file-browser";
import { WorkspaceSearch } from "./search";
import { FileActions } from "./file-actions";
import Link from "next/link";
import { Folder, Plus, Grid, List } from "lucide-react";
import { FeatureGate } from "@/components/subscription/feature-gate";

interface WorkspaceClientProps {
  initialFolders: any[];
  initialFiles: any[];
}

export function WorkspaceClient({ initialFolders, initialFiles }: WorkspaceClientProps) {
  const [folders, setFolders] = useState(initialFolders);
  const [files, setFiles] = useState(initialFiles);
  const [showUpload, setShowUpload] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const refreshData = async () => {
    // In a real app, you'd refetch the data here
    // For now, we'll just close the upload modal
    setShowUpload(false);
    // TODO: Implement proper data refetching
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Smart Workspace</h1>
            <Link
              href="/profile/workspace"
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              View Profile
            </Link>
          </div>
          <p className="text-gray-600 text-sm sm:text-base">Organize and manage your files with AI-powered tools</p>
        </div>
        <div className="flex items-center space-x-3">
          <WorkspaceSearch />
          <button
            onClick={() => setShowUpload(!showUpload)}
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Files
          </button>
        </div>
      </div>

      {/* Upload Section */}
      {showUpload && (
        <FeatureGate feature="fileUploads" showUsage={true}>
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <FileBrowser
              onFileUploaded={refreshData}
              onFolderCreated={refreshData}
            />
          </div>
        </FeatureGate>
      )}

      {/* View Mode Toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-lg font-medium text-gray-900">
            {folders.length + files.length} items
          </h2>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-md ${
              viewMode === 'grid' 
                ? 'bg-indigo-100 text-indigo-600' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Grid className="h-4 w-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-md ${
              viewMode === 'list' 
                ? 'bg-indigo-100 text-indigo-600' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Folders Section */}
      {folders.length > 0 && (
        <div>
          <h3 className="text-md font-medium text-gray-900 mb-4">Folders</h3>
          <div className={`grid gap-4 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4' 
              : 'grid-cols-1'
          }`}>
            {folders.map((folder) => (
              <Link
                key={folder.id}
                href={`/dashboard/workspace/folders/${folder.id}`}
                className="flex items-center p-4 space-x-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all"
              >
                <Folder className="w-6 h-6 text-blue-500" />
                <div className="flex-1 min-w-0">
                  <span className="font-medium text-gray-900 truncate block">
                    {folder.name}
                  </span>
                  <span className="text-xs text-gray-500">
                    {new Date(folder.updatedAt).toLocaleDateString()}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Files Section */}
      <div>
        <h3 className="text-md font-medium text-gray-900 mb-4">Files</h3>
        {files.length > 0 ? (
          <div className={`grid gap-4 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3' 
              : 'grid-cols-1'
          }`}>
            {files.map((file) => (
              <FileActions
                key={file.id}
                file={file}
                onFileUpdated={refreshData}
                onFileDeleted={refreshData}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-sm font-medium text-gray-900 mb-1">No files yet</h3>
            <p className="text-sm text-gray-500 mb-4">Get started by uploading your first file</p>
            <button
              onClick={() => setShowUpload(true)}
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-100 rounded-md hover:bg-indigo-200"
            >
              <Plus className="w-4 h-4 mr-2" />
              Upload Files
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
