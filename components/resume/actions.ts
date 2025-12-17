"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { checkFeatureAccess } from "@/lib/subscription";

interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  website: string;
}

interface Experience {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  achievements: string[];
}

interface Education {
  institution: string;
  degree: string;
  field: string;
  graduationDate: string;
  gpa: string;
}

export async function saveResume({
  title,
  personalInfo,
  summary,
  experience,
  education,
  skills,
}: {
  title: string;
  personalInfo: PersonalInfo;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
}) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Not authenticated");
  }

  // Check subscription limits using the new subscription service
  const access = await checkFeatureAccess('resumes');

  if (!access.canUse) {
    throw new Error(`Free tier limited to ${access.limit} resumes. Upgrade to Pro for unlimited resumes.`);
  }

  // Create structured content
  const structuredContent = {
    personalInfo,
    summary,
    experience,
    education,
    skills,
  };

  await prisma.resume.create({
    data: {
      title,
      content: JSON.stringify(structuredContent),
      personalInfo: personalInfo as any,
      experience: experience as any,
      education: education as any,
      skills: skills as any,
      summary,
      userId: session.user.id,
    },
  });

  revalidatePath("/dashboard/resume-ai");
}

export async function updateResumeWithAI(resumeId: string) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Not authenticated");
  }

  const resume = await prisma.resume.findUnique({
    where: {
      id: resumeId,
      userId: session.user.id,
    },
  });

  if (!resume) {
    throw new Error("Resume not found");
  }

  // Parse existing structured data
  let structuredData;
  try {
    structuredData = JSON.parse(resume.content);
  } catch {
    // Fallback for old format
    structuredData = {
      personalInfo: resume.personalInfo || {},
      summary: resume.summary || "",
      experience: resume.experience || [],
      education: resume.education || [],
      skills: resume.skills || [],
    };
  }

  // Call our AI API to enhance the resume
  const response = await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/ai/resume/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      personalInfo: structuredData.personalInfo,
      experience: structuredData.experience,
      education: structuredData.education,
      skills: structuredData.skills,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to enhance resume with AI");
  }

  const data = await response.json();

  // Update the resume with enhanced content
  await prisma.resume.update({
    where: {
      id: resumeId,
    },
    data: {
      summary: data.content,
      content: JSON.stringify({
        ...structuredData,
        summary: data.content,
      }),
    },
  });

  revalidatePath(`/dashboard/resume-ai/${resumeId}`);
}

export async function deleteResume(resumeId: string) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Not authenticated");
  }

  await prisma.resume.delete({
    where: {
      id: resumeId,
      userId: session.user.id,
    },
  });

  revalidatePath("/dashboard/resume-ai");
}
