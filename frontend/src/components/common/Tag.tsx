import React from 'react';

interface TagProps {
  label: string;
  variant?: 'default' | 'beginner' | 'intermediate' | 'advanced' | 'active' | 'outline';
  onClick?: () => void;
  className?: string;
  icon?: React.ReactNode;
}

export const Tag: React.FC<TagProps> = ({
  label,
  variant = 'default',
  onClick,
  className = '',
  icon
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'beginner':
        return 'bg-emerald-100 dark:bg-emerald-950 text-emerald-950 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800/50';
      case 'intermediate':
        return 'bg-amber-100 dark:bg-amber-950 text-amber-950 dark:text-amber-300 border-amber-300 dark:border-amber-800/50';
      case 'advanced':
        return 'bg-purple-100 dark:bg-purple-950 text-purple-950 dark:text-purple-300 border-purple-300 dark:border-purple-800/50';
      case 'active':
        return 'bg-black dark:bg-indigo-600 text-white border-black dark:border-indigo-500 font-bold';
      case 'outline':
        return 'bg-white dark:bg-slate-900 text-black dark:text-slate-200 border-slate-300 dark:border-slate-700';
      default:
        return 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-200 border-slate-300 dark:border-slate-700';
    }
  };

  const Component = onClick ? 'button' : 'span';

  return (
    <Component
      onClick={onClick}
      aria-label={`${label} tag`}
      title={label}
      tabIndex={onClick ? 0 : undefined}
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold border transition-all ${getVariantStyles()} ${
        onClick ? 'cursor-pointer hover:bg-black hover:text-white hover:border-black focus-visible:outline-3 focus-visible:outline-black' : ''
      } ${className}`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span className="truncate">{label}</span>
    </Component>
  );
};
