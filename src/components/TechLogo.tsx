export type SkillProficiency = 'Core' | 'Proficient' | 'Applied';
export type SkillGroup = 'languages' | 'frontend' | 'backend' | 'ai-tools' | 'cs';

export interface TechOrbitItem {
  id: string;
  name: string;
  category: string;
  proficiency: SkillProficiency;
  group: Exclude<SkillGroup, 'cs'>;
  accentColor: string;
  description: string;
}

export interface FoundationSkillItem {
  id: string;
  name: string;
  category: string;
  proficiency: SkillProficiency;
  group: 'cs' | 'ai-tools';
  monogram: string;
  description: string;
}

export const TECH_ORBIT_ITEMS: TechOrbitItem[] = [
  {
    id: 'java',
    name: 'Java',
    category: 'Primary Language',
    proficiency: 'Core',
    group: 'languages',
    accentColor: '#EA2D2E',
    description: 'Core language for 500+ DSA problems, OOP design, and NPTEL-certified systems.',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Programming & ML',
    proficiency: 'Proficient',
    group: 'languages',
    accentColor: '#3776AB',
    description: 'Data preprocessing, Pandas pipelines, and Scikit-learn regression models.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Web Language',
    proficiency: 'Proficient',
    group: 'languages',
    accentColor: '#F7DF1E',
    description: 'Dynamic browser interactions, async REST calls, and UI state workflows.',
  },
  {
    id: 'html',
    name: 'HTML5',
    category: 'Markup',
    proficiency: 'Core',
    group: 'frontend',
    accentColor: '#E34F26',
    description: 'Semantic landmarks, accessible forms, and clean document structure.',
  },
  {
    id: 'css',
    name: 'CSS3',
    category: 'Styling & Tailwind',
    proficiency: 'Proficient',
    group: 'frontend',
    accentColor: '#1572B6',
    description: 'Responsive grid layouts, design tokens, and Tailwind CSS systems.',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Relational DB',
    proficiency: 'Proficient',
    group: 'backend',
    accentColor: '#00758F',
    description: 'Normalized relational schemas, SQL joins, and JDBC persistence.',
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'Backend & Auth',
    proficiency: 'Applied',
    group: 'backend',
    accentColor: '#3ECF8E',
    description: 'PostgreSQL backend, user auth, and Q&A thread queries for Calculus Hub.',
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'Cloud Platform',
    proficiency: 'Applied',
    group: 'backend',
    accentColor: '#FFCA28',
    description: 'Authentication and Firestore persistence powering AgriSeva AI.',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Version Control',
    proficiency: 'Proficient',
    group: 'ai-tools',
    accentColor: '#F05032',
    description: 'Feature branching workflows, clean commit history, and conflict resolution.',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Code Hosting',
    proficiency: 'Proficient',
    group: 'ai-tools',
    accentColor: '#191A19',
    description: 'Repository management, pull requests, and collaborative project delivery.',
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    category: 'AI & Multimodal',
    proficiency: 'Applied',
    group: 'ai-tools',
    accentColor: '#4285F4',
    description: 'Vision crop diagnosis and multilingual agricultural agents.',
  },
  {
    id: 'n8n',
    name: 'n8n',
    category: 'Workflow Automation',
    proficiency: 'Applied',
    group: 'ai-tools',
    accentColor: '#EA4B71',
    description: 'Automated webhook pipelines and multi-step AI orchestration.',
  },
  {
    id: 'cursor',
    name: 'Cursor',
    category: 'AI IDE',
    proficiency: 'Applied',
    group: 'ai-tools',
    accentColor: '#191A19',
    description: 'Rapid prototyping and codebase refactoring productivity environment.',
  },
  {
    id: 'canva',
    name: 'Canva',
    category: 'Visual Design',
    proficiency: 'Applied',
    group: 'ai-tools',
    accentColor: '#00C4CC',
    description: 'System diagrams, presentation graphics, and visual asset layouts.',
  },
  {
    id: 'selenium',
    name: 'Selenium',
    category: 'Test Automation',
    proficiency: 'Applied',
    group: 'ai-tools',
    accentColor: '#43B02A',
    description: 'Browser automation, UI test scripting, and end-to-end web testing workflows.',
  },
];

export const CORE_FOUNDATION_SKILLS: FoundationSkillItem[] = [
  {
    id: 'dsa',
    name: 'Data Structures & Algorithms',
    category: 'CS Foundation',
    proficiency: 'Core',
    group: 'cs',
    monogram: 'DSA',
    description: '500+ LeetCode problems solved across trees, graphs, DP, and sorting.',
  },
  {
    id: 'oop',
    name: 'Object-Oriented Programming',
    category: 'CS Foundation',
    proficiency: 'Core',
    group: 'cs',
    monogram: 'OOP',
    description: 'Encapsulation, polymorphism, and clean modular class hierarchies in Java.',
  },
  {
    id: 'dbms',
    name: 'Database Management Systems',
    category: 'CS Foundation',
    proficiency: 'Proficient',
    group: 'cs',
    monogram: 'DB',
    description: 'Normalization, indexing, ACID transactions, and relational modeling.',
  },
  {
    id: 'networks',
    name: 'Computer Networks',
    category: 'CS Foundation',
    proficiency: 'Applied',
    group: 'cs',
    monogram: 'NET',
    description: 'HTTP/REST fundamentals, TCP/IP layering, and client-server communication.',
  },
  {
    id: 'jdbc',
    name: 'JDBC',
    category: 'Backend Connectivity',
    proficiency: 'Applied',
    group: 'cs',
    monogram: 'SQL',
    description: 'Prepared statements, connection handling, and Java-to-MySQL persistence.',
  },
  {
    id: 'aistudio',
    name: 'Google AI Studio',
    category: 'AI Prototyping',
    proficiency: 'Applied',
    group: 'ai-tools',
    monogram: 'AI',
    description: 'Prompt engineering, structured outputs, and Gemini workflow iteration.',
  },
  {
    id: 'staruml',
    name: 'StarUML',
    category: 'System Modeling',
    proficiency: 'Applied',
    group: 'ai-tools',
    monogram: 'UML',
    description: 'Use-case, sequence, and class diagrams for software architecture.',
  },
  {
    id: 'stitch',
    name: 'Google Stitch',
    category: 'UI Wireframing',
    proficiency: 'Applied',
    group: 'ai-tools',
    monogram: 'UI',
    description: 'Interface exploration and responsive layout prototyping from concept to code.',
  },
];

interface TechLogoProps {
  id: string;
  className?: string;
}

export function TechLogo({ id, className = 'w-7 h-7' }: TechLogoProps) {
  switch (id) {
    case 'java':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path
            d="M19 32c-4 1.2 2.2 3.2 7.5 2.8 2-.2 4.2-.7 5.8-1.5-1 .9-2.8 1.8-5.8 2.2-6 .8-13.5-.6-9.5-3.1.6-.4 1.3-.5 2-.4z"
            fill="#5382A1"
          />
          <path
            d="M17.5 26.5c-4.5 1.3 2.5 3.6 8.8 2.9 2.2-.2 4.5-.9 6-1.8-.9.8-2.8 1.9-6.2 2.3-6.5.8-14.2-.7-10.2-3.2.5-.3 1-.3 1.6-.2z"
            fill="#5382A1"
          />
          <path
            d="M27.5 10c1.8 3.2-3.2 5.4-4.7 8.4-1.3 2.6.6 4.8 3.2 6.6-2.4-2.1-1.9-4.5-.2-6.6 2-2.5 4.4-4.7 1.7-8.4z"
            fill="#EA2D2E"
          />
          <path
            d="M22.5 12c1.2 2.4-2 4.1-3.1 6.3-.9 1.9.4 3.5 2.1 4.8-1.7-1.6-1.2-3.3 0-4.9 1.4-1.8 2.9-3.4 1-6.2z"
            fill="#EA2D2E"
          />
          <path
            d="M32.5 24c2.4-.5 4.5.8 4.2 2.7-.3 2-2.8 3.3-5.2 3.3 1.9-.9 3.4-2 3.5-3.4.1-1.2-1.1-2-2.5-1.7V24z"
            fill="#5382A1"
          />
          <path
            d="M14 38.5c5.8 1.5 16.5 1.3 21.5-.9-2.4 1.8-7.5 2.7-12.5 2.6-4.5-.1-7.8-.7-9-1.7z"
            fill="#EA2D2E"
          />
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path
            d="M23.8 7c-7.2 0-6.8 3.1-6.8 3.1v3.3h7v1H14.2S9 13.8 9 21.3s4.5 7.2 4.5 7.2h2.7v-3.5s-.1-4.5 4.4-4.5h7.6s4.3.1 4.3-4.2V11.1S33.2 7 23.8 7zm-4.1 2.4c.7 0 1.3.6 1.3 1.3s-.6 1.3-1.3 1.3-1.3-.6-1.3-1.3.6-1.3 1.3-1.3z"
            fill="#3776AB"
          />
          <path
            d="M24.2 41c7.2 0 6.8-3.1 6.8-3.1v-3.3h-7v-1h9.8s5.2.6 5.2-6.9-4.5-7.2-4.5-7.2h-2.7V23s.1 4.5-4.4 4.5h-7.6s-4.3-.1-4.3 4.2v5.2S14.8 41 24.2 41zm4.1-2.4c-.7 0-1.3-.6-1.3-1.3s.6-1.3 1.3-1.3 1.3.6 1.3 1.3-.6 1.3-1.3 1.3z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="7" y="7" width="34" height="34" rx="4" fill="#F7DF1E" />
          <path
            d="M20.5 34.4c0 2.5-1.5 3.7-3.8 3.7-1.7 0-2.9-.8-3.5-2l2.1-1.3c.4.7.8 1.2 1.6 1.2.8 0 1.3-.3 1.3-1.6V25h2.3v9.4zm5.8 3.7c-2.3 0-3.9-1.1-4.7-2.6l2-1.2c.6.9 1.3 1.6 2.6 1.6 1.1 0 1.8-.5 1.8-1.3 0-.9-.7-1.2-2-1.8l-.7-.3c-2-.9-3.3-1.9-3.3-4.2 0-2.1 1.6-3.7 4-3.7 1.8 0 3 .6 3.9 2.2l-2.1 1.3c-.5-.8-.9-1.2-1.8-1.2-.8 0-1.3.5-1.3 1.2 0 .8.5 1.2 1.7 1.7l.7.3c2.4 1 3.7 2 3.7 4.4 0 2.5-2 3.9-4.5 3.9z"
            fill="#191A19"
          />
        </svg>
      );

    case 'html':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M9 7l2.7 30.2L24 41l12.3-3.8L39 7H9z" fill="#E34F26" />
          <path d="M24 10v28l9.8-3 2.2-25H24z" fill="#EF652A" />
          <path
            d="M15.2 14h17.6l-.4 4H19.4l.4 4h12.2l-1 11-7 2.1-7-2.1-.5-5.3h3.9l.3 2.5 3.3.9 3.3-.9.4-4.2H16.2L15.2 14z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'css':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M9 7l2.7 30.2L24 41l12.3-3.8L39 7H9z" fill="#1572B6" />
          <path d="M24 10v28l9.8-3 2.2-25H24z" fill="#33A9DC" />
          <path
            d="M15.4 14h17.2l-.4 4H24l-.1 4h7.9l-1 11-6.8 2.1-6.8-2.1-.5-5.3h3.8l.3 2.5 3.2.9 3.2-.9.4-4.2H16.4l-.4-4h7.8l.4-4h-8.4l-.4-4z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'mysql':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <ellipse cx="24" cy="14" rx="13" ry="5" fill="#00758F" />
          <path
            d="M11 14v8c0 2.8 5.8 5 13 5s13-2.2 13-5v-8c0 2.8-5.8 5-13 5s-13-2.2-13-5z"
            fill="#00758F"
            opacity="0.88"
          />
          <path
            d="M11 23v9c0 2.8 5.8 5 13 5s13-2.2 13-5v-9c0 2.8-5.8 5-13 5s-13-2.2-13-5z"
            fill="#F29111"
          />
        </svg>
      );

    case 'supabase':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path
            d="M26.8 40.3c-1.1 1.4-3.3.6-3.3-1.2V26h14.4c2.1 0 3.2 2.4 1.9 4L26.8 40.3z"
            fill="#3ECF8E"
          />
          <path
            d="M21.2 7.7c1.1-1.4 3.3-.6 3.3 1.2V22H10.1c-2.1 0-3.2-2.4-1.9-4L21.2 7.7z"
            fill="#24B47E"
          />
        </svg>
      );

    case 'firebase':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M12 34L17.4 9.5c.3-1.2 1.9-1.4 2.5-.3L24 17l-12 17z" fill="#FFA000" />
          <path d="M12 34l18-17 4.2 17L24 40 12 34z" fill="#F57C00" />
          <path
            d="M12 34l19.4-19.2c.8-.8 2.1-.4 2.3.7L36 34l-12 6-12-6z"
            fill="#FFCA28"
          />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect
            x="10"
            y="10"
            width="28"
            height="28"
            rx="4"
            transform="rotate(45 24 24)"
            fill="#F05032"
          />
          <circle cx="24" cy="17" r="2.8" fill="#FFFFFF" />
          <circle cx="24" cy="31" r="2.8" fill="#FFFFFF" />
          <circle cx="31" cy="24" r="2.8" fill="#FFFFFF" />
          <path
            d="M19 12l5 5v14M24 17l7 7"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M24 8C15.16 8 8 15.16 8 24c0 7.08 4.58 13.06 10.94 15.18.8.14 1.1-.34 1.1-.76 0-.38-.02-1.64-.02-2.98-4.02.74-5.06-.98-5.38-1.88-.18-.46-.96-1.88-1.64-2.26-.56-.3-1.36-1.04-.02-1.06 1.26-.02 2.16 1.16 2.46 1.64 1.44 2.42 3.74 1.74 4.66 1.32.14-1.04.56-1.74 1.02-2.14-3.56-.4-7.28-1.78-7.28-7.9 0-1.74.62-3.18 1.64-4.3-.16-.4-.72-2.04.16-4.24 0 0 1.34-.42 4.4 1.64 1.28-.36 2.64-.54 4-.54s2.72.18 4 .54c3.06-2.08 4.4-1.64 4.4-1.64.88 2.2.32 3.84.16 4.24 1.02 1.12 1.64 2.54 1.64 4.3 0 6.14-3.74 7.5-7.3 7.9.58.5 1.08 1.46 1.08 2.96 0 2.14-.02 3.86-.02 4.4 0 .42.3.92 1.1.76A16.01 16.01 0 0040 24c0-8.84-7.16-16-16-16z"
            fill="currentColor"
          />
        </svg>
      );

    case 'gemini':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="geminiGrad" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="50%" stopColor="#9B72CB" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path
            d="M24 6c.9 9.5 8.5 17.1 18 18-9.5.9-17.1 8.5-18 18-.9-9.5-8.5-17.1-18-18 9.5-.9 17.1-8.5 18-18z"
            fill="url(#geminiGrad)"
          />
        </svg>
      );

    case 'n8n':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path
            d="M12 24h8l4-8h10M20 24l4 8h10"
            stroke="#EA4B71"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="11" cy="24" r="4" fill="#EA4B71" />
          <circle cx="20" cy="24" r="3.5" fill="#FF6D5A" />
          <circle cx="35" cy="16" r="4" fill="#EA4B71" />
          <circle cx="35" cy="32" r="4" fill="#EA4B71" />
        </svg>
      );

    case 'cursor':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <polygon points="24,7 39,16 39,32 24,41 9,32 9,16" fill="#191A19" stroke="#F3F0E9" strokeWidth="1.5" />
          <polygon points="24,7 39,16 24,24 9,16" fill="#5F5E59" />
          <polygon points="24,24 39,16 39,32 24,41" fill="#ADABA5" />
          <path d="M18 19l11 5-6.5 2.5L18 33V19z" fill="#FF4D5A" />
        </svg>
      );

    case 'canva':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="canvaGrad" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="24" cy="24" r="17" fill="url(#canvaGrad)" />
          <path
            d="M29.8 29.2c-1.5 1.8-3.6 2.8-6 2.8-4.3 0-7.3-3.2-7.3-7.8 0-4.9 3.4-8.4 7.8-8.4 2.3 0 4.2.9 5.3 2.4l-2.3 1.9c-.8-.9-1.7-1.4-2.9-1.4-2.6 0-4.5 2.2-4.5 5.4 0 3 1.7 5 4.2 5 1.5 0 2.7-.6 3.6-1.8l2.1 1.9z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'selenium':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="7" y="7" width="34" height="34" rx="6" fill="#43B02A" />
          <path
            d="M14.5 29.8c0 2.4 1.9 3.8 4.4 3.8 2.6 0 4.3-1.4 4.3-3.6 0-1.9-1.2-2.9-3.4-3.5l-1.4-.4c-1.1-.3-1.6-.7-1.6-1.4 0-.8.7-1.4 1.8-1.4 1.1 0 1.9.5 2.3 1.4l1.9-1c-.7-1.5-2.1-2.4-4.2-2.4-2.4 0-4.1 1.4-4.1 3.5 0 1.8 1.2 2.8 3.2 3.4l1.4.4c1.2.3 1.8.8 1.8 1.5 0 .9-.8 1.5-2 1.5-1.3 0-2.2-.6-2.6-1.6l-1.8.3z"
            fill="#FFFFFF"
          />
          <path
            d="M29.4 23.2c-2.8 0-4.8 2.1-4.8 5.2 0 3.2 2 5.2 5 5.2 2 0 3.5-.9 4.3-2.3l-1.8-1c-.5.8-1.4 1.3-2.4 1.3-1.5 0-2.5-.9-2.7-2.4h7.1c.1-.3.1-.7.1-1.1 0-2.9-1.9-4.9-4.8-4.9zm-2.3 4.2c.3-1.4 1.2-2.2 2.4-2.2 1.3 0 2.2.8 2.4 2.2h-4.8z"
            fill="#FFFFFF"
          />
          <path
            d="M27 17.6l3.4 3.4 7.2-7.6"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="8" y="8" width="32" height="32" rx="6" fill="#B91C1C" />
        </svg>
      );
  }
}
