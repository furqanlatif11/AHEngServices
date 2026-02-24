"use client";

import type { Metadata } from "next";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Mail, Lock } from "lucide-react";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Sign In | A.H. Engineering Services",
  description: "Access your account dashboard.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://www.ahengineeringservices.com/auth/signin" },
};

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSigning, setIsSigning] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSigning(true);
    setError("");

    const res = await signIn("credentials", { redirect: false, email, password });

    if (res?.error) {
      setError("Invalid email or password");
      setIsSigning(false);
    } else {
      router.push("/dashboard");
    }
  };

  return (
   <div
  className="flex items-center justify-center min-h-screen  bg-cover bg-center bg-no-repeat px-4"
  style={{
    backgroundImage: "url('/assets/images/authBackground.png')",
    backgroundBlendMode: "overlay", // optional for better text contrast
  }}
>

      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8 border border-gray-200">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <Image
            src="/assets/images/logo.svg"
            alt="Company Logo"
            className="object-contain"
            width={120}
            height={40}
          />
        </div>

        {/* Heading */}
        <h1 className="text-2xl font-semibold text-gray-900 text-center mb-2">
          Welcome Back
        </h1>
        <p className="text-gray-500 text-center mb-6 text-sm">
          Please sign in to continue
        </p>

        {/* Error */}
        {error && (
          <p className="text-red-600 bg-red-50 border border-red-200 py-2 px-4 rounded-md text-center mb-6 text-sm">
            {error}
          </p>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute top-3 left-3 text-gray-400" size={20} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute top-3 left-3 text-gray-400" size={20} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                required
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSigning}
            className={`w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-medium text-sm transition flex justify-center items-center gap-2 ${
              isSigning ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {isSigning ? (
              <>
                <svg
                  className="animate-spin h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  ></path>
                </svg>
                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

  
      </div>
    </div>
  );
}
