type Field = {
  label: string;
  type: string;
};

type FormRendererProps = {
  title: string;
  fields?: Field[];
};

export default function FormRenderer({
  title,
  fields = [],
}: FormRendererProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-md mb-4">
      <h3 className="text-2xl font-bold text-gray-800 mb-5">
        {title}
      </h3>

      <div className="space-y-4">
        {fields.map((field, index) => (
          <div key={index}>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {field.label}
            </label>

            <input
              type={field.type}
              placeholder={`Enter ${field.label}`}
              className="w-full border border-gray-300 rounded-xl p-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        ))}
      </div>
    </div>
  );
}