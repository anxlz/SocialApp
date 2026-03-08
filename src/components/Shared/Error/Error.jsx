import { Alert } from "@heroui/react";

export default function Error({ error }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
      <div className="max-w-md w-full bg-white border border-slate-200 shadow-lg rounded-xl p-8 text-center space-y-4">
        <h3 className="text-2xl font-bold text-slate-800">Something went wrong</h3>
        <Alert color="danger" title={error} className="w-full" />
      </div>
    </div>
  );
}
