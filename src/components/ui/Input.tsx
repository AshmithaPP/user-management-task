import { forwardRef, type InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  optional?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className = "", ...props }, ref) => {
    return (
      <div className="space-y-1">
        {label && (
          <label className="block text-sm font-medium text-gray-700">
            {label}
          </label>
        )}

        <input
          ref={ref}
          {...props}
          className={`
            w-full 
            px-3 py-2
            border-2 ${error ? "border-red-500" : "border-gray-400"} 
            rounded-lg
            text-sm
            placeholder-gray-500
            focus:outline-none 
            focus:ring-2 
            focus:ring-blue-400 
            focus:border-transparent
            transition
            ${className}
          `}
        />

        {error ? (
          <p className="text-red-600 text-xs">{error}</p>
        ) : (
          helperText && <p className="text-gray-500 text-xs">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;