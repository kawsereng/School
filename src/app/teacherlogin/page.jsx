
"use client";

import Image from "next/image";
import Link from "next/link";
import Logo from "../../../public/Image/Logo.webp";

export default function TeacherLogin() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-purple-100 p-4 sm:p-6">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 sm:p-8">
        {/* School Header */}
        <div className="flex flex-col items-center justify-center text-center w-full mb-5">
          <Image
            src={Logo}
            alt="School Logo"
            width={110}
            height={110}
            className="w-20 h-20 sm:w-24 sm:h-24 md:w-[110px] md:h-[110px] object-contain"
          />

          <div className="min-w-0 w-full mt-2">
            <h3 className="text-[18px] leading-tight font-bold text-black sm:text-[22px] md:text-[24px]">
              সুলতানাবাদ মাধ্যমিক বিদ্যালয়
            </h3>
            <p className="mt-1 text-[12px] font-medium text-gray-800 sm:text-[14px]">
              স্থাপিত : ১৯৭৩
            </p>
            <p className="text-[11px] font-medium text-gray-700 sm:text-[13px]">
              পটুয়াখালী, মির্জাগঞ্জ, সুলতানাবাদ
            </p>
          </div>
        </div>

        {/* Route Navigation Tabs */}
        <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
          <Link
            href="/login"
            className="w-1/2 py-2.5 sm:py-3 rounded-lg font-semibold text-center text-sm sm:text-base transition text-gray-600 hover:text-indigo-600"
          >
            Student
          </Link>
          <Link
            href="/teacherlogin"
            className="w-1/2 py-2.5 sm:py-3 rounded-lg font-semibold text-center text-sm sm:text-base transition bg-indigo-600 text-white shadow"
          >
            Teacher
          </Link>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-1">
          Teacher Login
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 mb-5">
          Login to your teacher account
        </p>

        {/* Form */}
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              placeholder="example@email.com"
              className="w-full border border-gray-200 rounded-xl p-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              placeholder="Enter your password"
              className="w-full border border-gray-200 rounded-xl p-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 rounded-xl transition shadow-lg shadow-indigo-200 text-sm sm:text-base"
          >
            Login as Teacher
          </button>
        </form>

        <p className="text-center text-xs sm:text-sm text-gray-500 mt-6">
          Student Login?{" "}
          <Link
            href="/login"
            className="text-indigo-600 font-semibold hover:underline"
          >
            Student Login
          </Link>
        </p>
      </div>
    </div>
  );
}
