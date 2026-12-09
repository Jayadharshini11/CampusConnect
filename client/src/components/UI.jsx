import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

export const Spinner = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-9 h-9',
  };
  return <Loader2 className={`animate-spin text-[#8299AC] ${sizes[size]} ${className}`} />;
};

export const Alert = ({ type = 'error', message, onClose }) => {
  if (!message) return null;
  const styles =
    type === 'success'
      ? 'bg-emerald-950/60 border-emerald-700/60 text-emerald-200'
      : 'bg-[#702D38]/30 border-[#702D38] text-[#DCE8F0]';
  const Icon = type === 'success' ? CheckCircle2 : AlertCircle;

  return (
    <div className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-sm ${styles}`}>
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4 shrink-0 text-[#DCE8F0]" />
        <span>{message}</span>
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="text-xs font-medium text-[#8299AC] hover:text-[#E2E8ED] underline"
        >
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
        className={`${sizes[size]} rounded-full object-cover border border-[#34404D] shrink-0`}
      />
    );
  }

  return (
    <div
      className={`${sizes[size]} rounded-full bg-[#702D38]/40 text-[#DCE8F0] font-semibold flex items-center justify-center border border-[#702D38] shrink-0`}
    >
      {initials || 'U'}
    </div>
  );
};

export const EmptyState = ({ icon: Icon, title, description, action }) => (
  <div className="bg-[#253545] border border-[#34404D] rounded-xl p-10 text-center">
    {Icon && (
      <div className="w-12 h-12 rounded-xl bg-[#1D2A38] border border-[#34404D] flex items-center justify-center mx-auto mb-3 text-[#8299AC]">
        <Icon className="w-6 h-6" />
      </div>
    )}
    <h3 className="text-base font-semibold text-[#E2E8ED]">{title}</h3>
    {description && <p className="text-sm text-[#AAB7C4] mt-1 max-w-md mx-auto">{description}</p>}
    {action && <div className="mt-4">{action}</div>}
  </div>
);

export const Card = ({ children, className = '' }) => (
  <div className={`bg-[#253545] border border-[#34404D] rounded-xl ${className}`}>{children}</div>
);

export const Badge = ({ children, variant = 'ice', className = '' }) => {
  const variants = {
    ice: 'bg-[#1D2A38] text-[#DCE8F0] border-[#34404D]',
    burgundy: 'bg-[#702D38]/30 text-[#DCE8F0] border-[#702D38]',
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-[11px] font-medium border ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
