import OpenAI from 'openai';

const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

const MOCK_ANALYSIS = {
  skills: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'TypeScript', 'Docker', 'Git', 'REST APIs'],
  missingSkills: ['GraphQL', 'Kubernetes', 'AWS', 'Redis', 'System Design'],
  score: 74,
  improvements: [
    'Add quantifiable metrics to your bullet points (e.g., "reduced latency by 40%")',
    'Include a professional summary targeting your desired role',
    'Add relevant certifications (AWS, GCP) to boost ATS score',
    'Use stronger action verbs: Led, Architected, Scaled, Spearheaded',
    'Ensure consistent date formatting across all experience entries',
  ],
};

/**
 * Analyze resume text using OpenAI or mock fallback
 */
export const analyzeResume = async (resumeText) => {
  if (!openai) {
    console.log('No OpenAI key — using mock analysis');
    await new Promise((r) => setTimeout(r, 500));
    return MOCK_ANALYSIS;
  }

  const prompt = `You are a senior technical recruiter and ATS expert. Analyze this resume text and return a JSON object with:
  - skills: array of technical skills found
  - missingSkills: array of commonly required skills that are missing (based on typical senior software engineer JDs)
  - score: ATS compatibility score 0-100
  - improvements: array of 4-5 specific improvement suggestions

  Resume text:
  ${resumeText}

  Return only valid JSON, no markdown.`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.3,
  });

  return JSON.parse(response.choices[0].message.content);
};

/**
 * Analyze skill gap between user skills and a job description
 */
export const analyzeSkillGap = async (userSkills, jobDescription) => {
  if (!openai) {
    const mockMatching = userSkills.filter((s) =>
      jobDescription.toLowerCase().includes(s.toLowerCase())
    );
    const mockMissing = ['GraphQL', 'Kubernetes', 'AWS Lambda', 'Redis'].filter(
      (s) => !userSkills.includes(s)
    );
    const matchPct = Math.round((mockMatching.length / (mockMatching.length + mockMissing.length)) * 100);
    return {
      matchingSkills: mockMatching,
      missingSkills: mockMissing,
      matchPercentage: matchPct,
      learningPlan: mockMissing.map((s, i) => ({ skill: s, priority: i + 1, estimatedWeeks: i + 1 })),
    };
  }

  const prompt = `Compare these user skills against the job description and return JSON:
  - matchingSkills: array of skills the user has that match
  - missingSkills: array of skills in the JD the user lacks
  - matchPercentage: number 0-100
  - learningPlan: array of {skill, priority (1=highest), estimatedWeeks} for missing skills

  User skills: ${userSkills.join(', ')}
  Job Description: ${jobDescription}

  Return only valid JSON.`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.3,
  });

  return JSON.parse(response.choices[0].message.content);
};

/**
 * Generate personalized AI career suggestions
 */
export const generateSuggestions = async (userData) => {
  if (!openai) {
    return {
      suggestions: [
        {
          type: 'skill',
          title: 'Prioritize System Design',
          body: 'Dedicate 2 hours/day for 4 weeks to Designing Data-Intensive Applications. Practice on system-design-primer.',
          priority: 'high',
        },
        {
          type: 'resume',
          title: 'Quantify Your Impact',
          body: 'Add measurable outcomes to at least 5 bullet points. Use the formula: Action + Metric + Result.',
          priority: 'medium',
        },
        {
          type: 'interview',
          title: 'Interview Readiness Score: 70%',
          body: 'Your technical skills are strong. Focus on behavioral STAR stories and system design practice.',
          priority: 'medium',
        },
      ],
      interviewReadinessScore: 70,
    };
  }

  const prompt = `You are an expert career coach for software engineers. Based on this data, return career suggestions as JSON:
  - suggestions: array of {type ("skill"|"resume"|"interview"), title, body, priority ("high"|"medium"|"low")}
  - interviewReadinessScore: 0-100

  User data: ${JSON.stringify(userData)}
  Return only valid JSON.`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.5,
  });

  return JSON.parse(response.choices[0].message.content);
};
