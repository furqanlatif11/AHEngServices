"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Mail, Lock } from "lucide-react";
import Image from "next/image";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSigning, setIsSigning] = useState(false); // ✅ signing state

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSigning(true); // start signing
    setError(""); // clear previous error

    const res = await signIn("credentials", { redirect: false, email, password });

    if (res?.error) {
      setError("Invalid credentials");
      setIsSigning(false); // stop signing
    } else {
      router.push("/dashboard"); // redirect
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-secondaryBlue">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-10">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Image
            src="/assets/images/logo.svg"
            alt="Company Logo"
            className="w-1/2 object-contain"
            width={100}
            height={100}
          />
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">
          Welcome Back
        </h1>

        {/* Error */}
        {error && (
          <p className="text-red-500 text-center mb-4 font-medium">{error}</p>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          {/* Email */}
          <div className="relative">
            <Mail className="absolute top-3 left-3 text-gray-400" size={22} />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-lg"
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute top-3 left-3 text-gray-400" size={22} />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-lg"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSigning} // prevent multiple clicks
            className={`w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-3 rounded-xl font-semibold text-lg transition flex justify-center items-center gap-2 ${
              isSigning ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {isSigning ? (
              <>
                <svg
                  className="animate-spin h-5 w-5 text-white"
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
                Signing In...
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
