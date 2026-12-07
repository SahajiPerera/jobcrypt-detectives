// Shared. Do not rename statuses without telling the other person.
export type CaseStatus =
  | 'new_case'
  | 'investigating'
  | 'evidence_submitted'
  | 'under_review'
  | 'assessment'
  | 'interrogation'
  | 'case_solved'
  | 'buried'
  | 'cold_case'
  | 'withdrawn';

export interface Case {
  id: number;
  user_id: number;
  company_name: string;
  role: string;
  package: string | null;
  location: string | null;
  status: CaseStatus;
  drive_date: string | null;
  deadline: string | null;
  eligibility: string | null;
  application_link: string | null;
  rounds: string[];
  readiness: number;
  buried_reason: string | null;
  last_touched_at: string;
  created_at: string;
}
