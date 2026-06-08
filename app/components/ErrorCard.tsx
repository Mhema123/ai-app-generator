type ErrorCardProps = {
  message: string;
};

export default function ErrorCard({
  message,
}: ErrorCardProps) {
  return (
    <div className="border-l-4 border-red-500 bg-red-50 rounded-xl p-5 shadow-sm">
      <h3 className="font-bold text-red-700 text-lg mb-2">
        ⚠ Configuration Error
      </h3>

      <p className="text-red-600">
        {message}
      </p>
    </div>
  );
}