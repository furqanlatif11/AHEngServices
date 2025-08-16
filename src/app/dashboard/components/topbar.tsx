"use client";

import { useState, useRef, useEffect } from "react";
import { Bell, User, LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

export default function Topbar() {
  const [open, setOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await signOut({ redirect: true, callbackUrl: "/auth/signin" });
  };

  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6 shadow-md relative">
      {/* Left - Page title */}
      <h2 className="text-lg font-semibold text-white bg-primaryBlue p-3 rounded-md">Welcome Back!</h2>

      {/* Right - Notifications and User */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button
          aria-label="Notifications"
          className="p-2 rounded-full hover:bg-gray-100 transition"
        >
          <Bell className="h-6 w-6 text-gray-600" />
        </button>

        {/* Admin Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <User className="h-6 w-6 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">Admin</span>
            <svg
              className={`h-4 w-4 text-gray-500 transition-transform ${open ? "rotate-180" : "rotate-0"}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-44 bg-white border rounded-xl shadow-lg z-10 py-2">
              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className={`flex items-center justify-center gap-2 w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition ${
                  isLoggingOut ? "opacity-70 cursor-not-allowed" : ""
                }`}
              >
                {isLoggingOut ? (
                  <>
                    <svg
                      className="animate-spin h-4 w-4 text-gray-700"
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
                    Logging out...
                  </>
                ) : (
                  <>
                    <LogOut className="h-4 w-4" /> Logout
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
