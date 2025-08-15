'use client'

import { DateRangePickerWithPopover } from '@/components/common/dateRangePickerWithPopover'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { addDays } from 'date-fns'
import React, { useEffect, useState } from 'react'
import { DateRange } from 'react-day-picker'
import Image from 'next/image'
import androidImage from '@/assets/icons/android.svg'
import IosImage from '@/assets/icons/apple.svg'
import checkwhite from '@/assets/images/check-white.svg'
import {
    CalendarCheck, CalendarSync, ChevronFirst, ChevronLast, ChevronLeft,
    ChevronRight, ListTodo, Search, Settings, ShieldCheck, ShieldMinus, ShieldPlus, Signpost, X
} from 'lucide-react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import CustomPieChart from '@/components/charts/CustomPieChart'
import { VoisekJohnDoeAuditTrailService } from '@/services/auditTrailService/voisekJohnDoeAuditTrailService'
import { AppDispatch, RootState } from '@/store'
import { useDispatch, useSelector } from 'react-redux'
import { ExtractDateTime } from '@/lib/extractDateTime'
import { DateTimeConverter } from '@/lib/dateTimeConverter'
import { resetVoisekJohnDoeAuditTrail } from '@/store/slices/audit-trail/voisekJohnDoeAuditTrailSlice'

const VoisekJohnDoeAuditTrail = () => {
    const dispatch = useDispatch<AppDispatch>();
    const johnDoeAuditTrailState = useSelector((state: RootState) => state.voisekJohnDoeAuditTrail);
    const [phoneNumber, setpPhoneNumber] = useState("");
    const [dublicatePhoneNumber, setdublicatePhoneNumber] = useState("");
    // +525536304407
    // +525515043387

    const [positiveSearch, setPositiveSearch] = useState<any>("");
    const [positiveSearchOpen, setPositiveSearchOpen] = useState<boolean>(false);
    const [positiveSort, setPositiveSort] = useState('');
    const [positivePage, setPositivePage] = useState<number>(1);
    const [positivePageSize, setPositivePageSize] = useState<number>(5);
    const [negativeSort, setNegativeSort] = useState<string>('');
    const [negativePage, setNegativePage] = useState<number>(1);
    const [negativePageSize, setNegativePageSize] = useState<number>(5);
    const [signedCallSearch, setSignedCallSearch] = useState<any>("");
    const [signedCallSearchOpen, setSignedCallSearchOpen] = useState<boolean>(false);
    const [signedCallSort, setSignedCallSort] = useState<string>('');
    const [signedCallPage, setSignedCallPage] = useState<number>(1);
    const [signedCallPageSize, setSignedCallPageSize] = useState<number>(5);
    const [selectedDateRange, setSelectedDateRange] = React.useState<DateRange | undefined>({
        from: addDays(new Date(), -14), // Default to last 7 days
        to: new Date(),
    })
    const [showPassword, setShowPassword] = useState(false);
    const [isReady, setIsready] = useState<boolean>(false);

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };
    const [errors, setErrors] = useState<{ phoneNumber?: string; }>({});


    useEffect(() => {
        return () => {
            dispatch(resetVoisekJohnDoeAuditTrail());
        };
    }, [dispatch]);



    const antiVisingData = [
        {
            name: "Positive",
            value: parseFloat(johnDoeAuditTrailState.items?.manual_check_distribution_percentage.positive!),
            color: "#4CAF50"
        }, // Indigo
        {
            name: "Negative",
            value: parseFloat(johnDoeAuditTrailState.items?.manual_check_distribution_percentage.negative!),
            color: "#D2D2D2"
        }, // Green // Coral
    ];

    const validateForm = () => {
        const newErrors: { phoneNumber?: string; } = {};

        if (!phoneNumber) newErrors.phoneNumber = 'Phone number is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const getAuditTrail = async () => {

        if (validateForm()) {
            setIsready(true)
            setdublicatePhoneNumber(phoneNumber);
        }

    }



    useEffect(() => {

        if (isReady == true) {
            const toDate = selectedDateRange?.to?.toISOString().split('T')[0];
            const fromDate = selectedDateRange?.from?.toISOString().split('T')[0];
            (async () => {
                await VoisekJohnDoeAuditTrailService.getJohnDoeAuditTrail(
                    dispatch,
                    fromDate!,
                    toDate!,
                    dublicatePhoneNumber,
                    positiveSearch,
                    positiveSort,
                    positivePage,
                    positivePageSize,
                    negativeSort,
                    negativePage,
                    negativePageSize,
                    signedCallSearch,
                    signedCallSort,
                    signedCallPage,
                    signedCallPageSize
                )
            })
                ();
        } else {
            setIsready(false)
        }



    }, [dispatch, selectedDateRange, dublicatePhoneNumber, isReady,
        positiveSearch,
        positiveSort,
        positivePage,
        positivePageSize,
        negativeSort,
        negativePage,
        negativePageSize,
        signedCallSearch,
        signedCallSort,
        signedCallPage,
        signedCallPageSize]);

    const extrectDate = (value: string) => {
        const { date, time } = ExtractDateTime.extractDateTime(value);

        return { date, time }
    }

    const openPossitiveSerach = () => {
        if (positiveSearchOpen === true) {
            setPositiveSearchOpen(false);
            setPositiveSearch("")
        } else {
            setPositiveSearchOpen(true);
        }

    }

    const openSignedCallSerach = () => {
        if (signedCallSearchOpen === true) {
            setSignedCallSearchOpen(false);
            setSignedCallSearch("")
        } else {
            setSignedCallSearchOpen(true);
        }

    }

    enum TableType {
        positive,
        negative,
        signed
    }

    const numberOptions = [5, 10, 15, 20];
    const handlePageSize = (value: number, type: TableType) => {
        if (type == TableType.positive) {
            setPositivePageSize(value);
        } else if (type == TableType.negative) {
            setNegativePageSize(value)
        } else {
            setSignedCallPageSize(value)
        }

    };
    const handlePages = (value: any, type: TableType): void => {
        if (type == TableType.positive) {
            setPositivePage(value);
        } else if (type == TableType.negative) {
            setNegativePage(value)
        } else {
            setSignedCallPage(value)
        }

    };
    const handlePositiveSort = (value: string): void => {
        setPositiveSort(value);
    };

    const handlePositiveSearch = (event?: any) => {
        setPositiveSearch(event.target.value);
    }
    const handleSignedCallSearch = (event?: any) => {
        setSignedCallSearch(event.target.value);
    }



    return (
        <div className='p-4 h-screen dark:bg-[#1E293B] bg-gray-50 text-black dark:text-white'>
            <div className="flex items-center justify-center mt-1 flex-col">
                <div className='w-full md:w-[90%] lg:w-[70%] xl:w-[98%] 2xl:w-[98%] '>
                    <div className="flex text-xl md:ml-0 lg:ml-0 xl:ml-0 2xl:ml-0 ml-11 font-semibold">
                        John Does audit trail
                    </div>
                    <CardHeader className="flex flex-col items-stretch border-b !p-0  sm:flex-row">
                        <div className="flex flex-1 flex-col justify-center gap-1 mt-1 mb-1  pb-3 sm:!py-0">

                            <CardDescription>
                                Track John Doe’s behavior, investigate incidents, and disclaim liability for fraud
                            </CardDescription>
                        </div>

                    </CardHeader>

                    <div className="flex flex-col md:flex-row justify-start mt-5 items-start gap-6 mb-6">
                        <div className="flex flex-col w-full md:w-80">
                            <Input type="password" placeholder="Search phone numbers..."
                                className="w-full bg-white md:w-80 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#3128B7]
                            focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                value={phoneNumber}
                                onChange={(e) => setpPhoneNumber(e.target.value)}
                            />
                            {errors.phoneNumber && <span className="text-red-500  text-xs mt-2 ml-2 col-span-full md:col-start-2">{errors.phoneNumber}</span>}

                        </div>


                        <DateRangePickerWithPopover
                            date={selectedDateRange}
                            setDate={setSelectedDateRange}
                            className='w-full md:w-[320px]'
                            calendarClassNames={{
                                selected: ` border-amber-500 text-white hover:bg-[#3128B7] hover:text-white `,

                                // CORRECTED: Use 'range_middle' instead of 'day_range_middle'
                                range_middle: `bg-[#BFBCE9] dark:bg-gray-700 `,

                                range_start: `bg-[#3128B7] rounded-l-xl `,
                                range_end: `bg-[#3128B7] rounded-r-xl `,

                                today: `text-blue-500 font-bold`,
                                root: `p-10 `,
                                chevron: `text-black`,
                            }}
                        />
                        <Button
                            className="border-2 border-[#3128B7] dark:border-white bg-[#3128B7] dark:bg-gray-900 hover:bg-[#3128B7] dark:hover:bg-[#3128B7] text-white dark:text-white hover:text-white font-semibold py-1 px-4
                              rounded-md shadow-md transition duration-300 ease-in-out w-full cursor-pointer md:w-auto"
                            variant="outline"
                            onClick={() => getAuditTrail()}

                        >
                            Search
                        </Button>



                    </div>

                    {
                        johnDoeAuditTrailState.items === null ? (
                            <div className='flex items-center justify-center flex-col'>
                                <Image src={checkwhite} alt='' className=' h-40 md:h-60 mt-15' />
                                <div className='md:text-lg text-center text-sm mt-5 font-medium text-muted-foreground dark:text-gray-300'>
                                    Enter a registered phone number to get John Does activity
                                </div>
                            </div>
                        ) : (
                            <div>
                                <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6 mt-4'>
                                    <Card className="bg-white dark:bg-gray-800">
                                        <CardHeader className="flex flex-row items-center justify-between ">
                                            <CardTitle className="text-sm font-bold text-black dark:text-gray-300">
                                                Last Activity
                                            </CardTitle>
                                            <div className="h-6 w-6 rounded-full bg-green-50 flex items-center justify-center">

                                                <ShieldCheck className="h-4 w-4 text-green-700 " />
                                            </div>
                                        </CardHeader>
                                        <CardContent className='flex items-center gap-3'>
                                            <div className="text-2xl flex items-center gap-3 font-medium mt-0 text-gray-900 dark:text-white">
                                                {/* {dashboardState.items?.johndoes.registered_johndoe.count} */}
                                                <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">

                                                    <CalendarSync className="h-5 w-5 text-green-700 " />
                                                </div>
                                                {extrectDate(johnDoeAuditTrailState.items?.johndoes_summary.last_activity.date_time!).date}

                                            </div>

                                        </CardContent>
                                    </Card>
                                    <Card className="bg-white dark:bg-gray-800">
                                        <CardHeader className="flex flex-row items-center justify-between ">
                                            <CardTitle className="text-sm font-bold text-black dark:text-gray-300">
                                                Operating System
                                            </CardTitle>
                                            <div className="h-6 w-6 rounded-full bg-green-50 flex items-center justify-center">

                                                <Settings className="h-4 w-4 text-green-700 " />
                                            </div>
                                        </CardHeader>
                                        <CardContent className='flex items-center gap-3'>
                                            <div className={`h-10 w-10 rounded-full ${johnDoeAuditTrailState.items?.johndoes_summary.os_type.os === "Android" ? "bg-green-100" : "bg-gray-100 "}  flex items-center justify-center`}>

                                                <Image src={johnDoeAuditTrailState.items?.johndoes_summary.os_type.os === "Android" ? androidImage : IosImage} alt='' className='h-5 w-5' />
                                            </div>
                                            <div className="text-2xl font-medium mt-0 text-gray-900 dark:text-white">
                                                {/* {dashboardState.items?.johndoes.registered_johndoe.count} */}
                                                {johnDoeAuditTrailState.items?.johndoes_summary.os_type.os === "Android" ? johnDoeAuditTrailState.items?.johndoes_summary.os_type.os : "iOS"}
                                            </div>

                                        </CardContent>
                                    </Card>
                                    <Card className="bg-white dark:bg-gray-800">
                                        <CardHeader className="flex flex-row items-center justify-between ">
                                            <CardTitle className="text-sm font-bold text-black dark:text-gray-300">
                                                Registered On
                                            </CardTitle>
                                            <div className="h-5 w-5 rounded-full bg-blue-100 dark:bg-blue-100 flex items-center justify-center">
                                                <ListTodo className="h-3 w-4 text-blue-600" />
                                            </div>
                                        </CardHeader>
                                        <CardContent className='flex items-center gap-3'>
                                            <div className="text-2xl flex items-center gap-3 font-medium mt-0 text-gray-900 dark:text-white">
                                                {/* {dashboardState.items?.johndoes.registered_johndoe.count} */}
                                                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">

                                                    <CalendarCheck className="h-5 w-5 text-blue-600 " />
                                                </div>
                                                {extrectDate(johnDoeAuditTrailState.items?.johndoes_summary.registered_on.date_time!).date}

                                            </div>

                                        </CardContent>
                                    </Card>
                                </div>

                                <div className="md:flex-col  lg:flex-col xl:flex-row  flex flex-col mt-5 gap-5">
                                    <div className="flex  xl:w-5/10  w-full lg:w-full md:w-full flex-col">
                                        <Card className="bg-white w-full dark:bg-gray-800 md:h-[340px] h-[340px] lg:h-[340px]">
                                            <CardHeader className="flex flex-row items-center justify-between ">
                                                <div className="flex items-center h-9 gap-2">
                                                    <CardTitle className="text-sm font-bold text-black dark:text-gray-300">
                                                        Positive smart button checks
                                                    </CardTitle>
                                                    <div className="h-6 w-6 rounded-full bg-green-100  flex items-center justify-center">
                                                        <ShieldPlus className="h-4 w-4 text-green-700 " />
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-2">
                                                    {
                                                        positiveSearchOpen &&
                                                        <Input type="text" placeholder="Search phone numbers..."
                                                            className="w-full text-sm placeholder:text-[12px] bg-white md:w-50  border border-gray-300 rounded-md focus:ring-2 focus:ring-[#3128B7]
                                        focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                                            value={positiveSearch}
                                                            onChange={handlePositiveSearch}
                                                        />
                                                    }
                                                    <button
                                                        className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                                                        aria-label="First page"
                                                        onClick={() => openPossitiveSerach()}
                                                    >
                                                        {positiveSearchOpen === false ? <Search className="text-gray-700 dark:text-gray-300 h-4 w-4" /> : <X className="text-gray-700 dark:text-gray-300 h-4 w-4" />}
                                                    </button>

                                                </div>

                                            </CardHeader>
                                            <CardContent>

                                                <div className="overflow-x-auto border border-gray-200 rounded-lg shadow-sm dark:border-gray-700">
                                                    <Table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                                        <TableHeader className="bg-gray-50 dark:bg-gray-800 sticky top-0 z-10">
                                                            <TableRow>
                                                                <TableHead className="px-6  text-left text-xs font-semibold text-gray-500 uppercase tracking-wider dark:text-gray-300 ">
                                                                    Origin number
                                                                </TableHead>

                                                                <TableHead className="px-6  text-center text-xs font-semibold text-gray-500 uppercase tracking-wider dark:text-gray-300 w-[120px]">
                                                                    Date
                                                                </TableHead>
                                                                <TableHead className="px-6  text-center text-xs font-semibold text-gray-500 uppercase tracking-wider dark:text-gray-300 w-[100px] md:w-[120px]">Time</TableHead>
                                                            </TableRow>
                                                        </TableHeader>
                                                        <TableBody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                                                            {johnDoeAuditTrailState.items?.positive_manual_verification.results.length === 0 ? (
                                                                <TableRow className='h-45'>
                                                                    <TableCell colSpan={4} className="px-6 py-4  text-center text-gray-500 dark:text-gray-400">
                                                                        No positive manual verification entries found.
                                                                    </TableCell>
                                                                </TableRow>
                                                            ) : (
                                                                johnDoeAuditTrailState.items?.positive_manual_verification.results.map((item, index) => {
                                                                    const isoStringResult = DateTimeConverter.toISOString(item.date, item.time);
                                                                    const { date, time } = ExtractDateTime.extractDateTime(isoStringResult);
                                                                    return (<TableRow key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-150 ease-in-out">
                                                                        <TableCell className="px-6  whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-200">{item.origin_number}</TableCell>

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
                                        <div className="flex flex-col md:flex-row justify-between items-center w-full mt-4 p-4 bg-gray-100 border-1 dark:bg-gray-800 rounded-lg shadow-sm">

                                            <div className="flex w-full flex-col  md:flex-row items-center justify-between gap-4">
                                                <div className='flex flex-row gap-2'>
                                                    <p className="text-sm text-gray-700 dark:text-gray-300">Entries:</p>
                                                    <div className="text-sm font-bold text-gray-700 dark:text-gray-300">
                                                        {johnDoeAuditTrailState.items?.positive_manual_verification.results.length === 0 ? 0 : (positivePage - 1) * positivePageSize + 1}-{(positivePage - 1) * positivePageSize + johnDoeAuditTrailState.items?.positive_manual_verification.results.length!} of {johnDoeAuditTrailState.items?.positive_manual_verification.count}
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => handlePages(1, TableType.positive)}
                                                        disabled={positivePage === 1}
                                                        className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                                                        aria-label="First page"
                                                    >
                                                        <ChevronFirst className="text-gray-700 dark:text-gray-300 h-4 w-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => handlePages(positivePage - 1, TableType.positive)}
                                                        disabled={positivePage === 1}
                                                        className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                                                        aria-label="Previous page"
                                                    >
                                                        <ChevronLeft className="text-gray-700 dark:text-gray-300 h-4 w-4" />
                                                    </button>
                                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{johnDoeAuditTrailState.items?.positive_manual_verification.current_page} of {johnDoeAuditTrailState.items?.positive_manual_verification.num_pages}</span>
                                                    <button
                                                        onClick={() => handlePages(positivePage + 1, TableType.positive)}
                                                        disabled={positivePage === johnDoeAuditTrailState.items?.positive_manual_verification.num_pages}
                                                        className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                                                        aria-label="Next page"
                                                    >
                                                        <ChevronRight className="text-gray-700 dark:text-gray-300 h-4 w-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => handlePages(johnDoeAuditTrailState.items?.positive_manual_verification.num_pages, TableType.positive)}
                                                        disabled={positivePageSize === johnDoeAuditTrailState.items?.positive_manual_verification.num_pages}
                                                        className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                                                        aria-label="Last page"
                                                    >
                                                        <ChevronLast className="text-gray-700 dark:text-gray-300 h-4 w-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex  xl:w-5/10  w-full lg:w-full md:w-full flex-col ">
                                        <Card className="bg-white w-full dark:bg-gray-800 md:h-[340px] h-[340px]  lg:h-[340px]">
                                            <CardHeader className="flex h-9 flex-row items-center justify-between ">
                                                <CardTitle className="text-sm font-bold text-black dark:text-gray-300">
                                                    Negative smart button checks
                                                </CardTitle>
                                                <div className="h-6 w-6 rounded-full bg-red-100  flex items-center justify-center">
                                                    <ShieldMinus className="h-4 w-4 text-red-700" />
                                                </div>
                                            </CardHeader>
                                            <CardContent>

                                                <div className="overflow-x-auto border border-gray-200 rounded-lg shadow-sm dark:border-gray-700">
                                                    <Table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                                        <TableHeader className="bg-gray-50 dark:bg-gray-800 sticky top-0 z-10">
                                                            <TableRow>


                                                                <TableHead className="px-6  text-center text-xs font-semibold text-gray-500 uppercase tracking-wider dark:text-gray-300 w-[120px]">
                                                                    No
                                                                </TableHead>
                                                                <TableHead className="px-6  text-center text-xs font-semibold text-gray-500 uppercase tracking-wider dark:text-gray-300 w-[120px]">
                                                                    Date
                                                                </TableHead>
                                                                <TableHead className="px-6  text-center text-xs font-semibold text-gray-500 uppercase tracking-wider dark:text-gray-300 w-[100px] md:w-[120px]">Time</TableHead>
                                                            </TableRow>
                                                        </TableHeader>
                                                        <TableBody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                                                            {johnDoeAuditTrailState.items?.negative_manual_verification.results.length === 0 ? (
                                                                <TableRow className='h-45'>
                                                                    <TableCell colSpan={4} className="px-6 py-4 text-center text-gray-500 dark:text-gray-400">
                                                                        No negative activities entries found.
                                                                    </TableCell>
                                                                </TableRow>
                                                            ) : (
                                                                johnDoeAuditTrailState.items?.negative_manual_verification.results.map((item, index) => {
                                                                    const isoStringResult = DateTimeConverter.toISOString(item.date, item.time);
                                                                    const { date, time } = ExtractDateTime.extractDateTime(isoStringResult);
                                                                    return (<TableRow key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-150 ease-in-out">

                                                                        <TableCell className="px-6 whitespace-nowrap text-center">
                                                                            {index + 1}
                                                                        </TableCell>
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
                                        <div className="flex flex-col md:flex-row justify-between items-center w-full mt-4 p-4 bg-gray-100 border-1 dark:bg-gray-800 rounded-lg shadow-sm">
                                            <div className="flex items-center gap-3 mb-4 md:mb-0">
                                                <p className="text-sm text-gray-700 dark:text-gray-300">Entries:</p>
                                                <div className="text-sm font-bold text-gray-700 dark:text-gray-300">
                                                    {johnDoeAuditTrailState.items?.negative_manual_verification.results.length === 0 ? 0 : (negativePage - 1) * negativePage + 1}-{(negativePage - 1) * negativePage + johnDoeAuditTrailState.items?.negative_manual_verification.results.length!} of {johnDoeAuditTrailState.items?.negative_manual_verification.count}
                                                </div>
                                            </div>

                                            <div className="flex flex-col sm:flex-row items-center gap-4">

                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => handlePages(1, TableType.negative)}
                                                        disabled={negativePage === 1}
                                                        className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                                                        aria-label="First page"
                                                    >
                                                        <ChevronFirst className="text-gray-700 dark:text-gray-300 h-4 w-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => handlePages(negativePage - 1, TableType.negative)}
                                                        disabled={negativePage === 1}
                                                        className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                                                        aria-label="Previous page"
                                                    >
                                                        <ChevronLeft className="text-gray-700 dark:text-gray-300 h-4 w-4" />
                                                    </button>
                                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{johnDoeAuditTrailState.items?.negative_manual_verification.current_page} of {johnDoeAuditTrailState.items?.negative_manual_verification.num_pages}</span>
                                                    <button
                                                        onClick={() => handlePages(positivePage + 1, TableType.negative)}
                                                        disabled={negativePage === johnDoeAuditTrailState.items?.negative_manual_verification.num_pages}
                                                        className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                                                        aria-label="Next page"
                                                    >
                                                        <ChevronRight className="text-gray-700 dark:text-gray-300 h-4 w-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => handlePages(johnDoeAuditTrailState.items?.negative_manual_verification.num_pages, TableType.negative)}
                                                        disabled={negativePageSize === johnDoeAuditTrailState.items?.negative_manual_verification.num_pages}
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
                                <div className="md:flex-col  lg:flex-col xl:flex-row  flex flex-col mt-5 gap-[10px] mb-10 ">
                                    <div className="flex  xl:w-6/12  w-full lg:w-full md:w-full flex-col">
                                        <Card className="md:h-[340px] h-[340px]  lg:h-[340px] xl:w-full w-full lg:w-full md:w-full dark:bg-gray-800">
                                            <CardHeader className="flex flex-row items-center justify-between ">
                                                <div className="flex items-center h-9 gap-2">
                                                    <CardTitle className="text-sm font-bold text-black dark:text-gray-300">
                                                        Signed calls
                                                    </CardTitle>
                                                    <div className="h-5 w-5 rounded-full bg-blue-100 dark:bg-blue-100 flex items-center justify-center">
                                                        <Signpost className="h-3 w-4 text-blue-600" />
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    {
                                                        signedCallSearchOpen &&
                                                        <Input type="text" placeholder="Search phone numbers..."
                                                            className="w-full text-sm placeholder:text-[12px] bg-white md:w-50  border border-gray-300 rounded-md focus:ring-2 focus:ring-[#3128B7]
                                        focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                                            value={signedCallSearch}
                                                            onChange={handleSignedCallSearch}
                                                        />
                                                    }
                                                    <button
                                                        className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                                                        aria-label="First page"
                                                        onClick={() => openSignedCallSerach()}
                                                    >
                                                        {signedCallSearchOpen === false ? <Search className="text-gray-700 dark:text-gray-300 h-4 w-4" /> : <X className="text-gray-700 dark:text-gray-300 h-4 w-4" />}
                                                    </button>

                                                </div>


                                            </CardHeader>
                                            <CardContent>

                                                <div className="overflow-x-auto border border-gray-200 rounded-lg shadow-sm dark:border-gray-700">
                                                    <Table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                                        <TableHeader className="bg-gray-50 dark:bg-gray-800 sticky top-0 z-10">
                                                            <TableRow>
                                                                <TableHead className="px-6  text-left text-xs font-semibold text-gray-500 uppercase tracking-wider dark:text-gray-300 ">
                                                                    Origin number
                                                                </TableHead>

                                                                <TableHead className="px-6  text-center text-xs font-semibold text-gray-500 uppercase tracking-wider dark:text-gray-300 w-[120px]">
                                                                    Date
                                                                </TableHead>
                                                                <TableHead className="px-6  text-center text-xs font-semibold text-gray-500 uppercase tracking-wider dark:text-gray-300 w-[100px] md:w-[120px]">Time</TableHead>
                                                            </TableRow>
                                                        </TableHeader>
                                                        <TableBody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                                                            {johnDoeAuditTrailState.items?.signed_call_data.results.length === 0 ? (
                                                                <TableRow className='h-45'>
                                                                    <TableCell colSpan={4} className="px-6 py-4 text-center text-gray-500 dark:text-gray-400">
                                                                        No reported number entries found.
                                                                    </TableCell>
                                                                </TableRow>
                                                            ) : (
                                                                johnDoeAuditTrailState.items?.signed_call_data.results.map((item, index) => {
                                                                    const { date, time } = ExtractDateTime.extractDateTime(item.date_time);
                                                                    return (<TableRow key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-150 ease-in-out">
                                                                        <TableCell className="px-6  whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-200">{item.source_number}</TableCell>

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
                                        <div className="flex flex-col md:flex-row justify-between items-center w-full mt-4 p-4 bg-gray-100 border-1 dark:bg-gray-800 rounded-lg shadow-sm">
                                            <div className="flex items-center gap-3 mb-4 md:mb-0">
                                                <p className="text-sm text-gray-700 dark:text-gray-300">Entries:</p>
                                                <div className="text-sm font-bold text-gray-700 dark:text-gray-300">
                                                    {johnDoeAuditTrailState.items?.signed_call_data.results.length === 0 ? 0 : (signedCallPage - 1) * signedCallPageSize + 1}-{(signedCallPage - 1) * signedCallPageSize + johnDoeAuditTrailState.items?.signed_call_data.results.length!} of {johnDoeAuditTrailState.items?.signed_call_data.count}
                                                </div>
                                            </div>

                                            <div className="flex flex-col sm:flex-row items-center gap-4">

                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => handlePages(1, TableType.signed)}
                                                        disabled={signedCallPage === 1}
                                                        className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                                                        aria-label="First page"
                                                    >
                                                        <ChevronFirst className="text-gray-700 dark:text-gray-300 h-4 w-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => handlePages(signedCallPage - 1, TableType.signed)}
                                                        disabled={signedCallPage === 1}
                                                        className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                                                        aria-label="Previous page"
                                                    >
                                                        <ChevronLeft className="text-gray-700 dark:text-gray-300 h-4 w-4" />
                                                    </button>
                                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{johnDoeAuditTrailState.items?.signed_call_data.current_page} of {johnDoeAuditTrailState.items?.signed_call_data.num_pages}</span>
                                                    <button
                                                        onClick={() => handlePages(signedCallPage + 1, TableType.signed)}
                                                        disabled={signedCallPage === johnDoeAuditTrailState.items?.signed_call_data.num_pages}
                                                        className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                                                        aria-label="Next page"
                                                    >
                                                        <ChevronRight className="text-gray-700 dark:text-gray-300 h-4 w-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => handlePages(johnDoeAuditTrailState.items?.signed_call_data.num_pages, TableType.signed)}
                                                        disabled={signedCallPageSize === johnDoeAuditTrailState.items?.signed_call_data.num_pages}
                                                        className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                                                        aria-label="Last page"
                                                    >
                                                        <ChevronLast className="text-gray-700 dark:text-gray-300 h-4 w-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div>

                                    </div>
                                    <div className='px-4 lg:w-full md:w-full xl:w-6/12 w-full  flex h-[470px] md:mt-0 mt-5 md:h-[340px] flex-col  md:flex-row border-2 dark:border rounded-lg bg-white dark:bg-gray-800'>
                                        <div className='flex flex-col md:text-sm text-xl md:items-center w-5/12  items-center justify-center'>
                                            <div className="flex w-full flex-col items-center">
                                                <div >
                                                    <div className=' font-bold xl:text-start'>
                                                        Manual Check
                                                    </div>
                                                    <div className='font-bold xl:text-start'>
                                                        Distribution Percentage
                                                    </div>
                                                </div>

                                            </div>

                                            <div className='md:text-sm text-lg mt-3 font-medium text-muted-foreground dark:text-gray-300'>
                                                Positive
                                            </div>
                                            <div className='flex flex-row items-center  gap-2'>
                                                <div className='h-3 w-3 rounded-full bg-[#4CAF50]'>

                                                </div>
                                                <div className='text-xl font-bold text-gray-900 dark:text-white'>
                                                    {`${johnDoeAuditTrailState.items?.manual_check_distribution_percentage.positive == null ? "0..." : johnDoeAuditTrailState.items?.manual_check_distribution_percentage.positive!}%`}
                                                </div>
                                            </div>
                                            <div className='md:text-sm text-lg mt-3 font-medium text-muted-foreground dark:text-gray-300'>
                                                Negative
                                            </div>
                                            <div className='flex flex-row items-center  gap-2'>
                                                <div className='h-3 w-3 rounded-full bg-[#D2D2D2]'>

                                                </div>
                                                <div className='text-xl font-bold text-gray-900 dark:text-white'>
                                                    {`${johnDoeAuditTrailState.items?.manual_check_distribution_percentage.negative == null ? "0..." : johnDoeAuditTrailState.items?.manual_check_distribution_percentage.negative!}%`}
                                                </div>
                                            </div>



                                        </div>



                                        <CustomPieChart
                                            data={antiVisingData}
                                            centerValue="100"
                                            centerTitle='percentage'// Example: "$1,000"
                                            className="col-span-full  md:col-span-1 w-full md:w-6/12 relative h-[250px] md:h-full" // Occupy full width on small, 1 column on medium
                                        />




                                    </div>
                                </div>

                            </div>
                        )
                    }




                </div>
            </div>
        </div>
    )
}

export default VoisekJohnDoeAuditTrail