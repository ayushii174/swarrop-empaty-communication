export default function ProgressBar({ label, value, color = 'from-primary-400 to-violet-400', textColor = 'text-primary-600 dark:text-primary-400' }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between text-xs font-medium">
        <span className="text-gray-600 dark:text-gray-300">{label}</span>
        <span className={textColor}>{value}%</span>
      </div>
      <div className="progress-bar">
        <div
          className={`progress-fill bg-gradient-to-r ${color}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
