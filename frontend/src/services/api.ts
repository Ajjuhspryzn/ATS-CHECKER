import { supabase } from '../supabaseClient';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const getAuthHeaders = async () => {
  const { data: { session } } = await supabase.auth.getSession();
  const token = session?.access_token;
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const api = {
  analyzeResume: async (file: File, targetRole: string) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('target_role', targetRole);

    const headers = await getAuthHeaders();
    
    const response = await fetch(`${API_URL}/api/analyze-resume`, {
      method: 'POST',
      headers,
      body: formData
    });

    if (!response.ok) {
      if (response.status === 401) throw new Error("Unauthorized. Please log in.");
      throw new Error("Failed to analyze resume");
    }
    return response.json();
  },

  jobMatch: async (resumeText: string, jobDescription: string) => {
    const headers = await getAuthHeaders();
    
    const response = await fetch(`${API_URL}/api/job-match`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...headers
      },
      body: JSON.stringify({
        resume_text: resumeText,
        job_description: jobDescription
      })
    });

    if (!response.ok) {
      if (response.status === 401) throw new Error("Unauthorized. Please log in.");
      throw new Error("Failed to analyze job match");
    }
    return response.json();
  },

  rewriteResume: async (resumeText: string, jobDescription: string) => {
    const headers = await getAuthHeaders();
    
    const response = await fetch(`${API_URL}/api/rewrite-for-jd`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...headers
      },
      body: JSON.stringify({
        resume_text: resumeText,
        job_description: jobDescription
      })
    });

    if (!response.ok) throw new Error("Failed to rewrite resume");
    return response.json();
  }
};
