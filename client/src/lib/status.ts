import type { CaseStatus } from './types';

export const STATUS_LABELS: Record<CaseStatus, string> = {
  new_case: 'New case',
  investigating: 'Investigating',
  evidence_submitted: 'Evidence submitted',
  under_review: 'Under review',
  assessment: 'Assessment',
  interrogation: 'Interrogation',
  case_solved: 'Case solved 🎉',
  buried: 'Buried ⚰️',
  cold_case: 'Cold case 🥶',
  withdrawn: 'Withdrawn',
};

export const STATUS_STYLES: Record<CaseStatus, string> = {
  new_case: 'bg-charcoal-600 text-bone',
  investigating: 'bg-amber-crypt/20 text-amber-crypt',
  evidence_submitted: 'bg-sky-500/20 text-sky-300',
  under_review: 'bg-indigo-500/20 text-indigo-300',
  assessment: 'bg-purple-500/20 text-purple-300',
  interrogation: 'bg-orange-500/20 text-orange-300',
  case_solved: 'bg-emerald-500/20 text-emerald-300',
  buried: 'bg-blood-crypt/20 text-blood-crypt',
  cold_case: 'bg-cyan-500/20 text-cyan-300',
  withdrawn: 'bg-charcoal-600 text-bone/60',
};