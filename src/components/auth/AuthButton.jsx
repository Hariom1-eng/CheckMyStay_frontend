import React from "react";

export default function AuthButton({
  children,
  type = "submit",
  disabled = false,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className="w-full rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-sky-500 px-4 py-3.5 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(37,99,235,0.20)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_46px_rgba(37,99,235,0.28)] disabled:cursor-not-allowed disabled:opacity-70"
      {...props}
    >
      {children}
    </button>
  );
}