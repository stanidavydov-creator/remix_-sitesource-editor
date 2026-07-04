export type Page = 'home' | 'apply';

export interface ApplicationFormData {
  fullName: string;
  age: string;
  email: string;
  whatsapp: string;
  track: string;
  backupDays: string[];
  availability: string;
  experience: string;
  notation: string;
  voiceType: string;
  goals: string;
}
