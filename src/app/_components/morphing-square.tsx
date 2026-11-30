
interface MorphingSquareProps {
  message?: string;
}

export function MorphingSquare({ message = 'Loading...' }: MorphingSquareProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 p-6">
      {/* شكل المربع المتحرك */}
      <div className="w-12 h-12 bg-emerald-600 rounded-xl animate-spin shadow-lg flex items-center justify-center">
        <div className="w-6 h-6 bg-white rounded-md animate-pulse"></div>
      </div>
      
      {/* النص */}
      {message && (
        <p className="text-sm font-extrabold text-gray-700 tracking-wider">
          {message}
        </p>
      )}
    </div>
  );
}