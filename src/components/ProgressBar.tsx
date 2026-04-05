interface ProgressBarProps {
  percentage: number;
  label?: string;
  showLabel?: boolean;
}

export default function ProgressBar({
  percentage,
  label,
  showLabel = true,
}: ProgressBarProps) {
  const clampedPercentage = Math.min(Math.max(percentage, 0), 100);

  return (
    <div>
      {showLabel && label && (
        <div className="flex justify-between items-center mb-2">
          <p className="text-sm font-medium text-gray-700">{label}</p>
          <p className="text-sm font-semibold text-primary-600">
            {clampedPercentage}%
          </p>
        </div>
      )}
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-primary transition-all duration-500"
          style={{ width: `${clampedPercentage}%` }}
        ></div>
      </div>
    </div>
  );
}
