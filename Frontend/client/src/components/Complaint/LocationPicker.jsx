import { FaMapMarkerAlt, FaLocationArrow } from "react-icons/fa";

const LocationPicker = ({ complaintData, setComplaintData }) => {
  const detectLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setComplaintData({
          ...complaintData,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });

        alert("Current location detected successfully.");
      },
      () => {
        alert("Unable to get your current location.");
      }
    );
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800">
        Complaint Location
      </h2>

      <p className="text-gray-500 mt-2 mb-8">
        Tell us where this issue is located.
      </p>

      {/* Detect Location */}

      <button
        onClick={detectLocation}
        type="button"
        className="flex items-center gap-3 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
      >
        <FaLocationArrow />
        Detect Current Location
      </button>

      {/* Address */}

      <div className="mt-8">
        <label className="block font-semibold mb-2">
          Address *
        </label>

        <textarea
          rows={3}
          placeholder="Enter complete address..."
          value={complaintData.address}
          onChange={(e) =>
            setComplaintData({
              ...complaintData,
              address: e.target.value,
            })
          }
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />
      </div>

      {/* City + Pincode */}

      <div className="grid md:grid-cols-2 gap-6 mt-6">
        <div>
          <label className="block font-semibold mb-2">
            City
          </label>

          <input
            type="text"
            placeholder="City"
            value={complaintData.city || ""}
            onChange={(e) =>
              setComplaintData({
                ...complaintData,
                city: e.target.value,
              })
            }
            className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">
            Pincode
          </label>

          <input
            type="text"
            placeholder="Pincode"
            value={complaintData.pincode || ""}
            onChange={(e) =>
              setComplaintData({
                ...complaintData,
                pincode: e.target.value,
              })
            }
            className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Coordinates */}

      {complaintData.latitude && complaintData.longitude && (
        <div className="mt-6 bg-green-50 border border-green-300 rounded-xl p-4">
          <h3 className="font-semibold text-green-700">
            Current Coordinates
          </h3>

          <p className="text-gray-700">
            Latitude: {complaintData.latitude}
          </p>

          <p className="text-gray-700">
            Longitude: {complaintData.longitude}
          </p>
        </div>
      )}

      {/* Map Placeholder */}

      <div className="mt-10 border-2 border-dashed rounded-2xl h-72 flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <FaMapMarkerAlt className="text-6xl text-blue-500 mx-auto mb-4" />

          <h3 className="text-xl font-semibold">
            Interactive Map
          </h3>

          <p className="text-gray-500 mt-2">
            Google Maps / Leaflet Map will be integrated here.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LocationPicker;