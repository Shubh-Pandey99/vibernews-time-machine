'use client';

import { useState } from 'react';
import { CalendarIcon, Shuffle } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { cn } from '@/lib/utils';
import { Button, buttonVariants } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { formatDisplayDate } from '@/lib/date-utils';
import type { Milestone } from '@/types';

const HN_START = new Date('2007-01-01T00:00:00Z');

interface DateNavigatorProps {
  selectedDate: string;
  onDateChange: (date: string) => void;
  onRandomDay?: () => void;
  milestones?: Milestone[];
}

export function DateNavigator({
  selectedDate,
  onDateChange,
  onRandomDay,
  milestones = [],
}: DateNavigatorProps) {
  const [open, setOpen] = useState(false);

  const selected = selectedDate ? parseISO(selectedDate) : undefined;

  function handleSelect(day: Date | undefined) {
    if (!day) return;
    onDateChange(format(day, 'yyyy-MM-dd'));
    setOpen(false);
  }

  return (
    <div className="space-y-3">
      {/* Primary controls: date picker + random day */}
      <div className="flex flex-wrap items-center gap-2">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger
            className={cn(
              buttonVariants({ variant: 'outline' }),
              'w-[200px] justify-start text-left font-normal'
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4 shrink-0" />
            {selectedDate ? formatDisplayDate(selectedDate) : 'Select a date'}
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={selected}
              onSelect={handleSelect}
              disabled={(day) => day < HN_START || day > new Date()}
              initialFocus
            />
          </PopoverContent>
        </Popover>

        {onRandomDay && (
          <Button variant="secondary" onClick={onRandomDay} className="gap-2">
            <Shuffle className="h-4 w-4" />
            Random Day
          </Button>
        )}
      </div>

      {/* Milestone presets */}
      {milestones.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {milestones.map((m) => (
            <Button
              key={m.id}
              variant={selectedDate === m.date ? 'default' : 'outline'}
              size="sm"
              className="h-7 text-xs"
              title={m.description}
              onClick={() => onDateChange(m.date)}
            >
              {m.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
