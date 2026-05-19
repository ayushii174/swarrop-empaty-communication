export default function DashboardCard({ title, subtitle, icon: Icon, iconBg, children, className = '' }) {
  return (
    <div className={`glass-card p-5 flex flex-col gap-4 animate-fade-in ${className}`}>
      <div className="flex items-center gap-3">
        {Icon && (
          <div className={`p-2.5 rounded-xl ${iconBg ?? 'bg-primary-100 dark:bg-primary-900/30'}`}>
            <Icon size={20} className="text-primary-600 dark:text-primary-400" />
          </div>
        )}
        <div>
          <h3 className="font-semibold text-gray-800 dark:text-gray-100 text-sm">{title}</h3>
          {subtitle && <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{subtitle}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}
