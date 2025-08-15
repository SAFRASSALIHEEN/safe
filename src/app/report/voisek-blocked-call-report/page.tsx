"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import { CalendarIcon, Loader2 } from "lucide-react";
import {
  ChevronDown,
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AppDispatch, RootState } from "@/store";
import { useDispatch, useSelector } from "react-redux";
import { VoisekBlockedCallsService } from "@/services/blockedCallService/voisekBlockedCallService";
import { ExtractDateTime } from "@/lib/extractDateTime";

const VoisekBlockedCallReport = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [fromDate, setFromDate] = useState<Date | undefined>(undefined);
  const [toDate, setToDate] = useState<Date | undefined>(undefined);
  const [sourceNumber, setSourceNumber] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [pageSize, setPageSize] = useState<number>(10);
  const numberOptions = [5, 8, 10, 15, 20];
  const [currentPage, setCurrentPage] = useState<number>(1);
  const blockCallReportState = useSelector(
    (state: RootState) => state.voisekBlocedCallsReport
  );

  // Format phone number to be more readable
  const formatPhoneNumber = (phoneNumber: string) => {
    return phoneNumber;
  };

  const handlePages = (value: any): void => {
    setCurrentPage(value);
  };


  useEffect(() => {
    (async () => {
      if (fromDate && toDate && fromDate > toDate) {
        setError("From date cannot be after To date.");
        setLoading(false);
        return;
      } else {
        await VoisekBlockedCallsService.getVoisekBlockedCall(
          dispatch,
          sourceNumber,
          currentPage,
          pageSize, // Make sure this is being used
          fromDate?.toISOString().split("T")[0],
          toDate?.toISOString().split("T")[0]
        );
      }
    })();
  }, [dispatch, fromDate, toDate, sourceNumber, pageSize, currentPage]);

  // Fetch data from API

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [fromDate, toDate, sourceNumber, pageSize]);

  return (
    <div className="p-4 dark:bg-[#1E293B] bg-gray-50 text-black dark:text-white ">
      <div className="container   px-4">
        <div className="flex text-2xl md:ml-0 lg:ml-0 xl:ml-0 2xl:ml-0 ml-7 mt-1 font-semibold text-center md:text-left">
          Blocked calls
        </div>

        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex flex-col space-y-1.5">
              <label htmlFor="date-range" className="text-sm font-bold">
                Date range
              </label>
              <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                <PopoverTrigger asChild>
                  <Button
                    id="date-range"
                    variant="outline"
                    className={cn(
                      "justify-start text-left font-normal",
                      !fromDate && !toDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {fromDate && toDate ? (
                      <>
                        {format(fromDate, "PPP")} - {format(toDate, "PPP")}
                      </>
                    ) : (
                      <span>Select date range</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    initialFocus
                    mode="range"
                    defaultMonth={fromDate}
                    selected={{
                      from: fromDate,
                      to: toDate,
                    }}
                    onSelect={(range) => {
                      setFromDate(range?.from);
                      setToDate(range?.to);
                      if (range?.to) {
                        setIsCalendarOpen(false);
                      }
                    }}
                    numberOfMonths={2}
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="flex flex-col space-y-1.5">
              <label htmlFor="source-number" className="text-sm font-bold">
                Source number
              </label>
              <Input
                id="source-number"
                placeholder="Enter source number"
                value={sourceNumber}
                onChange={(e) => setSourceNumber(e.target.value)}
              />
            </div>

            <div className="flex items-end">
              <Button
                className="border-2 border-[#3128B7] dark:border-white bg-[#3128B7] dark:bg-gray-900 hover:bg-[#3128B7] dark:hover:bg-[#3128B7] text-white dark:text-white hover:text-white font-semibold py-1 px-4
                                rounded-md shadow-md transition duration-300 ease-in-out w-full cursor-pointer md:w-auto"
                variant="outline"
                onClick={() => {
                  setFromDate(undefined);
                  setToDate(undefined);
                  setSourceNumber("");
                }}
              >
                Clear filters
              </Button>
            </div>
          </div>
        </div>

        {/* Results Table */}
        <div className="overflow-x-auto border border-gray-200 rounded-lg shadow-sm dark:border-gray-700">
          <Table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <TableHeader className="bg-gray-50 dark:bg-gray-800 sticky top-0 z-10">
              <TableRow>
                <TableHead className="px-6 py-3 text-left text-xs font-semibold text-black  tracking-wider dark:text-gray-100">
                  Source number
                </TableHead>
                <TableHead className="px-6 py-3 text-left text-xs font-semibold text-black  tracking-wider dark:text-gray-100">
                  Date
                </TableHead>
                <TableHead className="px-6 py-3 text-left text-xs font-semibold text-black  tracking-wider dark:text-gray-100">
                  Time
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
              {blockCallReportState.items.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="px-6 py-4 text-center text-gray-500 dark:text-gray-400"
                  >
                    No block calls report entries found.
                  </TableCell>
                </TableRow>
              ) : (
                blockCallReportState.items.map((item, index) => {
                  const { date, time } = ExtractDateTime.extractDateTime(
                    item.date_time
                  );
                  return (
                    <TableRow
                      key={index}
                      className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-150 ease-in-out"
                    >
                      <TableCell className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-200">
                        {formatPhoneNumber(item.blocked_number)}
                      </TableCell>
                      <TableCell className="px-6 py-3 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                        {date}
                      </TableCell>
                      <TableCell className="px-6 py-3 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                        {time}
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center w-full mt-6 p-4 bg-gray-100 border-1 dark:bg-gray-800 rounded-lg shadow-sm">
          <div className="flex items-center gap-3 mb-4 md:mb-0">
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Entries per page:
            </p>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-md border border-gray-300 bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-600"
                >
                  {pageSize}
                  <ChevronDown className="ml-2 h-4 w-4 text-gray-500 dark:text-gray-400" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-white border border-gray-200 rounded-md shadow-lg dark:bg-gray-800 dark:border-gray-700">
                {numberOptions.map((number) => (
                  <DropdownMenuItem
                    key={number}
                    onSelect={() => setPageSize(number)}
                    className="px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
                  >
                    {number}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="text-sm text-gray-700 dark:text-gray-300">
              {blockCallReportState.items.length === 0
                ? 0
                : (currentPage - 1) * pageSize + 1}
              -
              {(currentPage - 1) * pageSize + blockCallReportState.items.length}{" "}
              of {blockCallReportState.count}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handlePages(1)}
                disabled={currentPage === 1}
                className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                aria-label="First page"
              >
                <ChevronFirst className="text-gray-700 dark:text-gray-300 h-4 w-4" />
              </button>
              <button
                onClick={() => handlePages(currentPage - 1)}
                disabled={currentPage === 1}
                className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                aria-label="Previous page"
              >
                <ChevronLeft className="text-gray-700 dark:text-gray-300 h-4 w-4" />
              </button>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {blockCallReportState.currentPage} of{" "}
                {blockCallReportState.numPages}
              </span>
              <button
                onClick={() => handlePages(currentPage + 1)}
                disabled={currentPage === blockCallReportState.numPages}
                className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                aria-label="Next page"
              >
                <ChevronRight className="text-gray-700 dark:text-gray-300 h-4 w-4" />
              </button>
              <button
                onClick={() => handlePages(blockCallReportState.numPages)}
                disabled={currentPage === blockCallReportState.numPages}
                className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                aria-label="Last page"
              >
                <ChevronLast className="text-gray-700 dark:text-gray-300 h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoisekBlockedCallReport;
