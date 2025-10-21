"use client";

import { useState, useRef, useEffect } from "react";
import { 
  LogOut, 
  Bell, 
  Search, 
  Calendar,
  Clock,
  Settings,
  User,
  HelpCircle,
  ChevronDown
} from "lucide-react";
import { signOut } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";

export default function Topbar() {
  const [open, setOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [notifications, setNotifications] = useState(3);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Format time with leading zeros
  const formatTime = (date: Date) => {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');
    return { hours, minutes, seconds };
  };

  // Format date
  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
  };

  const { hours, minutes, seconds } = formatTime(currentTime);

  return (
    <header className="h-16 bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="h-full px-6 flex items-center justify-between">
        {/* Left Section - Title & Search */}
        <div className="flex items-center gap-6">
          <h1 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <div className="hidden lg:flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>A. H. Engineering Services</span>
            </div>
            <span className="lg:hidden">A.H. Engineering</span>
          </h1>
          
       
        </div>

        {/* Right Section - Clock, Notifications, User */}
        <div className="flex items-center gap-4">
          {/* Digital Clock */}
          <div className="hidden sm:flex items-center gap-3 px-4 py-2 bg-gray-50 rounded-lg border border-gray-200">
            <Clock className="h-4 w-4 text-gray-400" />
            <div className="flex items-center gap-1 font-mono">
              <span className="text-lg font-semibold text-gray-800">{hours}</span>
              <span className="text-lg font-semibold text-gray-600 animate-pulse">:</span>
              <span className="text-lg font-semibold text-gray-800">{minutes}</span>
              <span className="text-lg font-semibold text-gray-600 animate-pulse">:</span>
              <span className="text-lg font-semibold text-gray-600">{seconds}</span>
            </div>
            <div className="hidden lg:flex items-center gap-2 pl-3 border-l border-gray-300">
              <Calendar className="h-3.5 w-3.5 text-gray-400" />
              <span className="text-xs text-gray-500">{formatDate(currentTime)}</span>
            </div>
          </div>

          {/* Mobile Clock - Compact */}
          <div className="sm:hidden flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg">
            <span className="text-sm font-mono font-semibold text-gray-700">
              {hours}:{minutes}
            </span>
          </div>

          {/* Notifications
          <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell className="h-5 w-5" />
            {notifications > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-5 w-5 bg-red-500 text-white text-xs font-semibold rounded-full flex items-center justify-center">
                {notifications}
              </span>
            )}
          </button> */}

          {/* User Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 transition-all focus:outline-none group"
            >
              <div className="relative">
                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center text-white font-semibold shadow-sm">
                  A
                </div>
                <div className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium text-gray-700">Admin</p>
                <p className="text-xs text-gray-500">Super Admin</p>
              </div>
              <ChevronDown 
                className={`h-4 w-4 text-gray-500 transition-transform duration-200 ${
                  open ? "rotate-180" : ""
                }`} 
              />
            </button>

            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-xl shadow-xl z-20 overflow-hidden"
                >
                  {/* User Info Header */}
                  <div className="px-4 py-4 bg-gradient-to-r from-blue-500 to-blue-600">
                    <div className="flex  items-center gap-3">
                      {/* <div className="h-8 w-8 flex-shrink-0 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white font-bold text-lg">
                        A
                      </div> */}
                      <div className="text-white">
                        <p className="font-medium">Admin User</p>
                        <p className="text-xs text-white/80">admin@ahengineeringservices.com</p>
                      </div>
                    </div>
                  </div>

                  

                  {/* Divider */}
                  <div className="border-t border-gray-200"></div>

                  {/* Logout Button */}
                  <div className="py-2">
                    <button
                      onClick={() => {
                        setIsLoggingOut(true);
                        signOut({ callbackUrl: "/auth/signin" });
                      }}
                      disabled={isLoggingOut}
                      className={`flex items-center gap-3 w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors ${
                        isLoggingOut ? "opacity-70 cursor-not-allowed" : ""
                      }`}
                    >
                      {isLoggingOut ? (
                        <>
                          <svg
                            className="animate-spin h-4 w-4 text-red-600"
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
                          <span>Logging out...</span>
                        </>
                      ) : (
                        <>
                          <LogOut className="h-4 w-4" />
                          <span>Logout</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}