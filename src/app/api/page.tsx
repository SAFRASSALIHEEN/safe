'use client';

import React, { useEffect, useState } from 'react';

const RESEND_INTERVAL = 10; // 2 minutes in seconds
const MAX_RESENDS = 3; //maximum number of resends

const ResendOtpPage = () => {
  const [secondsLeft, setSecondsLeft] = useState(RESEND_INTERVAL);
  const [canResend, setCanResend] = useState(false);
  const [resendCount, setResendCount] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (secondsLeft > 0) {
      timer = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (resendCount < MAX_RESENDS) {
      setCanResend(true);
    }

    return () => clearInterval(timer);
  }, [secondsLeft, resendCount]);

  const handleResend = () => {
    // Simulate OTP resend API call
    console.log('OTP resent!');
    setResendCount((prev) => prev + 1);
    setSecondsLeft(RESEND_INTERVAL);
    setCanResend(false);
  };

  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`;
  };

  const isResendDisabled = !canResend || resendCount >= MAX_RESENDS;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 flex items-center justify-center p-4">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-gray-800">OTP Verification</h1>
          <span className="text-sm text-gray-500">
            {canResend ? '00:00' : formatTime(secondsLeft)}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4">
          Please enter the OTP sent to your registered email.
        </p>

        <input
          type="text"
          placeholder="Enter OTP"
          className="w-full px-4 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 mb-4"
        />

        <button
          onClick={handleResend}
          disabled={isResendDisabled}
          className={`w-full py-2 rounded-lg font-semibold transition ${
            isResendDisabled
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {resendCount >= MAX_RESENDS ? 'Resend Limit Reached' : 'Resend OTP'}
        </button>

        {resendCount >= MAX_RESENDS && (
          <p className="text-red-500 text-xs mt-2 text-center">
            You have reached the maximum number of resends.
          </p>
        )}
      </div>
    </div>
  );
};

export default ResendOtpPage;
