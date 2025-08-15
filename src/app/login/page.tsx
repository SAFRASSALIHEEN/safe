'use client'
import React, { useEffect, useState } from "react";
import Image from "next/image";
import logoWhite from "@/assets/images/voisek-logo-white.svg";
import logoBlue from "@/assets/images/voisek-logo-blue.svg";
import { ThemeProvider } from "@/context/ThemeContext";
import { useDispatch, useSelector } from "react-redux";
import { AuthService } from "@/services/authService";

import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { RootState } from "@/store";

import { ThemeToggleSwitcher } from "@/components/common/ThemeToggleSwitcher";

const Login = () => {
    const [locale, setLocale] = useState<string>("")
    const [mounted, setMounted] = useState<boolean>(false);
    const { resolvedTheme } = useTheme();

    const router = useRouter()

    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
    const [credential, setCredential] = useState({
        email: "",
        password: "",
    });



    const dispatch = useDispatch();

    const { loading, error } = useSelector((state: RootState) => state.auth);

    useEffect(() => {
        const cookieLocale = document.cookie.split("; ").find(
            (row) => row.startsWith("MYNEXTAPP_LOCALE=")
        )?.split("=")[1];
        if (cookieLocale) {


            setLocale(cookieLocale);
        } else {


            const browserLocale = navigator.language.slice(0, 2);
            setLocale(browserLocale);
            document.cookie = `MYNEXTAPP_LOCALE=${browserLocale}`;
            router.refresh();
        }
    }, [router])

    const validateForm = () => {
        const newErrors: { email?: string; password?: string } = {};

        if (!credential.email) newErrors.email = 'Email is required';
        if (!credential.password) newErrors.password = 'Password is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };






    const handleLogin = async () => {
        if (validateForm()) {
            await AuthService.Login(credential, dispatch, router);
        }
    };

    useEffect(() => {

        setMounted(true);
    }, []);


    if (!mounted) {
        return null;
    }



    return (
        <div className="bg-gradient-to-r from-[#3128B7] via-[#231D84] to-[#19188F]
       dark:bg-[#1E293B] dark:bg-none 
       h-screen w-full flex flex-col
        justify-center items-center
       ">
            <div className="w-full flex items-center justify-end">
                <div className="mr-5">
                    <ThemeToggleSwitcher/>
                </div>
            </div>
            <div className=" flex flex-col items-center justify-center h-4/12">
                {resolvedTheme === 'light' ? (
                    <Image src={logoWhite} alt="" />
                ) : (
                    <Image src={logoBlue} alt="" />
                )}
                <div className="text-[12px] sm:4/5 md:w-4/5 lg:w-full xl:w-full w-4/5 font-medium text-center text-gray-50 dark:text-gray-300 mt-3">
                    The most effective service to neutralize risky calls and messages
                </div>
            </div>
            <div className="h-[400px] sm:w-6/12 md:w-6/12 lg:w-5/12 xl:w-[32%] p-4 sm:p-8 md:p-12 lg:p-16 xl:p-10 
                w-10/12 bg-white dark:bg-gray-800 mb-15 rounded-xl flex flex-col items-center justify-center md:border ">
                <div className="text-xl font-semibold ">
                    Welcome Back!
                </div>
                <div className=" text-[11px] md:text-[14px] sm:4/5 md:w-4/5 lg:w-4/5 xl:w-5/5 w-full md:px-3 font-medium text-center text-gray-700 dark:text-gray-300 mt-4">
                    Sign in to access your dashboard and continue optimizing your process
                </div>
                <div className="flex flex-col w-full gap-2 mt-4">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        onChange={(e) => setCredential({ ...credential, email: e.target.value })}
                        className={`w-full p-2 border ${errors.email ? 'border-red-500' : 'border-gray-400'} dark:border-gray-600 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-xs dark:placeholder:text-gray-300`}
                    />
                    {errors.email && <span className="text-red-500 text-xs">{errors.email}</span>}
                </div>
                <div className="flex flex-col w-full gap-2 mt-4">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        onChange={(e) => setCredential({ ...credential, password: e.target.value })}
                        className={`w-full p-2 border ${errors.password ? 'border-red-500' : 'border-gray-400'} dark:border-gray-600 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-xs dark:placeholder:text-gray-300`}
                    />
                    {errors.password && <span className="text-red-500 text-xs">{errors.password}</span>}
                </div>
                <div className="flex flex-row w-full items-start">
                    {error && <span className="text-red-500 text-xs mt-3">{error}</span>}
                </div>
                <button onClick={handleLogin} className={`py-[10px] rounded-sm text-white text-sm px-8 mt-10 ${loading ? 'cursor-not-allowed bg-gray-300 ' : 'cursor-pointer bg-gradient-to-r from-[#3128B7] via-[#231D84] to-[#19188F]'} `}>
                    {loading ? "logging in..." : "Login"}

                </button>

            </div>
        </div>
    );
};

export default Login;
