"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "../../../../public/Image/Logo.webp";

export default function StudentSignUp() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    fullName: "",
    studentId: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "mobile") {
      let digits = value.replace(/\D/g, "");
      if (digits.startsWith("880")) {
        digits = digits.slice(3);
      }
      if (digits.startsWith("0")) {
        digits = digits.slice(1);
      }
      digits = digits.slice(0, 10);

      setFormData((prev) => ({
        ...prev,
        mobile: digits,
      }));
      if (error) setError("");
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const bdLocalPhoneRegex = /^1[3-9]\d{8}$/;

    if (!formData.fullName.trim()) {
      setError("দয়া করে আপনার পুরো নাম লিখুন।");
      return;
    }
    if (!formData.studentId.trim()) {
      setError("দয়া করে আপনার Student ID দিন।");
      return;
    }
    if (!formData.email.trim()) {
      setError("দয়া করে সঠিক ইমেইল ঠিকানা দিন।");
      return;
    }
    if (!bdLocalPhoneRegex.test(formData.mobile)) {
      setError("সঠিক বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 17XXXXXXXX)।");
      return;
    }
    if (formData.password.length < 6) {
      setError("পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Password এবং Confirm Password মিলেনি।");
      return;
    }

    const payload = {
      ...formData,
      mobile: `+880${formData.mobile}`,
    };

    try {
      setLoading(true);

      // আপনার ব্যাকএন্ড API থাকলে নিচের fetch কোড ব্যবহার করুন:
      // const res = await fetch("/api/auth/student-signup", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(payload),
      // });
      // const data = await res.json();
      // if (!res.ok) throw new Error(data.message || "Sign up failed");

      console.log("Student Sign Up Data:", payload);
      // router.push("/student/signin");
    } catch (err) {
      setError(err.message || "রেজিস্ট্রেশন করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।");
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
            className="w-1/2 py-2.5 sm:py-3 rounded-lg font-semibold text-center text-sm sm:text-base transition text-gray-600 hover:text-indigo-600"
          >
            Sign In
          </Link>
          <Link
            href="/student/signUp"
            className="w-1/2 py-2.5 sm:py-3 rounded-lg font-semibold text-center text-sm sm:text-base transition bg-indigo-600 text-white shadow"
          >
            Sign Up
          </Link>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-1">
          Student Sign Up
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 mb-5">
          Create your student account
        </p>

        {error && (
          <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs sm:text-sm text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 1. Full Name */}
          <div>
            <label
              htmlFor="fullName"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Full Name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full border border-gray-200 rounded-xl p-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {/* 2. Student ID */}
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

          {/* 3. Email Address */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="example@email.com"
              className="w-full border border-gray-200 rounded-xl p-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {/* 4. Mobile Number (+880 Fixed BD Only) */}
          <div>
            <label
              htmlFor="mobile"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Mobile Number
            </label>
            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">
              <span className="flex items-center gap-1.5 bg-gray-100 text-gray-700 font-semibold text-sm px-3 py-3 border-r border-gray-200 select-none">
                <span>🇧🇩</span>
                <span>+880</span>
              </span>
              <input
                id="mobile"
                name="mobile"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                required
                value={formData.mobile}
                onChange={handleChange}
                placeholder="17XXXXXXXX"
                className="w-full p-3 text-sm outline-none bg-transparent"
              />
            </div>
          </div>

          {/* 5. Password */}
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

          {/* 6. Confirm Password */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              className="w-full border border-gray-200 rounded-xl p-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition shadow-lg shadow-indigo-200 text-sm sm:text-base"
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p className="text-center text-xs sm:text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <Link
            href="/student/signin"
            className="text-indigo-600 font-semibold hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}