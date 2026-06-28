import { FC } from "react";

interface ButtonProps {
  action: () => void;
  label?: string;
  disabled?: boolean;
  className?: string;
  type?: "button" | "submit";
  variant?: "primary" | "secondary" | "danger" | "warning" | "info" | "success" | "outline";
}

const defaultButtonStructure = "p-2.5 rounded-lg cursor-pointer"

const variantClassNames = {
  primary: "bg-[#FFBF00] text-white hover:opacity-80",
  secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
  danger: "bg-red-500 text-white hover:bg-red-600",
  warning: "bg-yellow-500 text-white hover:bg-yellow-600",
  info: "bg-blue-400 text-white hover:bg-blue-500",
  success: "bg-green-500 text-white hover:bg-green-600",
  outline: "bg-transparent text-gray-300 border border-gray-300 hover:bg-gray-50 hover:text-black",
};

/**
 *
 * @param action - The function to be called when the button is clicked
 * @param type - The type of the button
 * @param disabled - Whether the button is disabled
 * @param className - The class name of the button
 * @param label - The label of the button
 * @returns
 */
const Button : FC<ButtonProps> = ({
  action,
  type = "button",
  disabled = false,
  className,
  label,
  variant = "primary",
}) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`${defaultButtonStructure} ${variantClassNames[variant]} ${className ?? ""}`}
      onClick={action}
    >
      {label}
    </button>
  );
};

export default Button;
