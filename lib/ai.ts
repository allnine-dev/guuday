import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { AiFeature } from "@prisma/client";
import { SubscriptionService } from "@/lib/subscription";

export interface OllamaResponse {
  model: string;
  created_at: string;
  response: string;
  done: boolean;
  context?: number[];
  total_duration?: number;
  load_duration?: number;
  prompt_eval_count?: number;
  prompt_eval_duration?: number;
  eval_count?: number;
  eval_duration?: number;
}

export interface AIUsageLimit {
  canUse: boolean;
  remaining: number;
  limit: number;
  resetDate: Date;
}

export class AIService {
  private baseUrl: string;
  private model: string;

  constructor() {
    this.baseUrl = process.env.OLLAMA_BASE_URL || "http://localhost:11434";
    this.model = process.env.OLLAMA_MODEL || "qwen2.5-coder:3b";
  }

  async checkUsageLimit(userId: string, feature: AiFeature): Promise<AIUsageLimit> {
    const session = await auth();
    if (!session?.user) {
      throw new Error("Unauthorized");
    }

    // Use the new subscription service for more comprehensive checking
    const { isPro } = await SubscriptionService.getUserSubscription(userId);

    // Get current month's usage
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const currentUsage = await prisma.aiUsage.count({
      where: {
        userId,
        feature,
        createdAt: {
          gte: startOfMonth,
          lte: endOfMonth,
        },
      },
    });

    // Pro users get unlimited AI usage, free users get limited
    const limit = isPro ? -1 : parseInt(process.env.FREE_TIER_AI_REQUESTS_PER_MONTH || "10");
    const remaining = limit === -1 ? -1 : Math.max(0, limit - currentUsage);
    const resetDate = new Date(now.getFullYear(), now.getMonth() + 1, 1);

    return {
      canUse: limit === -1 || remaining > 0,
      remaining,
      limit,
      resetDate,
    };
  }

  async trackUsage(userId: string, feature: AiFeature, tokens: number = 0): Promise<void> {
    await prisma.aiUsage.create({
      data: {
        userId,
        feature,
        tokens,
        cost: tokens * 0.001, // Rough cost estimation
      },
    });
  }

  async generateCompletion(prompt: string, systemPrompt?: string): Promise<string> {
    const fullPrompt = systemPrompt 
      ? `System: ${systemPrompt}\n\nUser: ${prompt}`
      : prompt;

    try {
      const response = await fetch(`${this.baseUrl}/api/generate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: this.model,
          prompt: fullPrompt,
          stream: false,
        }),
      });

      if (!response.ok) {
        throw new Error(`Ollama API error: ${response.statusText}`);
      }

      const data: OllamaResponse = await response.json();
      return data.response;
    } catch (error) {
      console.error("AI generation error:", error);
      throw new Error("Failed to generate AI response");
    }
  }

  async generateResume(userInput: {
    personalInfo: any;
    experience: any[];
    education: any[];
    skills: string[];
    targetJob?: string;
  }): Promise<string> {
    const systemPrompt = `You are an expert resume writer and ATS optimization specialist. Create a professional, ATS-friendly resume based on the provided information. Format the response as clean, structured text that can be easily parsed. Focus on:
    - Clear, professional formatting
    - ATS-friendly keywords
    - Quantified achievements
    - Action verbs
    - Relevant skills highlighting`;

    const prompt = `Create a professional resume for:

Personal Information: ${JSON.stringify(userInput.personalInfo)}
Experience: ${JSON.stringify(userInput.experience)}
Education: ${JSON.stringify(userInput.education)}
Skills: ${userInput.skills.join(", ")}
${userInput.targetJob ? `Target Job: ${userInput.targetJob}` : ""}

Please format this as a complete, professional resume.`;

    return this.generateCompletion(prompt, systemPrompt);
  }

  async generateCoverLetter(resumeContent: string, jobDescription: string, companyName: string): Promise<string> {
    const systemPrompt = `You are an expert career counselor specializing in cover letters. Create a compelling, personalized cover letter that connects the candidate's experience to the specific job requirements. Keep it professional, concise (3-4 paragraphs), and engaging.`;

    const prompt = `Based on this resume:
${resumeContent}

Create a cover letter for this job at ${companyName}:
${jobDescription}

Make it specific, compelling, and show clear connections between the candidate's experience and the job requirements.`;

    return this.generateCompletion(prompt, systemPrompt);
  }

  async improveContent(content: string, contentType: string): Promise<string> {
    const systemPrompt = `You are a professional editor and content improvement specialist. Improve the provided ${contentType} by enhancing clarity, professionalism, grammar, and impact while maintaining the original meaning and tone.`;

    const prompt = `Please improve this ${contentType}:

${content}

Make it more professional, clear, and impactful while keeping the same core message.`;

    return this.generateCompletion(prompt, systemPrompt);
  }

  async summarizeFile(content: string, fileName: string): Promise<string> {
    const systemPrompt = `You are a professional document analyst. Create a concise, informative summary that captures the key points, main themes, and important details from the document.`;

    const prompt = `Please summarize this document (${fileName}):

${content}

Provide a clear, structured summary highlighting the most important information.`;

    return this.generateCompletion(prompt, systemPrompt);
  }

  async generateBusinessPlan(businessIdea: string, industry: string, targetMarket: string): Promise<string> {
    const systemPrompt = `You are an experienced business consultant and entrepreneur. Create a comprehensive business plan that is practical, realistic, and actionable. Focus on lean startup principles and cost-effective strategies. Include clear sections for executive summary, market analysis, business model, marketing strategy, operations, and financial projections.`;

    const prompt = `Create a detailed business plan for:

Business Idea: ${businessIdea}
Industry: ${industry}
Target Market: ${targetMarket}

Please provide a comprehensive business plan with the following sections:
1. Executive Summary
2. Market Analysis
3. Business Model
4. Marketing & Sales Strategy
5. Operations Plan
6. Financial Projections (basic)
7. Risk Analysis
8. Next Steps

Focus on practical, cost-effective approaches suitable for a startup.`;

    return this.generateCompletion(prompt, systemPrompt);
  }

  async generateBrandVoice(businessDescription: string, targetAudience: string, values: string[]): Promise<string> {
    const systemPrompt = `You are a brand strategist and marketing expert. Create a comprehensive brand voice guide that defines personality, tone, messaging, and communication style. Make it practical and actionable for consistent brand communication.`;

    const prompt = `Create a brand voice guide for:

Business: ${businessDescription}
Target Audience: ${targetAudience}
Core Values: ${values.join(", ")}

Please provide:
1. Brand Personality (3-5 key traits)
2. Tone of Voice Guidelines
3. Do's and Don'ts
4. Example Messages
5. Communication Style Guide
6. Brand Voice in Different Contexts (social media, email, website, etc.)`;

    return this.generateCompletion(prompt, systemPrompt);
  }

  async generateMarketingPlan(businessDescription: string, budget: string, timeline: string): Promise<string> {
    const systemPrompt = `You are a digital marketing strategist specializing in cost-effective marketing for small businesses and startups. Create practical, actionable marketing plans that maximize ROI with limited budgets.`;

    const prompt = `Create a marketing plan for:

Business: ${businessDescription}
Budget: ${budget}
Timeline: ${timeline}

Please provide:
1. Marketing Objectives
2. Target Audience Analysis
3. Marketing Channels & Strategies
4. Content Marketing Plan
5. Social Media Strategy
6. Budget Allocation
7. Timeline & Milestones
8. Success Metrics
9. Low-cost/Free Marketing Tactics

Focus on practical, budget-friendly strategies that can be implemented immediately.`;

    return this.generateCompletion(prompt, systemPrompt);
  }
}

export const aiService = new AIService();
