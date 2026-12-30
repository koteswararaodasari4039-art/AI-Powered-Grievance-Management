import {
  FaImage,
  FaVideo,
  FaDownload,
  FaExpand,
} from "react-icons/fa";

const EvidenceGallery = ({ complaint }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-8 mt-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Uploaded Evidence
          </h2>

          <p className="text-gray-500 mt-1">
            Photos and videos submitted with the complaint.
          </p>
        </div>
      </div>

      {/* Images */}

      <h3 className="text-lg font-semibold mb-4">Images</h3>

      {complaint.images && complaint.images.length > 0 ? (
        <div className="grid md:grid-cols-3 gap-6">
          {complaint.images.map((img, index) => (
            <div
              key={index}
              className="border rounded-2xl overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={`https://ai-powered-grievance-management.onrender.com/${img}`}
                alt={`Evidence ${index + 1}`}
                className="h-56 w-full object-cover"
              />

              <div className="p-4 flex justify-between">
                <a
                  href={`https://ai-powered-grievance-management.onrender.com/${img}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-blue-600"
                >
                  <FaExpand />
                  View
                </a>

                <a
                  href={`https://ai-powered-grievance-management.onrender.com/${img}`}
                  download
                  className="flex items-center gap-2 text-green-600"
                >
                  <FaDownload />
                  Download
                </a>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="border rounded-2xl p-8 bg-slate-50 text-center">
          <FaImage className="text-6xl text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">
            No Images Uploaded
          </p>
        </div>
      )}

      {/* Videos */}

      <h3 className="text-lg font-semibold mt-10 mb-4">
        Videos
      </h3>

      {complaint.videos && complaint.videos.length > 0 ? (
        <div className="space-y-6">
          {complaint.videos.map((video, index) => (
            <video
              key={index}
              controls
              className="w-full rounded-xl border"
            >
              <source
                src={`https://ai-powered-grievance-management.onrender.com/${video}`}
              />
            </video>
          ))}
        </div>
      ) : (
        <div className="border rounded-2xl p-8 flex flex-col items-center justify-center bg-slate-50">
          <FaVideo className="text-6xl text-gray-400 mb-4" />

          <p className="text-gray-500">
            No Videos Uploaded
          </p>
        </div>
      )}
    </div>
  );
};

export default EvidenceGallery;