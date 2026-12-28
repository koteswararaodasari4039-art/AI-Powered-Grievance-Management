import { useEffect, useState } from "react";
import ComplaintCard from "../../components/Complaint/ComplaintCard";
import { getMyComplaints } from "../../api/complaintApi";

const ComplaintHistory = () => {
  const [complaints, setComplaints] = useState([]);
  const [filteredComplaints, setFilteredComplaints] = useState([]);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All Status");
  const [category, setCategory] = useState("All Categories");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const { data } = await getMyComplaints();

      setComplaints(data.complaints);
      setFilteredComplaints(data.complaints);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let temp = [...complaints];

    if (search !== "") {
      temp = temp.filter(
        (item) =>
          item.title.toLowerCase().includes(search.toLowerCase()) ||
          item.complaintId.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (status !== "All Status") {
      temp = temp.filter((item) => item.status === status);
    }

    if (category !== "All Categories") {
      temp = temp.filter((item) => item.category === category);
    }

    temp.sort((a, b) => {
      if (Boolean(a.isEmergency) === Boolean(b.isEmergency)) {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      return a.isEmergency ? -1 : 1;
    });

    setFilteredComplaints(temp);
  }, [search, status, category, complaints]);

  if (loading) {
    return (
      <div className="text-center text-2xl mt-20">
        Loading complaints...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">

      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold">
            My Complaints
          </h1>

          <p className="text-gray-500 mt-2">
            View and manage all your submitted complaints.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6 mb-8">

        <div className="grid md:grid-cols-3 gap-4">

          <input
            type="text"
            placeholder="Search Complaint..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-xl p-3"
          />

          <select
            className="border rounded-xl p-3"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>All Status</option>
            <option>Pending</option>
            <option>Assigned</option>
            <option>In Progress</option>
            <option>Resolved</option>
            <option>Rejected</option>
          </select>

          <select
            className="border rounded-xl p-3"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>All Categories</option>

            {[...new Set(complaints.map((item) => item.category))].map(
              (cat) => (
                <option key={cat}>{cat}</option>
              )
            )}
          </select>

        </div>

      </div>

      <div className="space-y-6">

        {filteredComplaints.length === 0 ? (
          <div className="bg-white rounded-xl p-10 text-center text-gray-500">
            No complaints found.
          </div>
        ) : (
          filteredComplaints.map((complaint) => (
            <ComplaintCard
              key={complaint._id}
              id={complaint._id}
              complaintId={complaint.complaintId}
              title={complaint.title}
              category={complaint.category}
              status={complaint.status}
              priority={complaint.priority}
              isEmergency={complaint.isEmergency}
              emergencyReason={complaint.emergencyReason || complaint.aiPrediction?.urgencyReason}
              location={complaint.location?.address}
              date={new Date(complaint.createdAt).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            />
          ))
        )}

      </div>

    </div>
  );
};

export default ComplaintHistory;