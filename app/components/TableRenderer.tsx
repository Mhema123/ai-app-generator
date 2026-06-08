type TableRendererProps = {
  title: string;
};

export default function TableRenderer({
  title,
}: TableRendererProps) {
  return (
    <div className="border rounded-lg p-4 mb-4">
      <h3 className="text-xl font-semibold mb-4">
        {title}
      </h3>

      <table className="w-full border-collapse border">
        <thead>
          <tr>
            <th className="border p-2 text-left">
              Name
            </th>
            <th className="border p-2 text-left">
              Email
            </th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td className="border p-2">
              John
            </td>
            <td className="border p-2">
              john@example.com
            </td>
          </tr>

          <tr>
            <td className="border p-2">
              Sarah
            </td>
            <td className="border p-2">
              sarah@example.com
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}