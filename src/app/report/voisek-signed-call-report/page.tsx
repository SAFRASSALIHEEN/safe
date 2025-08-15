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
import { VoisekSignedCallsService } from "@/services/signedcallServices/voisekSignedCallService";
import { AppDispatch } from "@/store";
import { useDispatch } from "react-redux";
import { DateRangePicker } from "@/components/common/dateRangePicker";
import { DateRange } from "react-day-picker";

export default function VoisekSignedCallReport() {
  const dispatch = useDispatch<AppDispatch>();
  const [selectedDateRange, setSelectedDateRange] = useState<
    DateRange | undefined
  >(undefined);
  const [sourceNumber, setSourceNumber] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pageSize, setPageSize] = useState<number>(10);
  const numberOptions = [5, 8, 10, 15, 20];
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [numPages, setNumPages] = useState<number>(1);

  // Format phone number to be more readable
  const formatPhoneNumber = (phoneNumber: string) => {
    return phoneNumber;
  };

  // Format timestamp to date and time separately
  const formatDate = (timestamp: string) => {
    return format(new Date(timestamp), "PPP");
  };
  const formatTime = (timestamp: string) => {
    return format(new Date(timestamp), "p");
  };

  // Fetch data from API when filters change
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        let search = sourceNumber ? sourceNumber : "";
        const fromDate = selectedDateRange?.from;
        const toDate = selectedDateRange?.to;
        if (fromDate && toDate && fromDate > toDate) {
          setError("From date cannot be after To date.");
          setLoading(false);
          return;
        }

        const response = await VoisekSignedCallsService.getVoisekSignedCall(
          dispatch,
          search,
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
  }, [selectedDateRange, sourceNumber, pageSize, currentPage]);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedDateRange, sourceNumber, pageSize]);

  return (
    <div className="container  p-4  px-7">
      <div className="flex text-2xl md:ml-0 lg:ml-0 xl:ml-0 2xl:ml-0 ml-7 mt-1 font-semibold text-center md:text-left">
        Signed calls report
      </div>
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
                selected: ` border-amber-500 text-white hover:bg-[#3128B7] hover:text-white `,
                range_middle: `bg-[#BFBCE9] dark:bg-gray-700 `,
                range_start: `bg-[#3128B7] rounded-l-xl `,
                range_end: `bg-[#3128B7] rounded-r-xl `,
                today: `text-blue-500 font-bold`,
                root: `p-10`,
                chevron: `text-black`,
              }}
            />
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
                setSelectedDateRange(undefined);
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
              <TableHead className="px-6 py-3 text-left text-xs font-bold text-black  tracking-wider dark:text-gray-100">
                Source number
              </TableHead>
              <TableHead className="px-6 py-3 text-left text-xs font-bold text-black  tracking-wider dark:text-gray-100">
                Date
              </TableHead>
              <TableHead className="px-6 py-3 text-left text-xs font-bold text-black  tracking-wider dark:text-gray-100">
                Time
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
            {loading ? (
              <TableRow>
                <TableCell colSpan={3} className="px-6 py-4 text-center">
                  <div className="flex justify-center items-center">
                    <Loader2 className="h-5 w-5 animate-spin text-primary mr-2" />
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
                  No results found.
                </TableCell>
              </TableRow>
            ) : (
              results.map((item, index) => (
                <TableRow
                  key={index}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-150 ease-in-out"
                >
                  <TableCell className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-200">
                    {formatPhoneNumber(item.sourceNumber)}
                  </TableCell>
                  <TableCell className="px-6 py-3 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                    {formatDate(item.callDate)}
                  </TableCell>
                  <TableCell className="px-6 py-3 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                    {formatTime(item.callDate)}
                  </TableCell>
                </TableRow>
              ))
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
