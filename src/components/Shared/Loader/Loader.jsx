import { Spinner } from "@heroui/react";

export default function Loader() {
  return (
    <div className="w-full min-h-screen flex items-center justify-center py-12 px-4">
      <div className="inline-flex flex-col items-center gap-4 bg-white border border-slate-100 shadow-md rounded-2xl p-6">
        <Spinner
          classNames={{ label: "text-slate-700 mt-2" }}
          label="Loading..."
          variant="wave"
          size="lg"
        />
        <p className="text-sm text-slate-500">Loading data, please wait.</p>
      </div>
    </div>
  );
}
