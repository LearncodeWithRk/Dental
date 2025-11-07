import { ToothIcon } from '@/components/icons/tooth-icon';
import { cn } from '@/lib/utils';

export default function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <ToothIcon className="h-6 w-6 text-primary" />
      <span className="font-bold text-xl text-foreground">DentalFlow</span>
    </div>
  );
}
