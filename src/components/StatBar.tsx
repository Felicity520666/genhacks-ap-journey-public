// No import needed — jsx-runtime handles React automatically

interface StatBarProps {
  label: string;
  value: number;
  iconSrc?: string;
}

export default function StatBar({ label, value, iconSrc }: StatBarProps) {
  return (
    <div className="stat-bar" role="status" aria-label={`${label}: ${value}`}>
      {iconSrc && <img className="stat-bar__icon" src={iconSrc} alt="" aria-hidden="true" />}
      <span className="stat-bar__label">{label}</span>
      <span className="stat-bar__value">{value}</span>
    </div>
  );
}
