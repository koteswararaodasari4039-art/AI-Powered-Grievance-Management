const AdminStatCard = ({ title, value, color }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-gray-500 text-sm font-medium">
            {title}
          </h3>

          <h2 className="text-4xl font-bold mt-2">
            {value}
          </h2>
        </div>

        <div
          className={`${color} w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl`}
        >
          📊
        </div>
      </div>
    </div>
  );
};

export default AdminStatCard;