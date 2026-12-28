import { FaVideo } from "react-icons/fa";

const UploadVideo = ({ complaintData, setComplaintData }) => {
  const handleVideoChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setComplaintData({
      ...complaintData,
      video: file,
    });
  };

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold text-slate-800">
        Upload Video (Optional)
      </h2>

      <p className="text-gray-500 mt-2 mb-8">
        Upload a short video if it helps explain the issue.
      </p>

      <label
        htmlFor="videoUpload"
        className="border-2 border-dashed border-green-400 rounded-2xl p-10 flex flex-col items-center justify-center cursor-pointer hover:bg-green-50 transition"
      >
        <FaVideo className="text-6xl text-green-600 mb-4" />

        <h3 className="text-xl font-semibold">
          Click to Upload Video
        </h3>

        <p className="text-gray-500 mt-2">
          MP4, MOV, AVI
        </p>
      </label>

      <input
        id="videoUpload"
        type="file"
        accept="video/*"
        className="hidden"
        onChange={handleVideoChange}
      />

      {complaintData.video && (
        <div className="mt-6 bg-green-50 border border-green-300 rounded-xl p-4">
          <h4 className="font-semibold text-green-700">
            Selected Video
          </h4>

          <p className="text-gray-700 mt-2">
            {complaintData.video.name}
          </p>

          <p className="text-sm text-gray-500">
            {(complaintData.video.size / 1024 / 1024).toFixed(2)} MB
          </p>
        </div>
      )}
    </div>
  );
};

export default UploadVideo;