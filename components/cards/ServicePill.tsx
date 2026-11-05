interface ServicePillProps {
  label: string;
  className: string;
}

export function ServicePill({ label, className }: ServicePillProps) {
  return <span className={className}>{label}</span>;
}
