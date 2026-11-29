export const identity = {
  name: 'Harshita Jangra',
  title: 'Full Stack Developer',
  tagline: 'Where algorithms meet full stack',
  motto: 'Build things that matter',
  location: 'Ghaziabad, India',
  intro:
    "I'm a full stack developer who is also learning DSA, GenAI and data science, and I want to build things that genuinely solve problems.",
}

export const education = {
  degree: 'BTech in CS (AI/ML)',
  college: 'Mirai School of Technology',
  year: '2nd year',
  graduationYear: 2029,
  cgpa: [
    { label: 'Mirai Year 1 CGPA', value: 8.6 },
    { label: 'AKTU Year 1 CGPA', value: 7.06 },
  ],
  // PENDING: school names not yet confirmed
  schools: null,
}

export const goals = {
  shortTerm: 'Build one big project',
  longTerm: 'Start my own startup',
  openTo: ['Internships', 'Freelance'],
  interest: 'AI products',
}

export const links = {
  github: 'https://github.com/harshita-jangra',
  linkedin: 'https://www.linkedin.com/in/harshita-a21b30380/',
  leetcode: 'https://leetcode.com/u/Harshita_247/',
  codeforces: 'https://codeforces.com/profile/Harshita_jangda',
  codechef: 'https://www.codechef.com/users/harshiita_06',
  hackerrank: 'https://www.hackerrank.com/profile/harshita_jangra',
  // PENDING: Resume PDF not provided yet
  resume: null,
}

// Email is stored in two separate parts as a light measure against scrapers, not real security.
export const contact = {
  user: 'hars4969',
  domain: 'gmail.com',
}

/**
 * Joins the split email parts at call time (returns null while pending).
 */
export function getEmail() {
  if (!contact.user || !contact.domain) return null
  return `${contact.user}@${contact.domain}`
}

export const learning = ['DSA', 'GenAI', 'Data science']

export const interests = ['Drawing']
