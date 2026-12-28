import { FaMapMarkerAlt, FaMapMarkedAlt } from "react-icons/fa";

const ComplaintLocation = ({ complaint }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-8 mt-6">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">
        Complaint Location
      </h2>

      {/* Address */}
      <div className="bg-slate-50 rounded-xl p-6 flex items-start gap-4">
        <div className="bg-blue-100 p-4 rounded-full">
          <FaMapMarkerAlt className="text-blue-600 text-2xl" />
        </div>

        <div>
          <h3 className="font-semibold text-lg">Address</h3>

          <p className="text-gray-600 mt-2">
            {complaint?.location?.address || "Address not available"}
          </p>

          {complaint?.location?.latitude &&
            complaint?.location?.longitude && (
              <p className="text-gray-500 mt-2">
                Latitude : {complaint.location.latitude}
                <br />
                Longitude : {complaint.location.longitude}
              </p>
            )}
        </div>
      </div>

      {/* Google Map */}
      {complaint?.location?.latitude && complaint?.location?.longitude ? (
        <div className="mt-8 rounded-2xl overflow-hidden border">
          <iframe
            title="Complaint Location"
            width="100%"
            height="400"
            frameBorder="0"
            src={`https://maps.google.com/maps?q=${complaint.location.latitude},${complaint.location.longitude}&z=15&output=embed`}
            allowFullScreen
          />
        </div>
      ) : (
        <div className="mt-8 border-2 border-dashed border-blue-200 rounded-2xl h-80 bg-slate-50 flex flex-col items-center justify-center">
          <FaMapMarkedAlt className="text-6xl text-blue-500 mb-4" />
          <h3 className="text-xl font-semibold">
            Location Not Available
          </h3>
          <p className="text-gray-500 mt-2">
            No location information was submitted.
          </p>
        </div>
      )}
    </div>
  );
};

export default ComplaintLocation;