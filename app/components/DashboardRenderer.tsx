type DashboardRendererProps = {
  title: string;
};

export default function DashboardRenderer({
  title,
}: DashboardRendererProps) {
  return (
    <div className="bg-white rounded-2xl border p-6 shadow-sm mb-4">
      <h3 className="text-2xl font-bold mb-5">
        {title}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-5 shadow hover:scale-105 transition">
          <p className="text-sm opacity-90">
            👥 Total Users
          </p>

          <h4 className="text-3xl font-bold mt-2">
            120
          </h4>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl p-5 shadow hover:scale-105 transition">
          <p className="text-sm opacity-90">
            💰 Revenue
          </p>

          <h4 className="text-3xl font-bold mt-2">
            ₹45,000
          </h4>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl p-5 shadow hover:scale-105 transition">
          <p className="text-sm opacity-90">
            📈 Active Sessions
          </p>

          <h4 className="text-3xl font-bold mt-2">
            32
          </h4>
        </div>
      </div>
    </div>
  );
}