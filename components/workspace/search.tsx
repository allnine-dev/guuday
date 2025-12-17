"use client";

import { useState, useEffect, useRef } from "react";
import { Search, File, Folder, X } from "lucide-react";
import Link from "next/link";

interface SearchResult {
  files: Array<{
    id: string;
    name: string;
    type: string;
    size: number;
    createdAt: string;
    folder?: {
      id: string;
      name: string;
    };
  }>;
  folders: Array<{
    id: string;
    name: string;
    createdAt: string;
  }>;
}

export function WorkspaceSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const searchFiles = async () => {
      if (query.length < 2) {
        setResults(null);
        setShowResults(false);
        return;
      }

      setIsSearching(true);
      try {
        const response = await fetch(`/api/workspace/search?q=${encodeURIComponent(query)}`);
        if (response.ok) {
          const data = await response.json();
          setResults(data);
          setShowResults(true);
        }
      } catch (error) {
        console.error("Search error:", error);
      } finally {
        setIsSearching(false);
      }
    };

    const debounceTimer = setTimeout(searchFiles, 300);
    return () => clearTimeout(debounceTimer);
  }, [query]);

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const clearSearch = () => {
    setQuery("");
    setResults(null);
    setShowResults(false);
  };

  return (
    <div ref={searchRef} className="relative w-full max-w-md">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search files and folders..."
          className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
        {query && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <button
              onClick={clearSearch}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Search Results */}
      {showResults && results && (
        <div className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-96 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm">
          {results.files.length === 0 && results.folders.length === 0 ? (
            <div className="px-4 py-2 text-gray-500">No results found</div>
          ) : (
            <>
              {/* Folders */}
              {results.folders.length > 0 && (
                <div>
                  <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide bg-gray-50">
                    Folders
                  </div>
                  {results.folders.map((folder) => (
                    <Link
                      key={folder.id}
                      href={`/dashboard/workspace/folders/${folder.id}`}
                      className="flex items-center px-4 py-2 hover:bg-gray-100"
                      onClick={() => setShowResults(false)}
                    >
                      <Folder className="h-4 w-4 text-blue-500 mr-3" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {folder.name}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {/* Files */}
              {results.files.length > 0 && (
                <div>
                  <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide bg-gray-50">
                    Files
                  </div>
                  {results.files.map((file) => (
                    <div
                      key={file.id}
                      className="flex items-center px-4 py-2 hover:bg-gray-100"
                    >
                      <File className="h-4 w-4 text-gray-400 mr-3" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {file.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {formatFileSize(file.size)}
                          {file.folder && ` • in ${file.folder.name}`}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Loading indicator */}
      {isSearching && (
        <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-md py-2 text-center">
          <div className="text-sm text-gray-500">Searching...</div>
        </div>
      )}
    </div>
  );
}
