export type DocType = 'Assignment' | 'Essay' | 'Research Paper' | 'Case Study' | 'Literature Review' | 'Dissertation';
export type Country = 'USA' | 'UK' | 'Canada' | 'Australia' | 'India' | 'Other';
export type AcademicLevel = 'High School' | 'Undergraduate' | 'Masters' | 'PhD';
export type CitationStyle = 'APA' | 'Harvard' | 'MLA' | 'IEEE' | 'Chicago';

export interface EssayRequest {
  docType: DocType;
  topic: string;
  subject: string;
  country: Country;
  level: AcademicLevel;
  wordCount: number;
  citationStyle: CitationStyle;
  urgency: string;
}

export interface EssayContent {
  titlePage: {
    title: string;
    studentName: string;
    institution: string;
    course: string;
    instructor: string;
    date: string;
  };
  abstract?: string;
  introduction: string;
  bodySections: {
    heading: string;
    content: string;
  }[];
  conclusion: string;
  references: string[];
  appendix?: string;
  generationNote: string;
}

export interface Definition {
  term: string;
  definition: string;
}

export interface Flashcard {
  question: string;
  answer: string;
}

export interface StudyContent {
  topic: string;
  keyPoints: string[];
  definitions: Definition[];
  flashcards: Flashcard[];
}
