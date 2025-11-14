"use client";

interface SuccessModalProps {
  onClose: () => void;
}

const SuccessModal: React.FC<SuccessModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[102] bg-black/50 flex items-center justify-center animate-fadeIn">
      <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-8 text-center animate-scaleIn">

        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
          <span className="text-green-600 text-4xl">✔</span>
        </div>

        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Request Submitted Successfully!
        </h2>

        <p className="text-gray-600 mb-6">
          Thank you for submitting your custom quote request.  
          Our team will review your details and contact you shortly.
        </p>

        <button
          onClick={onClose}
          className="px-6 py-2.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default SuccessModal;
