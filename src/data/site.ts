/**
 * Language-neutral site data: ids, URLs, tags, and image paths.
 * Translatable text for each id lives in src/data/content/<lang>.ts,
 * and TypeScript requires every language file to cover every id below.
 */

export const RESUME_URL =
  'https://docs.google.com/document/d/1JfpCW-rgDlxkCKuHGg8_kJIpEeM0M-q7cFDbakq9uo8/preview';

export interface ProjectData {
  id: string;
  tags: readonly string[];
  links?: readonly { kind: 'live' | 'github'; url: string }[];
  /** Screenshot paths under public/; alt text comes from the language files */
  images?: readonly string[];
  /** Path of a case study page about this project */
  caseStudy?: string;
}

export const LUNIT_CASE_STUDY = '/case-studies/lunit-data-management/';

/** Ordered strongest story first. Older work lives in the experience timeline. */
export const professionalProjects = [
  {
    id: 'lunit-pipeline',
    tags: ['Python', 'Prefect', 'Kubernetes', 'GCP', 'Terraform'],
  },
  {
    id: 'lunit-dms',
    caseStudy: LUNIT_CASE_STUDY,
    tags: ['Python', 'PostgreSQL', 'DICOM', 'GCP', 'Kubernetes'],
  },
  {
    id: 'lunit-annotation',
    tags: ['Python', 'FastAPI', 'DICOM', 'WebGL', 'Kubernetes'],
  },
  {
    id: 'anvo',
    links: [{ kind: 'live', url: 'https://anvo.tech' }],
    images: ['/projects/anvo/1.png', '/projects/anvo/2.png', '/projects/anvo/3.png'],
    tags: ['Python', 'LangGraph', 'RAG', 'pgvector', 'Laravel'],
  },
  {
    id: 'arbor',
    links: [{ kind: 'live', url: 'https://arbortech.io' }],
    images: ['/projects/arbor/1.png', '/projects/arbor/2.png', '/projects/arbor/3.png'],
    tags: ['React', 'TypeScript', 'Supabase', 'MCP'],
  },
] as const satisfies readonly ProjectData[];

export const personalProjects = [
  {
    id: 'dolmen-spot',
    links: [
      { kind: 'live', url: 'https://www.dolmen.spot' },
      { kind: 'github', url: 'https://github.com/TheBeege/dolmen-spot' },
    ],
    images: ['/projects/dolmen-spot/1.png', '/projects/dolmen-spot/2.png', '/projects/dolmen-spot/3.png'],
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Playwright'],
  },
  {
    id: 'meddaas',
    links: [
      { kind: 'live', url: 'https://meddaas.beege.works' },
      { kind: 'github', url: 'https://github.com/CodeSeoul/MedDaaS' },
    ],
    images: ['/projects/meddaas/1.png', '/projects/meddaas/2.png', '/projects/meddaas/3.png'],
    tags: ['FastAPI', 'Python', 'LLM / RAG', 'PostgreSQL', 'SpoonAI SDK'],
  },
] as const satisfies readonly ProjectData[];

/** Newest first. `accent` highlights the most recent chapter of the timeline. */
export const experience = [
  { id: 'anvo', accent: true },
  { id: 'arbor', accent: true },
  { id: 'lunit-pm-lead', accent: true },
  { id: 'lunit-platform-lead', accent: true },
  { id: 'lunit-senior-engineer', accent: true },
  { id: 'posicube', accent: false },
  { id: 'pubg', accent: false },
  { id: 'sk-techx', accent: false },
  { id: 'riot', accent: false },
  { id: 'chainsaw-rabbit', accent: false },
  { id: 'asurion', accent: false },
] as const;

export type ProjectId =
  | (typeof professionalProjects)[number]['id']
  | (typeof personalProjects)[number]['id'];
export type ExperienceId = (typeof experience)[number]['id'];
