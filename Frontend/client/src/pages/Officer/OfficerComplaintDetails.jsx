import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  getComplaintDetails,
  updateComplaint,
  uploadResolution,
} from "../../api/officerApi";

const OfficerComplaintDetails = () => {
  const { complaintId } = useParams();

  const [complaint, setComplaint] = useState(null);
  const [status, setStatus] = useState("");
  const [remarks, setRemarks] = useState("");
  const [images, setImages] = useState([]);

  useEffect(() => {
    loadComplaint();
  }, []);

  const loadComplaint = async () => {
    try {
      const { data } = await getComplaintDetails(complaintId);

      setComplaint(data.complaint);
      setStatus(data.complaint.status);
      setRemarks(data.complaint.officerRemarks || "");
    } catch (err) {
      console.log(err);
    }
  };

  const handleUpdate = async () => {
    try {
      await updateComplaint(complaint.complaintId, {
        status,
        officerRemarks: remarks,
      });

      alert("Complaint Updated Successfully");
      loadComplaint();
    } catch (err) {
      console.log(err);
      alert("Failed to update complaint");
    }
  };

  const handleImageUpload = async () => {
    try {
      if (images.length === 0) {
        alert("Please select images first");
        return;
      }

      const formData = new FormData();

      for (let i = 0; i < images.length; i++) {
        formData.append("files", images[i]);
      }

      await uploadResolution(complaint.complaintId, formData);

      alert("Images Uploaded Successfully");

      loadComplaint();
    } catch (err) {
      console.log(err);
      alert("Image Upload Failed");
    }
  };

  if (!complaint) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h2 className="text-2xl font-bold">Loading...</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-3xl font-bold mb-8">
        Complaint Details
      </h1>

      {/* Complaint Details */}

      <div className="bg-white rounded-xl shadow p-6 space-y-4">

        <p><strong>Complaint ID:</strong> {complaint.complaintId}</p>

        <p><strong>Citizen:</strong> {complaint.citizen?.fullName}</p>

        <p><strong>Email:</strong> {complaint.citizen?.email}</p>

        <p><strong>Phone:</strong> {complaint.citizen?.phone}</p>

        <p><strong>Category:</strong> {complaint.category}</p>

        <p><strong>Title:</strong> {complaint.title}</p>

        <p><strong>Description:</strong> {complaint.description}</p>

        <p><strong>Status:</strong> {complaint.status}</p>

        <p><strong>Priority:</strong> {complaint.priority}</p>

        <p><strong>Department:</strong> {complaint.department}</p>

      </div>

      {/* Update Complaint */}

      <div className="bg-white rounded-xl shadow mt-8 p-6">

        <h2 className="text-2xl font-bold mb-6">
          Update Complaint
        </h2>

        <div className="mb-5">
          <label className="font-semibold block mb-2">
            Status
          </label>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border rounded-lg w-full p-3"
          >
            <option value="Pending">Pending</option>
            <option value="Assigned">Assigned</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="mb-5">
          <label className="font-semibold block mb-2">
            Officer Remarks
          </label>

          <textarea
            rows="5"
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            className="border rounded-lg w-full p-3"
          />
        </div>

        <div className="mb-5">
          <label className="font-semibold block mb-2">
            Resolution Images
          </label>

          <input
            type="file"
            multiple
            onChange={(e) => setImages(e.target.files)}
            className="border rounded-lg w-full p-3"
          />
        </div>

        <div className="flex gap-4">
          <button
            onClick={handleUpdate}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"
          >
            Save Changes
          </button>

          <button
            onClick={handleImageUpload}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg"
          >
            Upload Images
          </button>
        </div>

      </div>

      {/* Uploaded Images */}

      {complaint.resolutionImages &&
        complaint.resolutionImages.length > 0 && (

        <div className="bg-white rounded-xl shadow mt-8 p-6">

          <h2 className="text-2xl font-bold mb-6">
            Resolution Images
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {complaint.resolutionImages.map((img, index) => (

              <img
                key={index}
                src={`http://localhost:5000/${img}`}
                alt={`Resolution ${index + 1}`}
                className="rounded-lg h-64 w-full object-cover border"
              />

            ))}

          </div>

        </div>

      )}

    </div>
  );
};

export default OfficerComplaintDetails;