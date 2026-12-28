import { useEffect, useState } from "react";
import { getAssignedComplaints } from "../../api/officerApi";
import {useNavigate} from "react-router-dom";


const AssignedComplaints = () => {

  const [complaints, setComplaints] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadComplaints();
  }, []);

  const loadComplaints = async () => {

    try {

      const { data } = await getAssignedComplaints();

      setComplaints(data.complaints);

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <div className="p-8">

      <h1 className="text-3xl font-bold mb-8">

        Assigned Complaints

      </h1>

      <div className="overflow-x-auto">

        <table className="w-full bg-white shadow rounded-xl">

          <thead className="bg-blue-600 text-white">

            <tr>

              <th className="p-4">Complaint ID</th>

              <th>Citizen</th>

              <th>Category</th>

              <th>Status</th>

              <th>Priority</th>

            </tr>

          </thead>

          <tbody>

            {complaints.map((item) => (

              <tr
                key={item._id}
                onClick={() =>
                  navigate(`/officer/complaint/${item.complaintId}`)
                }
                className={`border-b cursor-pointer transition ${
                  item.isEmergency
                    ? "bg-red-50/70 hover:bg-red-100/70 border-l-4 border-l-red-600 font-medium"
                    : "hover:bg-gray-100"
                }`}
              >
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <span className="font-bold">{item.complaintId}</span>
                    {item.isEmergency && (
                      <span className="bg-red-600 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded-full animate-pulse shadow-sm">
                        🚨 EMERGENCY
                      </span>
                    )}
                  </div>
                </td>

                <td>
                  {item.citizen?.fullName || "Citizen"}
                </td>

                <td>
                  {item.category}
                </td>

                <td>
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${
                    item.status === "Resolved" ? "bg-green-100 text-green-700" :
                    item.status === "In Progress" ? "bg-blue-100 text-blue-700" :
                    item.status === "Assigned" ? "bg-yellow-100 text-yellow-700" : "bg-gray-100"
                  }`}>
                    {item.status}
                  </span>
                </td>

                <td>
                  {item.isEmergency ? (
                    <span className="bg-red-600 text-white font-bold text-xs px-2.5 py-1 rounded-full shadow-sm animate-pulse">
                      High (Emergency)
                    </span>
                  ) : (
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      item.priority === "High" ? "bg-red-100 text-red-700" :
                      item.priority === "Medium" ? "bg-amber-100 text-amber-700" : "bg-green-100 text-green-700"
                    }`}>
                      {item.priority}
                    </span>
                  )}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

};

export default AssignedComplaints;