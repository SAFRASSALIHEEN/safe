"use client";
import React, { useEffect } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  XAxis,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { ListTodo, TrendingUp } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store";
import { VoisekSignedCallStatisticsService } from "@/services/signedCallStatistcisServices/voisekSignedCallStatisticsService";
import { ExtractDateTime } from "@/lib/extractDateTime";
import { VoisekBlockedCallsService } from '@/services/blockedCallService/voisekBlockedCallService';
import { VoisekBlockedCallStatisticsService } from '@/services/blockedCallStatisticsServices/voisekBlockedCallStatisticsService';

const chartConfig = {
  views: {
    label: "Total Blocked calls",
  },
  BlockedCallCount: {
    label: "Blocked calls count",
    color: "#5a53c5",
  },
} satisfies ChartConfig;

const radarchartConfig = {
  BlockedCallCount: {
    label: "Blocked calls count",
    color: "#5a53c5",
  },
} satisfies ChartConfig;

const VoisekBlockCallStatistics = () => {
  const dispatch = useDispatch<AppDispatch>();
  const blockedCallStatisticsState = useSelector(
    (state: RootState) => state.voisekBlockedCallStatics
  );

  const [activeChart, setActiveChart] =
    React.useState<keyof typeof chartConfig>("BlockedCallCount");

  useEffect(() => {
    (async () => {
      await VoisekBlockedCallStatisticsService.getVoisekBlockedCallStatistics(
        dispatch
      );
    })();
  }, [dispatch]);
  return (

    <div className="p-4 dark:bg-[#1E293B] bg-gray-50 text-black dark:text-white ">
      <div className="flex items-center justify-center flex-col h-full mt-15 md:mt-0">
        {/* Main Content Container - Controls overall width */}
        <div className="w-full md:w-[90%] lg:w-[70%] xl:w-[98%] 2xl:w-[98%]">
          {/* Bar Chart Card Header - Moved up to be directly below the main title for better flow */}
          <CardHeader className="flex flex-col items-stretch border-b !p-0 mt-[-20px] sm:flex-row">
            <div className="flex flex-1 flex-col justify-center gap-1 px-6 pb-3 sm:!py-0">
              <CardTitle>Blocked calls statistics</CardTitle>
              <CardDescription>
                Overview of the blocked calls in the last 30 days
              </CardDescription>
            </div>
            <div className="flex">
              <button className="data-[active=true]:bg-muted/50 relative z-30 flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left even:border-l sm:border-t-0 sm:border-l sm:px-8 sm:py-6">
                <span className="text-black font-bold text-xs uppercase">
                  Total blocked calls
                </span>
                <span className="text-muted-foreground text-center text-[10px] uppercase">
                  - last 30 days -
                </span>
                <span className="text-lg text-center leading-none font-bold sm:text-3xl">
                  {
                    blockedCallStatisticsState.items?.last_30_days_blocked_calls
                      .last_30_days_total_blocked_calls
                  }
                </span>

              </button>
            </div>
          </CardHeader>

          {/* Bar Chart Card */}
          <Card className="mt-3 dark:bg-gray-800">
            <CardTitle className='px-7 '>Blocked calls per day</CardTitle>
            <CardContent className="px-2 h-[220px] sm:p-6">

              <ChartContainer
                config={chartConfig}
                className="aspect-auto h-[210px] w-full"
              >
                <BarChart
                  accessibilityLayer
                  data={
                    blockedCallStatisticsState.items?.last_30_days_blocked_calls
                      .bar_chart_data
                  }
                  margin={{
                    left: 12,
                    right: 12,
                  }}
                  maxBarSize={30}
                >
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="date"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    minTickGap={32}
                    className="dark:text-gray-400" // Apply text color for dark mode
                    tickFormatter={(value) => {
                      const date = new Date(value);
                      return date.toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      });
                    }}
                  />
                  <ChartTooltip
                    content={
                      <ChartTooltipContent
                        className="w-[150px]"
                        nameKey="views"
                        labelFormatter={(value) => {
                          return new Date(value).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          });
                        }}
                      />
                    }
                  />
                  <Bar
                    dataKey={activeChart}
                    fill={`var(--color-${activeChart})`}
                  />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Container for Radar Chart and Table - Stacks on small, side-by-side on md and up */}
          <div className="flex flex-col md:flex-row w-full gap-5 mt-4">
            {/* Radar Chart Card */}
            {/* Adjusted internal layout of radar card for better responsiveness */}
            <Card className="flex w-full  flex-col  items-center dark:bg-gray-800 p-4">
              {" "}
              {/* Added p-4 for internal padding */}
              <div className="w-full ">
                {" "}
                {/* On small screens, takes full width, on medium and up, 3/5 width */}
                <CardHeader className="items-center pb-2 mt-3">
                  {" "}
                  {/* Reduced padding bottom */}
                  <CardTitle>Blocked calls by week</CardTitle>
                  <CardDescription>
                    Weekly behavior for blocked calls
                  </CardDescription>
                </CardHeader>
                <CardContent className="pb-0 pt-0">
                  {" "}
                  {/* Adjusted padding */}
                  <ChartContainer
                    config={radarchartConfig}
                    className="mx-auto w-full aspect-square max-h-[250px]"
                  >
                    <RadarChart
                      data={
                        blockedCallStatisticsState.items?.blocked_call_by_week
                          .radar_chart_data
                      }
                    >
                      <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent />}
                      />
                      <PolarAngleAxis dataKey="day" />
                      <PolarGrid />
                      <Radar
                        dataKey="BlockedCallCount"
                        fill="#5a53c5"
                        fillOpacity={0.2}
                        dot={{
                          r: 4,
                          fillOpacity: 1,
                        }}
                      />
                    </RadarChart>
                  </ChartContainer>
                </CardContent>
              </div>
            </Card>

            {/* Top Source Number Table Card */}
            <div className="w-full md:w-1/2">
              {" "}
              {/* Ensures this div takes full width on small screens */}
              <Card className="bg-white dark:bg-gray-800 h-full">
                {" "}
                {/* Added h-full to make card fill available height */}
                <CardHeader className="flex flex-row items-center justify-between ">
                  <CardTitle className="text-sm font-bold text-black dark:text-gray-100">
                    Top blocked numbers
                  </CardTitle>
                  <div className="h-6 w-6 rounded-full bg-red-100 flex items-center justify-center">
                    <ListTodo className="h-4 w-4 text-red-700" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto border border-gray-200 rounded-lg shadow-sm dark:border-gray-700">
                    <Table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                      <TableHeader className="bg-gray-50 dark:bg-gray-800 sticky top-0 z-10">
                        <TableRow>
                          <TableHead className="px-6 py-3 text-left text-xs font-semibold text-black  tracking-wider dark:text-gray-300">
                            Phone number
                          </TableHead>
                          <TableHead className="px-6 py-3 text-left text-xs font-semibold text-black  tracking-wider dark:text-gray-300 w-[50px]">
                            Count
                          </TableHead>
                          <TableHead className="px-6 py-3 text-center text-xs font-semibold text-black  tracking-wider dark:text-gray-300 w-[120px]">
                            Date
                          </TableHead>
                          <TableHead className="px-6 py-3 text-center text-xs font-semibold text-black  tracking-wider dark:text-gray-300 w-[100px] md:w-[120px]">
                            Time
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                        {blockedCallStatisticsState.items?.top_5_blocked_calls
                          .top_5_blocked_calls.length === 0 ? (
                          <TableRow>
                            <TableCell
                              colSpan={4}
                              className="px-6 py-4 text-center text-gray-500 dark:text-gray-400"
                            >
                              No source number entries found.
                            </TableCell>
                          </TableRow>
                        ) : (
                          blockedCallStatisticsState.items?.top_5_blocked_calls.top_5_blocked_calls.map(
                            (item, index) => {
                              const { date, time } =
                                ExtractDateTime.extractDateTime(
                                  item.latest_blocked_call_date
                                );
                              return (
                                <TableRow
                                  key={index}
                                  className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-150 ease-in-out"
                                >
                                  <TableCell className="px-6 py-2 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-200">
                                    {item.blocked_phone_number}
                                  </TableCell>
                                  <TableCell className="px-6 py-2 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                                    {item.count}
                                  </TableCell>
                                  <TableCell className="px-6 py-2 whitespace-nowrap text-center text-sm text-gray-700 dark:text-gray-300">
                                    {date}
                                  </TableCell>
                                  <TableCell className="px-6 py-3 whitespace-nowrap text-center text-sm text-gray-700 dark:text-gray-300 w-[100px] md:w-[120px]">
                                    {time}
                                  </TableCell>
                                </TableRow>
                              );
                            }
                          )
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VoisekBlockCallStatistics