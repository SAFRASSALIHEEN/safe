"use client";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ListTodo, ShieldCheck } from "lucide-react";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import androidImage from "@/assets/icons/android.svg";
import IosImage from "@/assets/icons/apple.svg";
import { Bar, BarChart, CartesianGrid, XAxis, LineChart, Line } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import CustomPieChart from "@/components/charts/CustomPieChart";
import { AppDispatch, RootState } from "@/store";
import { useDispatch, useSelector } from "react-redux";
import { EmpresasUserCallStatisticsService } from "@/services/userCallStatisticsServices/userCallStatisticsService";
import { DateRange, DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import { addDays } from "date-fns";
import { DateRangePickerWithPopover } from "@/components/common/dateRangePickerWithPopover";

const chartConfig = {
  android: {
    label: "Android",
    color: "#4CAF50",
  },
  ios: {
    label: "iOS",
    color: "#D2D2D2",
  },
} satisfies ChartConfig;

const lineChartConfig = {
  android: {
    label: "Android",
    color: "#4CAF50",
  },
  ios: {
    label: "iOS",
    color: "#D2D2D2",
  },
} satisfies ChartConfig;

interface DateRangePickerProps {
  // You might want to pass these up to a parent component
  // date: DateRange | undefined
  // setDate: (date: DateRange | undefined) => void
  className?: string;
}

const EmpresasUserCallCallStatistics = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [selectedDateRange, setSelectedDateRange] = React.useState<
    DateRange | undefined
  >({
    from: addDays(new Date(), -14), // Default to last 7 days
    to: new Date(),
  });
  const trusterUserStatisticsState = useSelector(
    (state: RootState) => state.empresasUserCallStatistics
  );
  const today = new Date();
  const sevenDaysBeforeToday = addDays(today, -7);

  const disabledDates = {
    from: sevenDaysBeforeToday, // Start of the disabled range
    to: today, // End of the disabled range
  };

  const antiVisingData = [
    {
      name: "Andriod",
      value: parseFloat(
        trusterUserStatisticsState.items?.os_distribution_percentage.android!
      ),
      color: "#4CAF50",
    }, // Indigo
    {
      name: "IOS",
      value: parseFloat(
        trusterUserStatisticsState.items?.os_distribution_percentage.ios!
      ),
      color: "#D2D2D2",
    }, // Green // Coral
  ];

  useEffect(() => {
    const toDate = selectedDateRange?.to?.toISOString().split("T")[0];
    const fromDate = selectedDateRange?.from?.toISOString().split("T")[0];
    (async () => {
      await EmpresasUserCallStatisticsService.getEmpresasUserCallCallStatistics(
        dispatch,
        toDate!,
        fromDate!
      );
    })();
  }, [dispatch, selectedDateRange]);

  return (
    <div className="p-4 dark:bg-[#1E293B] bg-gray-50 text-black dark:text-white ">
      <div className="flex items-center justify-center mt-1 flex-col h-full">
        <div className="w-full md:w-[90%] lg:w-[95%] xl:w-[98%] 2xl:w-[98%]">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2">
            <div className="text-2xl font-semibold text-center md:text-left">
              Truster users
            </div>
            <DateRangePickerWithPopover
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
            {/* {selectedDateRange?.from?.toISOString().split('T')[0]} */}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
            <Card className="bg-white dark:bg-gray-800">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-bold  dark:text-gray-300">
                  Android
                </CardTitle>
                <div className="h-6 w-6 rounded-full bg-green-50 flex items-center justify-center">
                  <Image src={androidImage} alt="" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {/* {dashboardState.items?.johndoes.registered_johndoe.count} */}
                  {trusterUserStatisticsState.items?.truster_users_summary
                    .android_truster_users.count == null
                    ? "0..."
                    : trusterUserStatisticsState.items?.truster_users_summary
                        .android_truster_users.count}
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white dark:bg-gray-800">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-bold dark:text-gray-300">
                  iOS
                </CardTitle>
                <div className="h-6 w-6 rounded-full bg-gray-100  flex items-center justify-center">
                  <Image src={IosImage} alt="" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {/* {dashboardState.items?.johndoes.registered_johndoe.count} */}
                  {trusterUserStatisticsState.items?.truster_users_summary
                    .ios_truster_users.count == null
                    ? "0..."
                    : trusterUserStatisticsState.items?.truster_users_summary
                        .ios_truster_users.count}
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white dark:bg-gray-800">
              <CardHeader className="flex flex-row items-start justify-between pb-2">
                <CardTitle className="text-sm font-bold dark:text-gray-300">
                  Registered Truster users during the period
                </CardTitle>
                <div className="h-5 w-5 rounded-full bg-blue-100 dark:bg-blue-100 flex items-center justify-center">
                  <ListTodo className="h-3 w-4 text-blue-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {/* {dashboardState.items?.johndoes.registered_johndoe.count} */}
                  {trusterUserStatisticsState.items?.truster_users_summary
                    .registered_truster_users_in_period.count == null
                    ? "0..."
                    : trusterUserStatisticsState.items?.truster_users_summary
                        .registered_truster_users_in_period.count}{" "}
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white dark:bg-gray-800">
              <CardHeader className="flex flex-row items-start justify-between pb-2">
                <CardTitle className="text-sm font-bold dark:text-gray-300">
                  Active Truster users during the period
                </CardTitle>
                <div className="h-6 w-6 rounded-full bg-green-100  flex items-center justify-center">
                  <ShieldCheck className="h-4 w-4 text-green-700 " />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {/* {dashboardState.items?.johndoes.registered_johndoe.count} */}
                  {trusterUserStatisticsState.items?.truster_users_summary
                    .active_truster_users_in_period.count == null
                    ? "0..."
                    : trusterUserStatisticsState.items?.truster_users_summary
                        .active_truster_users_in_period.count}{" "}
                </div>
              </CardContent>
            </Card>
          </div>
          <Card className="md:h-[250px] h-[305px] mt-5 dark:bg-gray-800">
            <CardHeader className="md:flex-row flex-col xl:flex-row lg:flex-row flex gap-2 items-center">
              <div className="md:text:lg text-sm font-bold">
                Registered Truster users during the period
              </div>
              <div className="h-6 rounded-sm bg-gray-100 border flex flex-row dark:bg-gray-700 items-center gap-2 px-2">
                <div className="bg-[#4CAF50] h-3 w-3 rounded-[3px]"></div>
                <div className="md:text-[11px] text-[11px] font-medium text-muted-foreground dark:text-gray-100">
                  Android
                </div>
                <div className="bg-[#D2D2D2] h-3 w-3 rounded-[3px]"></div>
                <div className="md:text-[11px] text-[11px] font-medium text-muted-foreground dark:text-gray-100">
                  iOS
                </div>
              </div>
            </CardHeader>
            <CardContent className="h-[200px]">
              {trusterUserStatisticsState.items?.created_truster_users
                .bar_chart == null ? (
                <div className="px-6 mt-[30px] py-4 text-center text-gray-500 dark:text-gray-400">
                  Loading.., Created Truster Users in period statistics
                  <br />
                  will be showing in graph..
                </div>
              ) : (
                <ChartContainer
                  className="h-[180px] w-full"
                  config={chartConfig}
                >
                  <BarChart
                    accessibilityLayer
                    data={
                      trusterUserStatisticsState.items?.created_truster_users
                        .bar_chart
                    }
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
                    <ChartTooltip content={<ChartTooltipContent hideLabel />} />

                    <Bar
                      dataKey="android"
                      stackId="a"
                      fill="#4CAF50"
                      radius={[0, 0, 4, 4]}
                    />
                    <Bar
                      dataKey="ios"
                      stackId="a"
                      fill="#D2D2D2"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ChartContainer>
              )}
            </CardContent>
          </Card>

          <div className="md:flex-col  lg:flex-col xl:flex-row  flex flex-col mt-5 gap-5">
            <Card className="md:h-[250px] h-[290px] xl:w-5/10 lg:h-[260px] w-full lg:w-full md:w-full dark:bg-gray-800">
              <CardHeader className="md:flex-row xl:flex-row lg:flex-row flex-col flex gap-2 items-center">
                <div className="md:text:lg text-sm font-bold">
                  Registered Truster users
                </div>
                <div className="h-6 border rounded-sm bg-gray-100 flex flex-row dark:bg-gray-700 items-center gap-2 px-2">
                  <div className="bg-[#4CAF50] h-3 w-3 rounded-[3px]"></div>
                  <div className="md:text-[11px] text-[11px] font-medium text-muted-foreground dark:text-gray-100">
                    Android
                  </div>
                  <div className="bg-[#D2D2D2] h-3 w-3 rounded-[3px]"></div>
                  <div className="md:text-[11px] text-[11px] font-medium text-muted-foreground dark:text-gray-100">
                    iOS
                  </div>
                </div>
              </CardHeader>
              <CardContent className="h-[200px] w-full">
                {trusterUserStatisticsState.items
                  ?.active_registered_truster_users.line_chart == null ? (
                  <div className="px-6 mt-[30px] py-4 text-center text-gray-500 dark:text-gray-400">
                    Loading.., Active registered Truster Users in period
                    statistics
                    <br />
                    will be showing in graph..
                  </div>
                ) : (
                  <ChartContainer
                    className="h-[180px] w-full"
                    config={lineChartConfig}
                  >
                    <LineChart
                      accessibilityLayer
                      data={
                        trusterUserStatisticsState.items
                          ?.active_registered_truster_users.line_chart
                      }
                      margin={{
                        left: 12,
                        right: 12,
                      }}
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
                      <XAxis
                        dataKey="date"
                        tickLine={true}
                        axisLine={false}
                        tickMargin={8}
                        tickFormatter={(value) => value.slice(0, 3)}
                      />
                      <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent />}
                      />
                      <Line
                        dataKey="android"
                        type="monotone"
                        stroke="#4CAF50"
                        strokeWidth={2}
                        dot={false}
                      />
                      <Line
                        dataKey="ios"
                        type="monotone"
                        stroke="#D2D2D2"
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ChartContainer>
                )}
              </CardContent>
            </Card>
            <div className="px-4 lg:w-full md:w-full xl:w-5/10 w-full pt-2 flex h-[440px] md:mt-0 mt-5 md:h-[260px] flex-col  md:flex-row border-2 dark:border rounded-lg bg-white dark:bg-gray-800">
              {trusterUserStatisticsState.items?.os_distribution_percentage ==
              null ? (
                <div className="px-6 w-full md:w-6/12 mt-[90px] py-4 text-center text-gray-500 dark:text-gray-400">
                  Loading..,
                  <br />
                  OS distribution
                </div>
              ) : (
                <CustomPieChart
                  data={antiVisingData}
                  centerValue="100"
                  centerTitle="Percentage"
                  className="col-span-full md:col-span-1 w-full md:w-6/12 relative h-[250px] md:h-full" // Occupy full width on small, 1 column on medium
                />
              )}

              <div className="flex flex-col md:text-sm text-xl md:items-start  items-center justify-center">
                <div className="  font-bold xl:text-center">
                  OS distribution percentage
                </div>
                <div className="md:text-sm text-lg mt-3 font-medium text-muted-foreground dark:text-gray-300">
                  Android
                </div>
                <div className="flex flex-row items-center  gap-2">
                  <div className="h-3 w-3 rounded-full bg-[#4CAF50]"></div>
                  <div className="text-xl font-bold text-gray-900 dark:text-white">
                    {`${
                      trusterUserStatisticsState.items
                        ?.os_distribution_percentage.android == null
                        ? "0..."
                        : trusterUserStatisticsState.items
                            ?.os_distribution_percentage.android!
                    }%`}
                  </div>
                </div>
                <div className="md:text-sm text-lg mt-3 font-medium text-muted-foreground dark:text-gray-300">
                  iOS
                </div>
                <div className="flex flex-row items-center  gap-2">
                  <div className="h-3 w-3 rounded-full bg-[#D2D2D2]"></div>
                  <div className="text-xl font-bold text-gray-900 dark:text-white">
                    {`${
                      trusterUserStatisticsState.items
                        ?.os_distribution_percentage.ios == null
                        ? "0..."
                        : trusterUserStatisticsState.items
                            ?.os_distribution_percentage.ios!
                    }%`}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmpresasUserCallCallStatistics;
