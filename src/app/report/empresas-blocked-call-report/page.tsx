"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import { Loader2 } from "lucide-react";
import {
  ChevronDown,
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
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
import { EmpresasBlockedCallsRepository } from "@/repositories/blockedCallReporteries/empresasBlockedCallRepository";
import { DateRangePicker } from "@/components/common/dateRangePicker";
import { DateRange } from "react-day-picker";

export default function EmpresasBlockedCallReportPage() {
  const [selectedDateRange, setSelectedDateRange] = useState<
    DateRange | undefined
  >(undefined);
  const [blockedNumber, setBlockedNumber] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pageSize, setPageSize] = useState<number>(10);
  const numberOptions = [5, 8, 10, 15, 20];
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [numPages, setNumPages] = useState<number>(1);

  // Format timestamp to date and time in user's timezone
  const formatDateTime = (timestamp: string) => {
    const dateObj = new Date(timestamp);
    return {
      date: format(dateObj, "PPP"),
      time: format(dateObj, "p"),
    };
  };

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const fromDate = selectedDateRange?.from;
        const toDate = selectedDateRange?.to;
        if (fromDate && toDate && fromDate > toDate) {
          setError("From date cannot be after To date.");
          setLoading(false);
          return;
        }

        const response =
          await EmpresasBlockedCallsRepository.getEmpresasBlockedCallReportApiRequest(
            blockedNumber,
            currentPage,
            pageSize,
            fromDate ? fromDate.toISOString().split("T")[0] : undefined,
            toDate ? toDate.toISOString().split("T")[0] : undefined
          );

        if (response.success && response.data) {
          setResults(response.data.results);
          setTotalCount(response.data.count);
          setNumPages(response.data.num_pages);
        } else {
          setResults([]);
          setTotalCount(0);
          setNumPages(1);
          setError(
            response.error ||
              "An error occurred while fetching data. Please try again."
          );
        }
      } catch (err) {
        setError("An error occurred while fetching data. Please try again.");
        setResults([]);
        setTotalCount(0);
        setNumPages(1);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedDateRange, blockedNumber, pageSize, currentPage]);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedDateRange, blockedNumber, pageSize]);
  return (
    <div className="container mx-auto py-8 px-2 md:px-4">
      <h1 className="text-2xl font-bold mb-6 text-center md:text-left px-2 md:px-10 lg:px-2">
        Blocked calls report
      </h1>
      {/* Filters */}
      <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex flex-col space-y-1.5">
            <label htmlFor="date-range" className="text-sm font-bold">
              Date range
            </label>
            <DateRangePicker
              date={selectedDateRange}
              setDate={setSelectedDateRange}
              calendarClassNames={{
                selected: ` border-amber-500 text-white hover:bg-[#28b868] hover:text-white `,
                range_middle: `bg-[#b9e5d2] dark:bg-gray-700 `,
                range_start: `bg-[#28b868] rounded-l-xl `,
                range_end: `bg-[#28b868] rounded-r-xl `,
                today: `text-blue-500 font-bold`,
                root: `p-10`,
                chevron: `text-black`,
              }}
            />
          </div>

          <div className="flex flex-col space-y-1.5">
            <label htmlFor="blocked-number" className="text-sm font-bold">
              Blocked number
            </label>
            <Input
              id="blocked-number"
              placeholder="Enter blocked number"
              value={blockedNumber}
              onChange={(e) => setBlockedNumber(e.target.value)}
            />
          </div>

          <div className="flex items-end">
            <Button
              className="border-2 border-[#28b868] dark:border-white bg-white dark:bg-gray-900 hover:bg-[#28b868] dark:hover:bg-[#28b868] text-[#000000] dark:text-white hover:text-white font-semibold py-1 px-4 rounded-md shadow-md transition duration-300 ease-in-out w-full md:w-auto"
              variant="outline"
              onClick={() => {
                setSelectedDateRange(undefined);
                setBlockedNumber("");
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
              <TableHead className="px-6 py-3 text-left text-sm font-bold text-gray-800 tracking-wider dark:text-gray-300">
                Blocked number
              </TableHead>
              <TableHead className="px-6 py-3 text-left text-sm font-bold text-gray-800 tracking-wider dark:text-gray-300">
                Date
              </TableHead>
              <TableHead className="px-6 py-3 text-left text-sm font-bold text-gray-800 tracking-wider dark:text-gray-300">
                Time
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
            {loading ? (
              <TableRow>
                <TableCell colSpan={3} className="px-6 py-4 text-center">
                  <div className="flex justify-center items-center">
                    <Loader2 className="h-5 w-5 animate-spin text-green-800 mr-2" />
                    <span>Loading results...</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : error ? (
              <TableRow>
                <TableCell
                  colSpan={3}
                  className="px-6 py-4 text-center text-red-500"
                >
                  {error}
                </TableCell>
              </TableRow>
            ) : results.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={3}
                  className="px-6 py-4 text-center text-gray-500 dark:text-gray-400"
                >
                  No results found for the filters applied.
                </TableCell>
              </TableRow>
            ) : (
              results.map((item, index) => {
                const { date, time } = formatDateTime(item.date_time);
                // Try all possible keys for blocked number
                const blockedNumber = item.blocked_number || "";
                return (
                  <TableRow
                    key={index}
                    className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-150 ease-in-out"
                  >
                    <TableCell className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-200">
                      {blockedNumber}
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
            {totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1}-
            {totalCount === 0
              ? 0
              : Math.min(
                  (currentPage - 1) * pageSize + results.length,
                  totalCount
                )}{" "}
            of {totalCount}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
              aria-label="First page"
            >
              <ChevronFirst className="text-gray-700 dark:text-gray-300 h-4 w-4" />
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
              aria-label="Previous page"
            >
              <ChevronLeft className="text-gray-700 dark:text-gray-300 h-4 w-4" />
            </button>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {numPages === 0 ? 1 : currentPage} of{" "}
              {numPages === 0 ? 1 : numPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(numPages, p + 1))}
              disabled={currentPage === numPages || numPages === 0}
              className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
              aria-label="Next page"
            >
              <ChevronRight className="text-gray-700 dark:text-gray-300 h-4 w-4" />
            </button>
            <button
              onClick={() => setCurrentPage(numPages)}
              disabled={currentPage === numPages || numPages === 0}
              className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
              aria-label="Last page"
            >
              <ChevronLast className="text-gray-700 dark:text-gray-300 h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
