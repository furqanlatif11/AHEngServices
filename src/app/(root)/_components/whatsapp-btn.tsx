"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

const WhatsAppChat = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [messageVisible, setMessageVisible] = useState(false);

  const showTypingIndicator = () => {
    setIsTyping(true);
    setMessageVisible(false);
    setTimeout(() => {
      setIsTyping(false);
      setMessageVisible(true);
    }, 3000);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;

    const alreadyOpened = localStorage.getItem("whatsappChatOpened");

    if (!alreadyOpened) {
      const timer = setTimeout(() => {
        setIsChatOpen(true);
        showTypingIndicator();
        localStorage.setItem("whatsappChatOpened", "true");
      }, 10000); // 10 seconds delay

      return () => clearTimeout(timer);
    }
  }, []);

  const handleCloseChat = () => {
    setIsChatOpen(false);
  };

  const handleOpenChat = () => {
    setIsChatOpen(true);
    showTypingIndicator();
  };

 const handleWhatsAppClick = () => {
  const phoneNumber = "923218468477";
  const pageUrl = window.location.href;

  const message = `Hi, I'm interested in your services. Can you assist me?:\n\n${pageUrl}`;
  const encodedMessage = encodeURIComponent(message);

  window.open(
    `https://api.whatsapp.com/send/?phone=${phoneNumber}&text=${encodedMessage}`,
    '_blank'
  );
};

  return (
    <div className="relative">
      {/* Floating Icon */}
      <div
        onClick={handleOpenChat}
        className="fixed bottom-4 left-4 w-10 h-10 sm:w-16 sm:h-16 bg-[#25d366] rounded-full flex items-center justify-center cursor-pointer shadow-lg z-50"
      >
        <Image
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
          width={35}
          height={35}
          className=""
        />
      </div>

      {/* Chat Window */}
      {isChatOpen && (
        <div className="fixed left-4 bottom-16 sm:bottom-24 w-[300px] bg-[#e5ddd5] z-40 transition-all transform translate-y-0 rounded-xl shadow-lg">
          <div className="flex items-center justify-between bg-[#075e54] text-white p-3 rounded-t-xl">
            <div className="flex items-center">
              <div className="relative w-10 h-10 mr-2">
                <Image
                  src="/assets/images/faizan 1.png"
                  alt="Avatar"
                  layout="fill"
                  className="rounded-full object-cover"
                />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#25d366] rounded-full border-2 border-[#075e54]" />
              </div>
              <div>
                <h1 className="text-lg">Ahmad Faizan</h1>
                <div className="text-sm text-gray-300">online</div>
              </div>
            </div>
            <button
              onClick={handleCloseChat}
              className="w-8 h-8 flex items-center justify-center bg-transparent text-white text-xl rounded-full hover:bg-white/10"
            >
              &times;
            </button>
          </div>

          <div className="h-72 overflow-y-auto p-3 space-y-2">
            {isTyping && (
              <div className="flex items-center mb-3">
                <div className="h-2 w-2 rounded-full bg-gray-400 animate-pulse mr-2" />
                <div className="h-2 w-2 rounded-full bg-gray-400 animate-pulse mr-2" />
                <div className="h-2 w-2 rounded-full bg-gray-400 animate-pulse" />
              </div>
            )}
            {messageVisible && (
              <div className="bg-white px-3 py-2 rounded-lg shadow text-sm max-w-[80%]">
                Hi there, I&apos;m Ahmad Faizan, and this is my sales pitch. How
                can I help you today?
              </div>
            )}
          </div>

          <div className="flex items-center bg-[#f0f0f0] p-2 rounded-b-xl">
            <button
              onClick={handleWhatsAppClick}
              className="w-full py-2 bg-[#25d366] text-white rounded-full hover:bg-[#128c7e]"
            >
              Chat in WhatsApp
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default WhatsAppChat;
