import { ToothIcon } from './icons/tooth-icon';
import { cn } from '@/lib/utils';

export default function Logo({ className, dark = false }: { className?: string, dark?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="bg-primary p-2 rounded-md">
        <ToothIcon className="h-5 w-5 text-primary-foreground" />
      </div>
      <span className={cn("font-bold text-2xl", dark ? 'text-white' : 'text-foreground')}>DentaCare</span>
    </div>
  );
}
