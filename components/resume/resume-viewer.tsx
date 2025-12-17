"use client";

import { useState } from "react";
import { Resume } from "@prisma/client";
import { AiGenerateButton } from "./ai-generate-button";
import { deleteResume } from "./actions";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Download, Edit, Trash2, FileText, Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";

interface ResumeViewerProps {
  resume: Resume;
}

export function ResumeViewer({ resume }: ResumeViewerProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  let structuredData;
  try {
    structuredData = JSON.parse(resume.content);
  } catch {
    // Fallback for old format
    structuredData = {
      personalInfo: resume.personalInfo || {},
      summary: resume.summary || resume.content || "",
      experience: resume.experience || [],
      education: resume.education || [],
      skills: resume.skills || [],
    };
  }

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this resume?")) return;
    
    setIsDeleting(true);
    try {
      await deleteResume(resume.id);
      toast.success("Resume deleted successfully");
      router.push("/dashboard/resume-ai");
    } catch (error) {
      toast.error("Failed to delete resume");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleExport = (format: 'pdf' | 'docx') => {
    // TODO: Implement export functionality
    toast(`${format.toUpperCase()} export coming soon!`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{resume.title}</h1>
          <p className="text-sm text-gray-500">
            Last updated: {new Date(resume.updatedAt).toLocaleDateString()}
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => handleExport('pdf')}
            className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
          >
            <Download className="w-4 h-4 mr-2" />
            PDF
          </button>
          <button
            onClick={() => handleExport('docx')}
            className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
          >
            <FileText className="w-4 h-4 mr-2" />
            DOCX
          </button>
          <AiGenerateButton resumeId={resume.id} />
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="inline-flex items-center px-3 py-2 text-sm font-medium text-red-700 bg-white border border-red-300 rounded-md hover:bg-red-50 disabled:opacity-50"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            {isDeleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>

      {/* Resume Content */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
        <div className="p-8 max-w-4xl mx-auto">
          {/* Personal Information */}
          {structuredData.personalInfo && (
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {structuredData.personalInfo.fullName}
              </h1>
              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                {structuredData.personalInfo.email && (
                  <div className="flex items-center">
                    <Mail className="w-4 h-4 mr-1" />
                    {structuredData.personalInfo.email}
                  </div>
                )}
                {structuredData.personalInfo.phone && (
                  <div className="flex items-center">
                    <Phone className="w-4 h-4 mr-1" />
                    {structuredData.personalInfo.phone}
                  </div>
                )}
                {structuredData.personalInfo.location && (
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {structuredData.personalInfo.location}
                  </div>
                )}
                {structuredData.personalInfo.linkedin && (
                  <div className="flex items-center">
                    <Linkedin className="w-4 h-4 mr-1" />
                    <a href={structuredData.personalInfo.linkedin} className="text-blue-600 hover:underline">
                      LinkedIn
                    </a>
                  </div>
                )}
                {structuredData.personalInfo.website && (
                  <div className="flex items-center">
                    <Globe className="w-4 h-4 mr-1" />
                    <a href={structuredData.personalInfo.website} className="text-blue-600 hover:underline">
                      Portfolio
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Professional Summary */}
          {structuredData.summary && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-1">
                Professional Summary
              </h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {structuredData.summary}
              </p>
            </div>
          )}

          {/* Experience */}
          {structuredData.experience && structuredData.experience.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-1">
                Work Experience
              </h2>
              <div className="space-y-6">
                {structuredData.experience.map((exp: any, index: number) => (
                  <div key={index}>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">{exp.position}</h3>
                        <p className="text-gray-600">{exp.company}</p>
                      </div>
                      <p className="text-sm text-gray-500">
                        {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                      </p>
                    </div>
                    {exp.description && (
                      <p className="text-gray-700 mb-2">{exp.description}</p>
                    )}
                    {exp.achievements && exp.achievements.length > 0 && (
                      <ul className="list-disc list-inside text-gray-700 space-y-1">
                        {exp.achievements.map((achievement: string, achIndex: number) => (
                          achievement && <li key={achIndex}>{achievement}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {structuredData.education && structuredData.education.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-1">
                Education
              </h2>
              <div className="space-y-4">
                {structuredData.education.map((edu: any, index: number) => (
                  <div key={index}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">
                          {edu.degree} {edu.field && `in ${edu.field}`}
                        </h3>
                        <p className="text-gray-600">{edu.institution}</p>
                        {edu.gpa && (
                          <p className="text-sm text-gray-500">GPA: {edu.gpa}</p>
                        )}
                      </div>
                      {edu.graduationDate && (
                        <p className="text-sm text-gray-500">{edu.graduationDate}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {structuredData.skills && structuredData.skills.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-1">
                Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {structuredData.skills.map((skill: string, index: number) => (
                  skill && (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800"
                    >
                      {skill}
                    </span>
                  )
                ))}
              </div>
            </div>
          )}

          {/* Fallback for old format */}
          {!structuredData.personalInfo && !structuredData.experience && (
            <div className="prose max-w-none">
              <pre className="whitespace-pre-wrap text-gray-700 font-sans">
                {resume.content}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
