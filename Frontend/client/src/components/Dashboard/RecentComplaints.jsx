import { FaEye } from "react-icons/fa";
import { Link } from "react-router-dom";

const getStatusColor = (status) => {
  switch (status) {
    case "Resolved":
      return "bg-green-100 text-green-700";

    case "Pending":
      return "bg-red-100 text-red-700";

    case "In Progress":
      return "bg-yellow-100 text-yellow-700";

    default:
      return "bg-gray-100 text-gray-700";
  }
};

const getPriorityColor = (priority) => {
  switch (priority) {
    case "High":
      return "text-red-600";

    case "Medium":
      return "text-orange-500";

    case "Low":
      return "text-green-600";

    default:
      return "text-gray-600";
  }
};

const RecentComplaints = ({ complaints }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">
          📋 Recent Complaints
        </h2>

        <button className="text-blue-600 font-semibold hover:underline">
          View All
        </button>
      </div>

      {complaints.length === 0 ? (
        <div className="text-center py-10 text-gray-500">
          No complaints found.
        </div>
      ) : (
        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>
              <tr className="border-b">
                <th className="text-left py-3">ID</th>
                <th className="text-left py-3">Category</th>
                <th className="text-left py-3">Date</th>
                <th className="text-left py-3">Priority</th>
                <th className="text-left py-3">Status</th>
                <th className="text-center py-3">Action</th>
              </tr>
            </thead>

            <tbody>

              {complaints.map((item) => (

                <tr
                  key={item._id}
                  className="border-b hover:bg-gray-50 transition"
                >

                  <td className="py-4">
                    {item.complaintId}
                  </td>

                  <td>
                    {item.category}
                  </td>

                  <td>
                    {new Date(
                      item.createdAt
                    ).toLocaleDateString()}
                  </td>

                  <td
                    className={getPriorityColor(
                      item.priority
                    )}
                  >
                    {item.priority}
                  </td>

                  <td>

                    <span
                      className={`px-3 py-1 rounded-full text-sm ${getStatusColor(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>

                  </td>

                  <td className="text-center">

                    <Link
                      to={`/complaint/${item._id}`}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <FaEye />
                    </Link>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>
      )}

    </div>
  );
};

export default RecentComplaints;