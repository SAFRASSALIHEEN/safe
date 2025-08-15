'use client'
import CustomLineChart from '@/components/charts/CustomLineChart';
import CustomPieChart from '@/components/charts/CustomPieChart';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, } from "@/components/ui/dropdown-menu";

import { TableBody, Table, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ExtractDateTime } from '@/lib/extractDateTime';
import { VoisekDashboardService } from '@/services/dashboardService/voisekDashboardService';
import { AppDispatch, RootState } from '@/store';
import { selectUser } from '@/store/slices/auth/twoFactor.Slice';
import { ArrowDownIcon, ArrowUpIcon, Ban, ChevronDown, Edit, ListTodo, PhoneCall, ShieldBan, ShieldCheck, Trash2, Users } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';

const VoisekDashboard = () => {
    const dispatch = useDispatch<AppDispatch>();
    const dashboardState = useSelector((state: RootState) => state.voisekDashboard);
    const [timeRange, setTimeRange] = useState("last_month");

    const timeRangeOptions = ["last_month", "last_week", "last_day"];

    const handleSelect = (value: string) => {
        setTimeRange(value);
    };

    useEffect(() => {
        (async () => {
            await VoisekDashboardService.getDashboard(dispatch, timeRange)
        })();
    }, [dispatch, timeRange]);


    const manualVerficationData = [
        // Indigo
        {
            name: "Positive verifications",
            value: dashboardState.items?.calls.manual_verifications.positive_verifications,
            color: "#3128B7"
        }, // Green // Coral
        {
            name: "Negative verifications",
            value: dashboardState.items?.calls.manual_verifications.negative_verifications,
            color: "#756fcf"
        }, // Green // Coral
    ];

    const antiVisingData = [
        {
            name: "Blocked calls",
            value: dashboardState.items?.anti_vishing.blocked_calls,
            color: "#5a53c5"
        }, // Indigo
        {
            name: "Numbers reported",
            value: dashboardState.items?.anti_vishing.numbers_reported,
            color: "#3128B7"
        }, // Green // Coral
        {
            name: "Total active blacklist",
            value: dashboardState.items?.anti_vishing.total_active_blacklist,
            color: "#756fcf"
        }, // Green // Coral
    ];


    const myChartConfig = {
        blacklistCount: {
            label: "Blacklist count",
            color: "#3128B7",
        },

    }
    console.log(dashboardState.items?.blacklist.blacklist_by_month);
    const currentUser = useSelector(selectUser);



    const totalAntivising = antiVisingData.reduce((sum, item) => sum + item.value!, 0);

    return (
        <div className='p-4 h-screen dark:bg-[#1E293B] bg-gray-50 text-black dark:text-white'>
            <div className="flex items-center justify-center mt-1 flex-col">
                <div className='w-full md:w-[90%] lg:w-[98%] xl:w-[98%] 2xl:w-[98%] '>
                    <div className="flex md:flex-row flex-col md:ml-0 lg:ml-0 xl:ml-0 2xl:ml-0 ml-0  justify-between items-center text-xl font-semibold">
                        Welcome {currentUser?.name} 👋 ,
                        <div className="flex items-center  md:mt-0 mt-4  gap-3 mb-4 md:mb-0">
                            <p className="text-sm  text-gray-700 dark:text-gray-300">Select time range:</p>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" className="flex items-center justify-between gap-2 px-3 py-2 rounded-md border border-gray-300 bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-600">
                                        {timeRange == "last_week" ? "Last week" : timeRange == "last_month" ? "Last month" : "Last day"}
                                        <ChevronDown className="ml-2 h-4 w-4 text-gray-500 dark:text-gray-400" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="bg-white border border-gray-200 rounded-md shadow-lg dark:bg-gray-800 dark:border-gray-700">
                                    {timeRangeOptions.map((value) => (
                                        <DropdownMenuItem key={value} onSelect={() => handleSelect(value)} className="px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                                            {value =="last_week"?"Last week":value =="last_month"?"Last month":"Last day"}
                                        </DropdownMenuItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 mt-4'>
                        <Card className="bg-white dark:bg-gray-800">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground dark:text-gray-300">
                                    Registered John Does
                                </CardTitle>
                                <div className="h-6 w-6 rounded-full bg-blue-100 dark:bg-blue-100 flex items-center justify-center">
                                    <ListTodo className="h-4 w-4 text-blue-600" />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {/* {dashboardState.items?.johndoes.registered_johndoe.count} */}
                                    {dashboardState.items?.johndoes.registered_johndoe.count == null ? `0 ...` : dashboardState.items?.johndoes.registered_johndoe.count}
                                </div>
                                <div className="flex items-center pt-1 text-xs">
                                    <span className={`${dashboardState.items?.johndoes.registered_johndoe.change_percent == null ? 'text-muted-foreground dark:text-gray-400'
                                        : parseFloat(dashboardState.items?.johndoes.registered_johndoe.change_percent!) > 0 ?
                                            'text-green-500 dark:text-green-400' : "text-red-500 dark:text-red-400"}text-green-500 dark:text-green-400 flex items-center`}>
                                        {parseFloat(dashboardState.items?.johndoes.registered_johndoe.change_percent!) > 0 ? <ArrowUpIcon className="h-3 w-3 mr-1" />
                                            : <ArrowDownIcon className="h-3 w-3 mr-1" />
                                        }
                                        {dashboardState.items?.johndoes.registered_johndoe.change_percent == null ? `0 ...` : dashboardState.items?.johndoes.registered_johndoe.change_percent}
                                    </span>
                                    <span className="text-muted-foreground ml-1 dark:text-gray-400">
                                        compared to {timeRange == "last_week" ? "last week" : timeRange == "last_month" ? "last month" : "last day"}
                                    </span>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-white dark:bg-gray-800">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground dark:text-gray-300">
                                    Deleted John Does
                                </CardTitle>
                                <div className="h-6 w-6 rounded-full bg-red-50 dark:bg-red-50 flex items-center justify-center">
                                    <Trash2 className="h-4 w-4  text-red-700" />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {/* {dashboardState.items?.johndoes.registered_johndoe.count} */}
                                    {dashboardState.items?.johndoes.deleted_johndoe.count == null ? `0 ...` : dashboardState.items?.johndoes.deleted_johndoe.count}
                                </div>
                                <div className="flex items-center pt-1 text-xs">
                                    <span className={`${dashboardState.items?.johndoes.deleted_johndoe.change_percent == null ? 'text-muted-foreground dark:text-gray-400'
                                        : parseFloat(dashboardState.items?.johndoes.deleted_johndoe.change_percent!) > 0 ?
                                            'text-green-500 dark:text-green-400' : "text-red-500 dark:text-red-400"}text-green-500 dark:text-green-400 flex items-center`}>
                                        {parseFloat(dashboardState.items?.johndoes.deleted_johndoe.change_percent!) > 0 ? <ArrowUpIcon className="h-3 w-3 mr-1" />
                                            : <ArrowDownIcon className="h-3 w-3 mr-1" />
                                        }
                                        {dashboardState.items?.johndoes.deleted_johndoe.change_percent == null ? `0 ...` : dashboardState.items?.johndoes.deleted_johndoe.change_percent}
                                    </span>
                                    <span className="text-muted-foreground ml-1 dark:text-gray-400">
                                    compared to {timeRange == "last_week" ? "last week" : timeRange == "last_month" ? "last month" : "last day"}
                                    </span>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-white dark:bg-gray-800">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground dark:text-gray-300">
                                    Active John Does
                                </CardTitle>
                                <div className="h-6 w-6 rounded-full bg-green-100  flex items-center justify-center">
                                    <ShieldCheck className="h-4 w-4 text-green-700 " />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {/* {dashboardState.items?.johndoes.registered_johndoe.count} */}
                                    {dashboardState.items?.johndoes.active_johndoe.count == null ? `0 ...` : dashboardState.items?.johndoes.active_johndoe.count}
                                </div>
                                <div className="flex items-center pt-1 text-xs">
                                    <span className={`${dashboardState.items?.johndoes.active_johndoe.change_percent == null ? 'text-muted-foreground dark:text-gray-400'
                                        : parseFloat(dashboardState.items?.johndoes.active_johndoe.change_percent!) > 0 ?
                                            'text-green-500 dark:text-green-400' : "text-red-500 dark:text-red-400"}text-green-500 dark:text-green-400 flex items-center`}>
                                        {parseFloat(dashboardState.items?.johndoes.active_johndoe.change_percent!) > 0 ? <ArrowUpIcon className="h-3 w-3 mr-1" />
                                            : <ArrowDownIcon className="h-3 w-3 mr-1" />
                                        }
                                        {dashboardState.items?.johndoes.active_johndoe.change_percent == null ? `0 ...` : dashboardState.items?.johndoes.active_johndoe.change_percent}
                                    </span>
                                    <span className="text-muted-foreground ml-1 dark:text-gray-400">
                                    compared to {timeRange == "last_week" ? "last week" : timeRange == "last_month" ? "last month" : "last day"}
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                        <Card className="bg-white dark:bg-gray-800">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground dark:text-gray-300">
                                    Disabled John Does
                                </CardTitle>
                                <div className="h-6 w-6 rounded-full bg-gray-100 flex items-center justify-center">
                                    <ShieldBan className="h-4 w-4 text-gray-700" />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {/* {dashboardState.items?.johndoes.registered_johndoe.count} */}
                                    {dashboardState.items?.johndoes.disabled_johndoe.count == null ? `0 ...` : dashboardState.items?.johndoes.disabled_johndoe.count}
                                </div>
                                <div className="flex items-center pt-1 text-xs">
                                    <span className={`${dashboardState.items?.johndoes.disabled_johndoe.change_percent == null ? 'text-muted-foreground dark:text-gray-400'
                                        : parseFloat(dashboardState.items?.johndoes.disabled_johndoe.change_percent!) > 0 ?
                                            'text-green-500 dark:text-green-400' : "text-red-500 dark:text-red-400"}text-green-500 dark:text-green-400 flex items-center`}>
                                        {parseFloat(dashboardState.items?.johndoes.disabled_johndoe.change_percent!) > 0 ? <ArrowUpIcon className="h-3 w-3 mr-1" />
                                            : <ArrowDownIcon className="h-3 w-3 mr-1" />
                                        }
                                        {dashboardState.items?.johndoes.disabled_johndoe.change_percent == null ? `0 ...` : dashboardState.items?.johndoes.disabled_johndoe.change_percent}
                                    </span>
                                    <span className="text-muted-foreground ml-1 dark:text-gray-400">
                                    compared to {timeRange == "last_week" ? "last week" : timeRange == "last_month" ? "last month" : "last day"}
                                    </span>
                                </div>
                            </CardContent>
                        </Card>

                    </div>

                    <div className='mt-4 grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 xl:grid-cols-2 gap-6'>
                        <div className='px-4 md:w-full pt-2 flex h-[470px] md:h-[250px] flex-col  border-2 dark:border rounded-lg bg-white dark:bg-gray-800'>
                            <div className=' text-md font-semibold mt-2'>
                                Smart button checks
                            </div>
                            <div className="flex flex-col  md:flex-row  w-full h-full">
                                <div className='flex md:text-sm text-xl md:w-4/12 w-full  flex-col md:items-center  items-center mt-8'>

                                    <div className='  md:text-sm text-lg font-medium text-muted-foreground dark:text-gray-300'>
                                        Positive checks
                                    </div>
                                    <div className='flex flex-row items-center  gap-2'>
                                        <div className='h-3 w-3 rounded-full bg-[#3128B7]'>

                                        </div>
                                        <div className='text-xl font-bold text-gray-900 dark:text-white'>
                                            {dashboardState.items?.calls.manual_verifications.positive_verifications == null ? "0..." : dashboardState.items?.calls.manual_verifications.positive_verifications}
                                        </div>
                                    </div>
                                    <div className='md:text-sm text-lg mt-3 font-medium text-muted-foreground dark:text-gray-300'>
                                        Negative checks
                                    </div>
                                    <div className='flex flex-row items-center    gap-2'>
                                        <div className='h-3 w-3 rounded-full bg-[#756fcf]'>

                                        </div>
                                        <div className='text-xl font-bold text-gray-900 dark:text-white'>
                                            {dashboardState.items?.calls.manual_verifications.negative_verifications == null ? "0..." : dashboardState.items?.calls.manual_verifications.negative_verifications}
                                        </div>
                                    </div>


                                </div>
                                <CustomPieChart
                                    data={manualVerficationData}
                                    centerValue={dashboardState.items?.calls.manual_verifications.total == null ? "0..." : dashboardState.items?.calls.manual_verifications.total.toString()}
                                    centerTitle='Total'// Example: "$1,000"
                                    className="col-span-full md:col-span-1  md:w-6/12 w-full relative h-[250px] md:mt-[-40px]" // Occupy full width on small, 1 column on medium
                                />

                            </div>
                        </div>
                        <div className="w-full ">
                            <CustomLineChart
                                data={dashboardState.items?.blacklist.blacklist_by_month!}
                                config={myChartConfig}
                                title="Blacklist overview"
                                description="Blacklist numbers added per month"
                                dataKeys={{ primary: "blacklistCount", secondary: "mobile" }}
                            />
                        </div>


                    </div>
                    <div className='mt-4 grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 xl:grid-cols-2 gap-6'>
                        <div className='px-4  pt-2 flex h-[550px]  md:h-[250px] flex-col   border-2 dark:border rounded-lg bg-white dark:bg-gray-800'>

                            <div className='flex flex-col md:text-sm mt-3 text-xl md:items-start items-center justify-center'>
                                <div className='  font-bold'>
                                    Anti-vishing overview
                                </div>
                                <div className='text-muted-foreground text-sm'>
                                    Key metrics for anti-vishing
                                </div>
                            </div>
                            <div className='h-full flex flex-col justify-center'>
                                <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-3  '>
                                    <Card className=" dark:bg-gray-800 bg-red-50 border-red-200 dark:border-gray-600 ">
                                        <CardHeader className="flex flex-row items-center justify-center ">
                                            <CardTitle className="text-[12px] font-medium text-red-500 dark:text-gray-300">
                                                Blocked calls
                                                <br />
                                            </CardTitle>

                                        </CardHeader>
                                        <CardContent className='flex flex-row items-center justify-center gap-3'>

                                            <div className="h-6 w-6 rounded-full bg-red-100  flex items-center justify-center">
                                                <Ban className="h-4 w-4 text-red-400 " />
                                            </div>
                                            <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                                {dashboardState.items?.anti_vishing.blocked_calls == null ? "0..." : dashboardState.items?.anti_vishing.blocked_calls}
                                            </div>
                                        </CardContent>
                                    </Card>
                                    <Card className="bg-blue-50 dark:bg-gray-800 border-blue-300 dark:border-gray-600 ">
                                        <CardHeader className="flex flex-row items-center justify-center ">
                                            <CardTitle className="text-[12px] font-medium text-blue-500 dark:text-gray-300">
                                                Reported numbers
                                                <br />
                                            </CardTitle>

                                        </CardHeader>
                                        <CardContent className='flex flex-row items-center justify-center gap-3'>

                                            <div className="h-6 w-6 rounded-full bg-blue-100  flex items-center justify-center">
                                                <ListTodo className="h-4 w-4 text-blue-400 " />
                                            </div>
                                            <div className="text-2xl font-bold text-black dark:text-white">
                                                {dashboardState.items?.anti_vishing.numbers_reported == null ? "0..." : dashboardState.items?.anti_vishing.numbers_reported}
                                            </div>
                                        </CardContent>
                                    </Card>
                                    <Card className="bg-green-50 dark:bg-gray-800 dark:border-gray-600 border-green-300 ">
                                        <CardHeader className="flex flex-row items-center justify-center ">
                                            <CardTitle className="text-[12px] font-medium text-green-500 dark:text-gray-300">
                                                Active blacklist numbers
                                                <br />
                                            </CardTitle>

                                        </CardHeader>
                                        <CardContent className='flex flex-row items-center justify-center lg:mt-0 md:mt-[0px] xl:mt-[-20px]  gap-3'>

                                            <div className="h-6 w-6 rounded-full bg-green-100  flex items-center justify-center">
                                                <ShieldCheck className="h-4 w-4 text-green-400 " />
                                            </div>
                                            <div className="text-2xl font-bold text-gray-900 dark:text-white ">
                                                {dashboardState.items?.anti_vishing.total_active_blacklist == null ? "0..." : dashboardState.items?.anti_vishing.total_active_blacklist}

                                            </div>
                                        </CardContent>
                                    </Card>


                                </div>

                            </div>


                        </div>


                        <Card className="bg-white dark:bg-gray-800">
                            <CardHeader className="flex flex-row items-center justify-between ">
                                <CardTitle className="text-md font-semibold  dark:text-gray-300">
                                    Top 3 numbers reported
                                </CardTitle>
                                <div className="h-6 w-6 rounded-full bg-red-100  flex items-center justify-center">
                                    <ListTodo className="h-4 w-4 text-red-700" />
                                </div>
                            </CardHeader>
                            <CardContent>


                                <div className="overflow-x-auto border border-gray-200 rounded-lg shadow-sm dark:border-gray-700">
                                    <Table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                        <TableHeader className="bg-gray-50 dark:bg-gray-800 sticky top-0 z-10">
                                            <TableRow>
                                                <TableHead className="px-6  text-left text-xs font-semibold text-gray-500 uppercase tracking-wider dark:text-gray-300 ">Phone number</TableHead>
                                                <TableHead className="px-6  text-left text-xs font-semibold text-gray-500 uppercase tracking-wider dark:text-gray-300 w-[50px]">
                                                    Count
                                                </TableHead>
                                                <TableHead className="px-6 flex flex-col items-center justify-center text-center text-xs font-semibold text-gray-500 uppercase tracking-wider dark:text-gray-300 w-">
                                                    Last report
                                                </TableHead>
                                                <TableHead className="px-6  text-center text-xs font-semibold text-gray-500 uppercase tracking-wider dark:text-gray-300 w-[100px] md:w-[120px]">
                                                    Last report
                                                </TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                                            {dashboardState.items?.top_5_reported_number.top_5_reported_numbers.length === 0 ? (
                                                <TableRow>
                                                    <TableCell colSpan={4} className="px-6 py-4 text-center text-gray-500 dark:text-gray-400">
                                                        No reported number entries found.
                                                    </TableCell>
                                                </TableRow>
                                            ) : (
                                                dashboardState.items?.top_5_reported_number.top_5_reported_numbers.slice(0, 3).map((item, index) => {
                                                    const { date, time } = ExtractDateTime.extractDateTime(item.latest_reported_date);
                                                    return (<TableRow key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-150 ease-in-out">
                                                        <TableCell className="px-6  whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-200">{item.number}</TableCell>
                                                        <TableCell className="px-6  whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">{item.count}</TableCell>
                                                        <TableCell className="px-6 whitespace-nowrap text-center">
                                                            {date}
                                                        </TableCell>
                                                        {/* --- UPDATED TableCell for Options --- */}
                                                        <TableCell className="px-6  whitespace-nowrap text-center text-sm font-medium w-[100px] md:w-[120px]">
                                                            <div className="flex items-center justify-center gap-2"> {/* Reduced gap slightly for compactness */}
                                                                {time}
                                                            </div>
                                                        </TableCell>
                                                        {/* --- END UPDATED TableCell for Options --- */}
                                                    </TableRow>)
                                                })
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
    )
}

export default VoisekDashboard