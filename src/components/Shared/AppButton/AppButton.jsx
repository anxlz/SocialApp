import { Button } from "@heroui/react";

export default function AppButton({
  children,
  isDisabled,
  isLoading,
  type,
  bgColor,
}) {
  return (
    <Button
      isDisabled={isDisabled}
      isLoading={isLoading}
      type={type}
      className={`w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-6 text-sm sm:text-base font-semibold transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#045ed2] ${
        bgColor || "bg-[#1e71df]"
      } text-white shadow-sm`}
    >
      {children}
    </Button>
  );
}
