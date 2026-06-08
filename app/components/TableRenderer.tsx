type TableRendererProps = {
  title: string;
  columns?: string[];
  rows?: string[][];
};

export default function TableRenderer({
  title,
  columns = [],
  rows = [],
}: TableRendererProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-md mb-4">
      <h3 className="text-2xl font-bold text-gray-800 mb-5">
        {title}
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse overflow-hidden rounded-xl">
          <thead>
            <tr className="bg-slate-100">
              {columns.map((column, index) => (
                <th
                  key={index}
                  className="p-3 text-left font-semibold text-gray-800 border-b"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="hover:bg-slate-50 transition"
              >
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className="p-3 border-b text-gray-700"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}