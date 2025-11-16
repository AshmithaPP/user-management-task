import React from "react";

interface SaveButtonProps {
  label?: string;
  onClick?: () => void;
}

const SaveButton: React.FC<SaveButtonProps> = ({ label = "Save", onClick }) => {
  return (
    <button
      onClick={onClick}
      className="px-6 py-2 rounded-full bg-[#0F1216] text-white font-medium hover:opacity-90 transition"
    >
      {label}
    </button>
  );
};

export default SaveButton;
