import { cn } from '@/lib/utils';

export default function Logo({ className, dark = false }: { className?: string, dark?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="p-2 rounded-md">
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={cn(dark ? 'text-white' : 'text-primary')}>
            <path d="M7 21v-4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4"/>
            <path d="M16.5 3.5c-1.2-1.2-2.8-2-4.5-2s-3.3.8-4.5 2"/>
            <path d="M7 3h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/>
        </svg>
      </div>
      <span className={cn("font-bold text-2xl tracking-tighter", dark ? 'text-white' : 'text-secondary')}>Dentalcare</span>
    </div>
  );
}
