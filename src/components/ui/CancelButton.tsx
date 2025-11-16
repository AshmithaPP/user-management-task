import React from "react";

interface CancelButtonProps {
  onClick?: () => void;
}

const CancelButton: React.FC<CancelButtonProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="px-6 py-2 rounded-full bg-[#F0F4F8] text-black font-medium hover:bg-gray-200 transition"
    >
      Cancel
    </button>
  );
};

export default CancelButton;
