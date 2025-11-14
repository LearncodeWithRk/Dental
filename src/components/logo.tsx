import { cn } from '@/lib/utils';
import { ToothIcon } from '@/components/icons/tooth-icon';

export default function Logo({ className, dark = false }: { className?: string, dark?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
        <ToothIcon className={cn("h-full w-auto", dark ? 'text-white' : 'text-primary')} />
      <span className={cn("font-bold text-3xl tracking-tighter", dark ? 'text-white' : 'text-secondary')}>TRUSMILE</span>
    </div>
  );
}
