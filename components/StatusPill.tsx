import { statusMeta, type Status } from '@/data/roadmap';

export function StatusPill({ status, when }: { status: Status; when?: string }) {
  return <span className={`status status--${status}`}><i aria-hidden="true" />{statusMeta[status].label}{when ? <em>{when}</em> : null}</span>;
}
