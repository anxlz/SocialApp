import React from "react";
import { RiErrorWarningFill } from "react-icons/ri";

export default function ValidationMessage({ field }) {
  if (!field) return null;

  return (
    <div role="alert" className="mt-2 flex items-start gap-2">
      <RiErrorWarningFill className="text-red-600 shrink-0 mt-0.5" />


      <p className="text-sm text-red-600 leading-snug">{field.message}</p>
    </div>
  );
}
