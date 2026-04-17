import { InfoIcon } from 'lucide-react';

export function RankingDisclaimer() {
  return (
    <div className="flex items-center gap-2 rounded-md bg-muted px-3 py-2 text-xs text-muted-foreground">
      <InfoIcon className="h-3.5 w-3.5 shrink-0" />
      <span>Stories are ranked by current point values, not historical rankings.</span>
    </div>
  );
}
