"use client";
import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { DateRange, ClassNames, getDefaultClassNames } from "react-day-picker"; // Import getDefaultClassNames
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar"; // <-- must use your custom Calendar
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface DateRangePicker {
  date: DateRange | undefined;
  setDate: (date: DateRange | undefined) => void;
  className?: string;
  calendarClassNames?: Partial<ClassNames>; // Use Partial<ClassNames> here
}

export function DateRangePicker({
  date,
  setDate,
  className,
  calendarClassNames,
}: DateRangePicker) {
  const today = new Date();

  // Get default class names once
  const defaultCalendarClassNames = getDefaultClassNames();
  const [numMonths, setNumMonths] = React.useState(2);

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
              "w-[300px] justify-start text-left font-normal",
              !date && "text-muted-foreground"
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
        <PopoverContent
          className=" w-auto p-4 mr-7 dark:bg-[#1E293B]"
          align="start"
        >
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={setDate}
            numberOfMonths={numMonths}
            showOutsideDays={false} // Only show current month's days, hide other months' days
            classNames={{
              ...defaultCalendarClassNames,
              ...calendarClassNames,
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
