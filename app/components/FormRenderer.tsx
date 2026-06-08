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
    <div className="border rounded-lg p-4 mb-4">
      <h3 className="text-xl font-semibold mb-4">
        {title}
      </h3>

      <div className="space-y-4">
        {fields.map((field, index) => (
          <div key={index}>
            <label className="block mb-1">
              {field.label}
            </label>

            <input
              type={field.type}
              className="w-full border rounded-lg p-2"
            />
          </div>
        ))}
      </div>
    </div>
  );
}