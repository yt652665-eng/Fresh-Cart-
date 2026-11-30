export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-10">
      <div className="animate-pulse space-y-5">
        <div className="h-8 w-48 bg-gray-200 rounded"></div>

        <div className="w-64 h-64 bg-gray-200 rounded-xl"></div>
      </div>

      <p className="text-gray-500 mt-4">
        Loading category...
      </p>
    </div>
  );
}