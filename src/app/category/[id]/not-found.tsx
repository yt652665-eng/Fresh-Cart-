import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
      <h1 className="text-3xl font-bold">
        Category Not Found
      </h1>

      <p className="text-gray-500">
        This category does not exist.
      </p>

      <Link
        href="/"
        className="bg-green-600 text-white px-6 py-2 rounded-lg"
      >
        Back Home
      </Link>
    </div>
  );
}