import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

const ComplaintHeader = ({ complaint }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-8">

      <Link
        to="/complaint-history"
        className="flex items-center gap-2 text-blue-600 mb-6"
      >
        <FaArrowLeft />

        Back to My Complaints

      </Link>

      <div className="flex justify-between items-start">

        <div>

          <h1 className="text-3xl font-bold">

           {complaint.title}

          </h1>

          <p className="text-gray-500 mt-2">

            {complaint.complaintId}

          </p>

          <p className="text-gray-500">

            {new Date(complaint.createdAt).toLocaleDateString()}

          </p>

        </div>

        <div className="text-right">

          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full">

            {complaint.status}

          </span>

          <br />

          <span className="inline-block mt-4 bg-red-100 text-red-700 px-4 py-2 rounded-full">

            {complaint.priority}

          </span>

        </div>

      </div>

    </div>
  );
};

export default ComplaintHeader;