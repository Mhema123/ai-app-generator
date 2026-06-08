type DashboardRendererProps = {
  title: string;
};

export default function DashboardRenderer({
  title,
}: DashboardRendererProps) {
  return (
    <div className="border rounded-lg p-4 mb-4">
      <h3 className="text-xl font-semibold mb-4">
        {title}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border rounded-lg p-4 shadow-sm">
          <p className="text-sm text-gray-500">
            Total Users
          </p>
          <h4 className="text-2xl font-bold">
            120
          </h4>
        </div>

        <div className="border rounded-lg p-4 shadow-sm">
          <p className="text-sm text-gray-500">
            Revenue
          </p>
          <h4 className="text-2xl font-bold">
            ₹45,000
          </h4>
        </div>

        <div className="border rounded-lg p-4 shadow-sm">
          <p className="text-sm text-gray-500">
            Active Sessions
          </p>
          <h4 className="text-2xl font-bold">
            32
          </h4>
        </div>
      </div>
    </div>
  );
}