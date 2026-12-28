"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "../../../../public/Image/Logo.webp";

export default function StudentSignIn() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    studentId: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.studentId.trim()) {
      setError("দয়া করে আপনার Student ID দিন।");
      return;
    }
    if (!formData.password.trim()) {
      setError("দয়া করে আপনার Password দিন।");
      return;
    }

    try {
      setLoading(true);

      // আপনার ব্যাকএন্ড API থাকলে নিচের fetch কোড ব্যবহার করুন:
      // const res = await fetch("/api/auth/student-signin", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(formData),
      // });
      // const data = await res.json();
      // if (!res.ok) throw new Error(data.message || "Sign in failed");

      console.log("Student Sign In Data:", formData);
      // router.push("/student/dashboard");
    } catch (err) {
      setError(err.message || "লগইন করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  };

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

        {/* Separate Route Tabs */}
        <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
          <Link
            href="/student/signin"
            className="w-1/2 py-2.5 sm:py-3 rounded-lg font-semibold text-center text-sm sm:text-base transition bg-indigo-600 text-white shadow"
          >
            Sign In
          </Link>
          <Link
            href="/student/signUp"
            className="w-1/2 py-2.5 sm:py-3 rounded-lg font-semibold text-center text-sm sm:text-base transition text-gray-600 hover:text-indigo-600"
          >
            Sign Up
          </Link>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-1">
          Student Sign In
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 mb-5">
          Sign in to your student account
        </p>

        {error && (
          <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs sm:text-sm text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="studentId"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Student ID
            </label>
            <input
              id="studentId"
              name="studentId"
              type="text"
              required
              value={formData.studentId}
              onChange={handleChange}
              placeholder="Enter your student ID"
              className="w-full border border-gray-200 rounded-xl p-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full border border-gray-200 rounded-xl p-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition shadow-lg shadow-indigo-200 text-sm sm:text-base"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="text-center text-xs sm:text-sm text-gray-500 mt-6 space-y-2">
          <p>
            Are you a teacher?{" "}
            <Link
              href="/teacherlogin"
              className="text-indigo-600 font-semibold hover:underline"
            >
              Teacher Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}