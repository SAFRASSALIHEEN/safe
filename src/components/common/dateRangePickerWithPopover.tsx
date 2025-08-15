'use client'
import * as React from "react";
import { format, addDays } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { DateRange, ClassNames, getDefaultClassNames } from "react-day-picker"; // Import getDefaultClassNames

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface DateRangePickerWithPopoverProps {
  date: DateRange | undefined;
  setDate: (date: DateRange | undefined) => void;
  className?: string;
  calendarClassNames?: Partial<ClassNames>; // Use Partial<ClassNames> here
}

export function DateRangePickerWithPopover({
  date,
  setDate,
  className,
  calendarClassNames,
}: DateRangePickerWithPopoverProps) {
  const today = new Date();
  const fourteenDaysBeforeToday = addDays(today, -14);

  const disabledDates = {
    from: fourteenDaysBeforeToday,
    to: today,
  };

  // Get default class names once
  const defaultCalendarClassNames = getDefaultClassNames();
  const [numMonths, setNumMonths] = React.useState(2); // Default to 2 months
  const MOBILE_BREAKPOINT = 620; 
  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < MOBILE_BREAKPOINT) {
        setNumMonths(1);
      } else {
        setNumMonths(2);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []); 

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "md:w-[320px] w-full justify-start  bg-white text-left font-normal",
              !date && "text-muted-foreground dark:bg-gray-700 dark:border-gray-600  dark:text-white"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "yyyy-MM-dd")} -{" "}
                  {format(date.to, "yyyy-MM-dd")}
                </>
              ) : (
                format(date.from, "yyyy-MM-dd")
              )
            ) : (
              <span>Pick a date range</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className=" w-auto p-4 mr-7 dark:bg-[#1E293B]" align="start">
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={setDate}
            numberOfMonths={numMonths}
            disabled={disabledDates}
            // Combine default class names with your overrides
            classNames={{
              ...defaultCalendarClassNames, // Spread the defaults first
              ...calendarClassNames,        // Then spread your custom ones to override
              // Ensure cn is used if you want Tailwind merging for individual class names
              // For example, if you want to extend `day` instead of replacing it:
              // day: cn(defaultCalendarClassNames.day, calendarClassNames?.day),
              // But for most specific overrides like 'selected', direct override is fine.
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}