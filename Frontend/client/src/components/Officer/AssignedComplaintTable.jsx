import { Link } from "react-router-dom";
import { FaEye } from "react-icons/fa";

const complaints = [
  {
    id: "CMP-1001",
    category: "Road Damage",
    citizen: "Rahul Kumar",
    priority: "High",
    status: "Pending",
  },
  {
    id: "CMP-1002",
    category: "Garbage",
    citizen: "Priya Sharma",
    priority: "Medium",
    status: "In Progress",
  },
  {
    id: "CMP-1003",
    category: "Water Leakage",
    citizen: "Arun Kumar",
    priority: "Low",
    status: "Assigned",
  },
  {
    id: "CMP-1004",
    category: "Street Light",
    citizen: "Sneha Reddy",
    priority: "High",
    status: "Pending",
  },
];

const priorityColor = (priority) => {
  switch (priority) {
    case "High":
      return "bg-red-100 text-red-600";
    case "Medium":
      return "bg-yellow-100 text-yellow-600";
    case "Low":
      return "bg-green-100 text-green-600";
    default:
      return "bg-gray-100 text-gray-600";
  }
};

const statusColor = (status) => {
  switch (status) {
    case "Pending":
      return "bg-red-100 text-red-600";
    case "In Progress":
      return "bg-blue-100 text-blue-600";
    case "Assigned":
      return "bg-purple-100 text-purple-600";
    case "Resolved":
      return "bg-green-100 text-green-600";
    default:
      return "bg-gray-100 text-gray-600";
  }
};

const AssignedComplaintsTable = () => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">
          Assigned Complaints
        </h2>

        <Link
          to="/officer/complaints"
          className="text-blue-600 font-semibold hover:underline"
        >
          View All
        </Link>
      </div>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b text-left">

              <th className="py-3">Complaint ID</th>

              <th>Category</th>

              <th>Citizen</th>

              <th>Priority</th>

              <th>Status</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {complaints.map((item) => (

              <tr
                key={item.id}
                className="border-b hover:bg-slate-50"
              >

                <td className="py-4 font-semibold">
                  {item.id}
                </td>

                <td>{item.category}</td>

                <td>{item.citizen}</td>

                <td>

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${priorityColor(item.priority)}`}
                  >
                    {item.priority}
                  </span>

                </td>

                <td>

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${statusColor(item.status)}`}
                  >
                    {item.status}
                  </span>

                </td>

                <td>

                  <Link
                    to={`/officer/complaints/${item.id}`}
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                  >
                    <FaEye />

                    View

                  </Link>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default AssignedComplaintsTable;