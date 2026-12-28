import { useEffect, useState } from "react";

import {
  FaClipboardList,
  FaClock,
  FaSpinner,
  FaCheckCircle,
} from "react-icons/fa";

import { getMyComplaints } from "../../services/profileService";

const ComplaintStats = () => {

  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    progress: 0,
    resolved: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {

    try {

      const res = await getMyComplaints();

      const complaints = res.data.complaints;

      setStats({
        total: complaints.length,

        pending: complaints.filter(
          c => c.status === "Pending"
        ).length,

        progress: complaints.filter(
          c => c.status === "In Progress"
        ).length,

        resolved: complaints.filter(
          c => c.status === "Resolved"
        ).length,
      });

    } catch (err) {
      console.log(err);
    }

  };

  const data = [
    {
      title: "Total Complaints",
      value: stats.total,
      icon: <FaClipboardList />,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Pending",
      value: stats.pending,
      icon: <FaClock />,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "In Progress",
      value: stats.progress,
      icon: <FaSpinner />,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Resolved",
      value: stats.resolved,
      icon: <FaCheckCircle />,
      color: "bg-green-100 text-green-600",
    },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-md p-8 mt-6">

      <h2 className="text-2xl font-bold mb-8">
        Complaint Activity
      </h2>

      <div className="grid md:grid-cols-4 gap-6">

        {data.map((item, index) => (

          <div
            key={index}
            className="border rounded-2xl p-6 hover:shadow-lg transition"
          >

            <div
              className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl ${item.color}`}
            >
              {item.icon}
            </div>

            <h3 className="text-3xl font-bold mt-5">
              {item.value}
            </h3>

            <p className="text-gray-500 mt-2">
              {item.title}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
};

export default ComplaintStats;