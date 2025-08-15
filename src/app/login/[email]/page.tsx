"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import logoBlue from "@/assets/images/voisek-logo-blue.svg";
import logoWhite from "@/assets/images/voisek-logo-white.svg";
import OtpInput from "react-otp-input";
import { Utils } from "@/lib/utils";
import { useDispatch, useSelector } from "react-redux";
import { AuthService } from "@/services/authService";
import { useRouter } from "next/navigation";
import { RootState } from "@/store";
import { useTheme } from 'next-themes'
import { ThemeToggleSwitcher } from "@/components/common/ThemeToggleSwitcher";



const TwoFactor = ({ params }: { params: Promise<{ email: string }> }) => {
  const [mounted, setMounted] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const {  resolvedTheme } = useTheme();



  const dispatch = useDispatch();
  const twoFactorState = useSelector((state: RootState) => state.twoFactor);
  const [otp, setOtp] = useState("");
  const [localOtpError, setLocalOtpError] = useState("");


  const { email } = React.use(params);
  const router = useRouter();

  //resend OTP
  const RESEND_INTERVAL = 120; // 2 minutes in seconds
  const MAX_RESENDS = 3; //maximum number of resends

  const [secondsLeft, setSecondsLeft] = useState(RESEND_INTERVAL);
  const [canResend, setCanResend] = useState(false);
  const [resendCount, setResendCount] = useState(0);

  const handleResend = async () => {
    const body = { email: handleDecrypted(email) }; // Prepare the request body
    setLocalOtpError(""); // Clear local error state
    console.log("Resend OTP body:", body); // Log the request body for debugging

    try {
      const res = await AuthService.resendOtp(body, dispatch); // Call the resend OTP service
      console.log("Resend OTP response:", res); // Log the response for debugging
      setResendCount((prev) => prev + 1);
      setSecondsLeft(RESEND_INTERVAL);
      setCanResend(false);
    } catch (error: any) {
      console.log("Error resending OTP:", error.message);
    }
  };

  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const isResendDisabled = !canResend || resendCount >= MAX_RESENDS;



  useEffect(() => {
    // Clear errors and validate OTP issues

    setLocalOtpError("");
    if (twoFactorState.error && (twoFactorState.error === "Wrong OTP" || twoFactorState.error === "OTP was expired")) {
      setIsError(true);
    } else {
      setIsError(false);
    }

    let timer: NodeJS.Timeout;
    if (secondsLeft > 0) {
      timer = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (resendCount < MAX_RESENDS) {
      setCanResend(true);
    }

    return () => clearInterval(timer);
  }, [otp, twoFactorState.error, dispatch, secondsLeft, resendCount]);

  const handleDecrypted = (params: any) => {
    return Utils.decryptData(decodeURIComponent(params), "Hello");
  };

  const handleTwoFactor = async () => {
    if (otp.length !== 6) {
      setLocalOtpError("Please enter a 6-digit verification code.");
      setIsError(true);
      return;
    }

    setIsError(false);
    setLocalOtpError("");

    const body = {
      email: handleDecrypted(email),
      otp: otp,
    };

    await AuthService.twoFactor(body, dispatch, router);
  };

  useEffect(() => {
    handleDecrypted(email);
    setMounted(true);
  }, [email, params]);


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
      <div className="h-[400px] sm:w-6/12 md:w-6/12 lg:w-5/12 xl:w-[32%] 
      w-10/12 bg-white dark:bg-gray-800 mb-15 rounded-xl flex flex-col items-center justify-center md:border ">
        <div className="text-xl font-semibold ">
          OTP Verification
        </div>
        <div className="text-[14px] sm:4/5 md:w-4/5 lg:w-4/5 xl:w-4/5 w-full px-3 font-medium text-center text-gray-700 dark:text-gray-300 mt-4">
          We have sent your verification code to the email address linked to
          this account
        </div>
        <div className="text-sm text-black dark:text-gray-300 font-black mt-2 mb-2">
          {handleDecrypted(email)}
        </div>
        <div className="text-[12px] px-3 sm:4/5 md:w-4/5 lg:w-4/5 xl:w-4/5 w-full flex mt-4  font-medium text-center text-gray-700 dark:text-gray-300 ">
          Type 6 digit security code:
        </div>
        <div className="sm:4/5 md:w-4/5 lg:w-4/5 xl:w-5/6 w-full px-3">
          <OtpInput
            value={otp}
            onChange={setOtp}
            numInputs={6}
            inputStyle={{
              border: isError ? "2px solid red" : "1px solid #ccc",
              borderRadius: "rounded-lg",
              width: `calc((100%) / 1)`, // Adjust width dynamically
              height: "auto", // Let height adjust proportionally
              aspectRatio: "1/1", // Maintain aspect ratio for square inputs
              fontSize: "15px",
              color: "#000",
              fontWeight: "400",
              caretColor: "blue",
              backgroundColor: "",
            }}
            shouldAutoFocus={true}
            renderSeparator={<span style={{ width: "1px" }}></span>}
            renderInput={(props) => (
              <input
                {...props}
                className={`
                   border
                    ${isError ? "border-red-500" : "border-gray-300"}
                    rounded-lg
                    w-[calc((100% - 30px) / 6)]
                    h-auto
                    aspect-ratio[1/1]
                    text-base
                    text-black
                    font-normal
                    caret-blue-500
                    bg-gradient-to-r from-gray-50 via-gray-50 to-gray-50
                    dark:bg-gray-600
                    dark:bg-none
                    mt-5
                    text-center
                    sm:text-lg
                  `}
              />
            )}
            containerStyle="flex gap-2"
          />

        </div>

        <div className=" flex sm:4/5 md:w-4/5 lg:w-4/5 xl:w-4/5 w-full px-3  mt-6 flex-col sm:flex-row md:flex-row lg:flex-row  xl:flex-row justify-between items-center ">
          <div className="flex  items-center justify-center gap-2">
            <div className="text-[12px] font-medium text-center text-gray-700 dark:text-gray-300 ">
              Did you receive the OTP?
            </div>
            <button disabled={isResendDisabled} onClick={handleResend} className={`text-[13px]  font-bold text-center  dark:text-gray-300 ${isResendDisabled === true ? 'text-gray-300 ' : 'text-[#3128B7] cursor-pointer'} `}>
              Resend OTP
            </button>
          </div>
          <div className="text-[15px] font-bold text-center text-gray-700 dark:text-gray-300 ">
            {!canResend && formatTime(secondsLeft)}
          </div>


        </div>

        <button disabled={twoFactorState.loading} onClick={handleTwoFactor} className={`py-[10px] rounded-sm text-white text-sm px-8 mt-10 ${twoFactorState.loading ? 'cursor-not-allowed bg-gray-300 ' : 'cursor-pointer bg-gradient-to-r from-[#3128B7] via-[#231D84] to-[#19188F]'} `}>
          {twoFactorState.loading ? "logging in..." : "Login"}
        </button>

      </div>
    </div>
  );
};

export default TwoFactor;
