import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

export const Spinner = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-9 h-9',
  };
  return <Loader2 className={`animate-spin text-[#C9363E] ${sizes[size]} ${className}`} />;
};

export const Alert = ({ type = 'error', message, onClose }) => {
  if (!message) return null;
  const styles =
    type === 'success'
      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
      : 'bg-red-50 border-red-200 text-red-800';
  const Icon = type === 'success' ? CheckCircle2 : AlertCircle;

  return (
    <div className={`flex items-center justify-between gap-3 px-4 py-3 rounded-lg border text-sm ${styles}`}>
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4 shrink-0" />
        <span>{message}</span>
      </div>
      {onClose && (
        <button type="button" onClick={onClose} className="text-xs font-medium underline">
          Dismiss
        </button>
      )}
    </div>
  );
};

export const Avatar = ({ name = 'User', src, size = 'md' }) => {
  const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-16 h-16 text-xl',
    xl: 'w-20 h-20 text-2xl',
  };
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`${sizes[size]} rounded-full object-cover border border-[#EADFD2] shrink-0`}
      />
    );
  }

  return (
    <div
      className={`${sizes[size]} rounded-full bg-[#C9363E]/10 text-[#C9363E] font-semibold flex items-center justify-center border border-[#C9363E]/20 shrink-0`}
    >
      {initials || 'U'}
    </div>
  );
};

export const EmptyState = ({ icon: Icon, title, description, action }) => (
  <div className="bg-white border border-[#EADFD2] rounded-xl p-10 text-center">
    {Icon && (
      <div className="w-12 h-12 rounded-full bg-[#FFF8E7] border border-[#EADFD2] flex items-center justify-center mx-auto mb-3 text-[#574B46]">
        <Icon className="w-6 h-6" />
      </div>
    )}
    <h3 className="text-base font-semibold text-[#211C1A]">{title}</h3>
    {description && <p className="text-sm text-[#574B46] mt-1 max-w-md mx-auto">{description}</p>}
    {action && <div className="mt-4">{action}</div>}
  </div>
);
