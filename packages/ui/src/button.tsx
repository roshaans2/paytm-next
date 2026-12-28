"use client";

import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  onClick: () => void;
  isLoading?: boolean;
  disabled?: boolean;
  loadingMessage?: string
}

export const Button = ({ onClick, children, isLoading, loadingMessage, disabled }: ButtonProps) => {
  return (
    <button disabled={isLoading || disabled} onClick={onClick} type="button" className="text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-gray-800">
      {isLoading ? loadingMessage : children}
    </button>

  );
};
