import type { CaseStatus } from '../lib/types';
import { STATUS_LABELS, STATUS_STYLES } from '../lib/status';

export default function StatusBadge({ status }: { status: CaseStatus }) {
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${STATUS_STYLES[status]}`}>
      {STATUS_LABELS[status]}
    </span>
  );
}