'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';

const WhatsAppChat = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    let autoOpenTimeout: NodeJS.Timeout;
    if (!isChatOpen) {
      autoOpenTimeout = setTimeout(() => {
        setIsChatOpen(true);
      }, 3000); // Auto-open chat after 3 seconds
    }

    return () => clearTimeout(autoOpenTimeout);
  }, [isChatOpen]);

  const handleCloseChat = () => {
    setIsChatOpen(false);
  };

  const handleOpenChat = () => {
    setIsChatOpen(true);
  };

  const handleWhatsAppClick = () => {
    window.open(
      'https://api.whatsapp.com/send/?phone=%2B12345678901&text&type=phone_number&app_absent=0',
      '_blank'
    );
  };

  const showTypingIndicator = () => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      showIncomingMessage();
    }, 3000); // Show typing indicator for 3 seconds
  };

  const showIncomingMessage = () => {
    // Show the incoming message after typing indicator disappears
    const incomingMessage = 'Hi there, I\'m Marie Smith, and this is my sales pitch.';
    // Add the incoming message dynamically if needed
  };

  return (
    <div className="relative">
      {/* Chat icon */}
      {!isChatOpen && (
        <div
          onClick={handleOpenChat}
          className="fixed bottom-4 right-4 w-16 h-16 bg-[#25d366] rounded-full flex items-center justify-center cursor-pointer shadow-lg animate-wave"
        >
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
            alt="WhatsApp"
            width={35}
            height={35}
          />
        </div>
      )}

      {/* Chat window */}
      {isChatOpen && (
        <div
          className="fixed right-4 bottom-24 w-[300px] bg-[#e5ddd5] z-50 opacity-100 transition-all transform translate-y-0"
        >
          {/* Chat header */}
          <div className="flex items-center justify-between bg-[#075e54] text-white p-3 rounded-t-xl">
            <div className="flex items-center">
              <div className="relative w-10 h-10 mr-2">
                <Image
                  src="https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?q=80&w=2669&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Avatar"
                  layout="fill"
                  className="rounded-full object-cover"
                />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#25d366] rounded-full border-2 border-[#075e54]" />
              </div>
              <div>
                <h1 className="text-lg">Marie Smith</h1>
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

          {/* Chat content */}
          <div className="h-72 overflow-y-auto p-3">
            {isTyping && (
              <div className="flex items-center mb-3">
                <div className="h-2 w-2 rounded-full bg-gray-400 animate-pulse mr-2" />
                <div className="h-2 w-2 rounded-full bg-gray-400 animate-pulse mr-2" />
                <div className="h-2 w-2 rounded-full bg-gray-400 animate-pulse" />
              </div>
            )}
            {/* Add incoming message here */}
          </div>

          {/* Message input */}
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
