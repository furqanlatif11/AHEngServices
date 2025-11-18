import Image from "next/image";
import React, { useState, useEffect } from "react";

const WhatsAppPromo = () => {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState("");

  const messages = [
    {
      text: "🟢 New: Siemens Pressure Transmitters now in stock",
      time: "10:30 AM",
    },
    {
      text: "📘 Case Study: PLC upgrade improved mill efficiency by 18%",
      time: "Yesterday",
    },
    {
      text: "📈 Smart flow metering systems gaining rapid adoption",
      time: "Monday",
    },
    {
      text: "📰 Industrial demand rising for automation components",
      time: "Last Week",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % messages.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, "0");
      const minutes = now.getMinutes().toString().padStart(2, "0");
      setCurrentTime(`${hours}:${minutes}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const handleJoinChannel = () => {
    window.open(
      "https://whatsapp.com/channel/0029VbBZYTQDZ4LR0bQCi11j",
      "_blank"
    );
  };

  return (
    <div className="w-full md:py-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        {/* <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-green-50 border border-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            Channel Active • Real-time Engineering Updates
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Connect with{" "}
            <span className="text-green-600">Industrial Excellence</span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Get exclusive access to product launches, technical insights, and
            industry updates directly on WhatsApp
          </p>
        </div> */}

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Left Side - Phone Mockup */}
          <div className="lg:col-span-2 flex justify-center">
            <div className="relative">
              {/* Phone Container with enhanced shadow */}
              <div className="relative w-[320px] h-[650px]">
                {/* Ambient Glow */}
                <div className="absolute -inset-4 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-[4rem] blur-3xl"></div>

                {/* Phone Frame */}
                <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-[3.5rem] shadow-2xl p-2.5">
                  {/* Dynamic Island / Notch */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-7 bg-black rounded-b-3xl z-30 shadow-lg">
                    <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-16 h-1.5 bg-gray-900 rounded-full"></div>
                  </div>

                  {/* Screen */}
                  <div className="relative w-full h-full bg-white rounded-[3rem] overflow-hidden shadow-inner">
                    {/* Status Bar */}
                    <div className="bg-[#075e54] h-12 flex items-center justify-between px-6 pt-3">
                      <span className="text-white text-xs tracking-wide">
                        {currentTime}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <svg
                          className="w-4 h-4 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                        </svg>
                        <svg
                          className="w-3.5 h-3.5 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M17.778 8.222c-4.296-4.296-11.26-4.296-15.556 0A1 1 0 01.808 6.808c5.076-5.077 13.308-5.077 18.384 0a1 1 0 01-1.414 1.414zM14.95 11.05a7 7 0 00-9.9 0 1 1 0 01-1.414-1.414 9 9 0 0112.728 0 1 1 0 01-1.414 1.414zM12.12 13.88a3 3 0 00-4.242 0 1 1 0 01-1.415-1.415 5 5 0 017.072 0 1 1 0 01-1.415 1.415zM9 16a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <svg
                          className="w-3.5 h-3.5 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                          <g
                            id="SVGRepo_tracerCarrier"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          ></g>
                          <g id="SVGRepo_iconCarrier">
                            {" "}
                            <g clip-path="url(#clip0_30_48)">
                              {" "}
                              <path
                                d="M20.7782 3.32233L13 21L10.7298 13.3707L3.10051 11.1005L20.7782 3.32233Z"
                                stroke="#ffffff"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              ></path>{" "}
                            </g>{" "}
                            <defs>
                              {" "}
                              <clipPath id="clip0_30_48">
                                {" "}
                                <rect
                                  width="24"
                                  height="24"
                                  fill="white"
                                ></rect>{" "}
                              </clipPath>{" "}
                            </defs>{" "}
                          </g>
                        </svg>
                      </div>
                    </div>

                    {/* Channel Header */}
                    <div className="bg-[#075e54] px-2 pb-4 flex items-center gap-2 shadow-md">
                      <button className="text-white/90 hover:text-white">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2.5}
                            d="M15 19l-7-7 7-7"
                          />
                        </svg>
                      </button>

                      <div className="relative">
                        <div className="w-10 h-10 bg-white rounded-full overflow-hidden border-2 border-white/20 shadow-lg">
                          <Image
                            src="/assets/images/AHE_Whatsapp_DP.jpg"
                            alt="Profile Picture"
                            width={44}
                            height={44}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-white font-semibold text-sm truncate tracking-wide">
                          A. H. Engineering Services
                        </h3>
                        <div className="flex items-center gap-1.5 text-green-100">
                          <svg
                            className="w-3 h-3 flex-shrink-0"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="text-xs font-medium">
                            Public Channel
                          </span>
                        </div>
                      </div>

                      <button className="text-white/90 hover:text-white">
                        <svg
                          className="w-5 h-5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                        </svg>
                      </button>
                    </div>

                    {/* Messages Area with Pattern */}
                    <div className="relative h-[calc(100%-140px)] bg-[#efeae2]">
                      {/* WhatsApp Pattern */}
                      <div className="absolute inset-0 opacity-[0.03]">
                        <svg
                          width="100%"
                          height="100%"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <defs>
                            <pattern
                              id="wa-pattern"
                              x="0"
                              y="0"
                              width="80"
                              height="80"
                              patternUnits="userSpaceOnUse"
                            >
                              <path
                                d="M0 40 L40 0 M40 40 L80 0"
                                stroke="#000"
                                strokeWidth="1"
                                fill="none"
                              />
                            </pattern>
                          </defs>
                          <rect
                            width="100%"
                            height="100%"
                            fill="url(#wa-pattern)"
                          />
                        </svg>
                      </div>

                      <div className="relative h-full overflow-hidden p-4">
                        <div className="space-y-3">
                          {/* Date Divider */}
                          <div className="flex justify-center my-2">
                            <div className="bg-white/95 backdrop-blur-sm px-4  rounded-md shadow-sm">
                              <span className="text-[10px] text-gray-700 font-semibold tracking-wide">
                                TODAY
                              </span>
                            </div>
                          </div>

                          {/* Channel Messages */}
                          {messages.map((message, index) => (
                            <div
                              key={index}
                              className={`transform transition-all duration-700 ease-out ${
                                index === currentMessageIndex
                                  ? "opacity-100 translate-x-0 scale-100"
                                  : index < currentMessageIndex
                                  ? "opacity-40 scale-95"
                                  : "opacity-0 translate-x-8 scale-95"
                              }`}
                            >
                              <div className="flex">
                                <div className="bg-white rounded-xl rounded-tl-sm shadow-md p-3 max-w-[90%] border border-gray-100">
                                  <p className="text-gray-800 text-[13px] leading-relaxed font-normal">
                                    {message.text}
                                  </p>
                                  <div className="flex items-center justify-end gap-1 mt-1.5">
                                    <span className="text-[10px] text-gray-500 font-medium">
                                      {message.time}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Action Bar */}
                    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3 shadow-lg">
                      <div className="flex items-center justify-center gap-2 text-gray-600">
                        <svg
                          className="w-4 h-4 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                          />
                        </svg>
                        <span className="text-xs font-medium">
                          View-only Channel
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Side Buttons */}
                  <div className="absolute right-0 top-32 flex flex-col gap-3">
                    <div className="w-1 h-8 bg-gray-700 rounded-l-full"></div>
                    <div className="w-1 h-14 bg-gray-700 rounded-l-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="lg:col-span-3 space-y-10">
            {/* Value Proposition */}
            <div className="space-y-6">
              <h3 className="sectionHeading font-bold text-gray-900 leading-tight">
                Join Pakistan's Leading{" "}
                <span className="text-green-500">Engineering Network</span>
              </h3>
              <p className="text-base text-gray-600 leading-relaxed">
                Stay ahead with instant notifications on industrial equipment,
                automation solutions, technical case studies, and exclusive
                member benefits—all delivered directly to your WhatsApp.
              </p>
            </div>

            {/* Benefits Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: (
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  ),
                  title: "Instant Product Alerts",
                  desc: "First access to new arrivals from Siemens, ABB, Schneider & more",
                },
                {
                  icon: (
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  ),
                  title: "Technical Case Studies",
                  desc: "Real-world implementations, efficiency gains & ROI analysis",
                },
                {
                  icon: (
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
                      />
                    </svg>
                  ),
                  title: "Industry Insights",
                  desc: "Market trends, regulations & technology adoption reports",
                },
                {
                  icon: (
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </svg>
                  ),
                  title: "Priority Support Access",
                  desc: "Direct engineering consultation & rapid technical assistance",
                },
              ].map((benefit, index) => (
                <div
                  key={index}
                  className="group bg-white rounded-2xl p-6 border border-gray-200 hover:border-green-300 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-green-50 group-hover:bg-green-100 flex items-center justify-center text-green-600 transition-colors">
                      {benefit.icon}
                    </div>
                    <div className="flex-1 space-y-1">
                      <h4 className="text-base font-bold text-gray-900">
                        {benefit.title}
                      </h4>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {benefit.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-100">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex-1 text-center sm:text-left">
                  <h4 className="text-xl font-bold text-gray-900 mb-2">
                    Ready to Stay Informed?
                  </h4>
                  <p className="text-sm text-gray-600">
                    Join the engineering professionals community
                  </p>
                </div>
                <button
                  onClick={handleJoinChannel}
                  className="group flex-shrink-0 flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white font-bold text-base px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Join Channel Now
                  <svg
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <svg
                  className="w-5 h-5 text-green-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="font-medium">Verified Business Account</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <svg
                  className="w-5 h-5 text-green-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="font-medium">100% Spam-Free</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <svg
                  className="w-5 h-5 text-green-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="font-medium">Unsubscribe Anytime</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppPromo;
