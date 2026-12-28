import { FaCloudUploadAlt } from "react-icons/fa";
import { useEffect, useState } from "react";

const UploadImages = ({ complaintData, setComplaintData }) => {
  const [previews, setPreviews] = useState([]);

  useEffect(() => {
    if (!complaintData.images || complaintData.images.length === 0) {
      setPreviews([]);
      return;
    }

    const imageUrls = complaintData.images.map((file) =>
      URL.createObjectURL(file)
    );

    setPreviews(imageUrls);

    return () => {
      imageUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [complaintData.images]);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    if (files.length > 5) {
      alert("Maximum 5 images allowed.");
      return;
    }

    setComplaintData({
      ...complaintData,
      images: files,
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800">
        Upload Images
      </h2>

      <p className="text-gray-500 mt-2 mb-8">
        Upload clear images of the issue (Maximum 5).
      </p>

      <label
        htmlFor="imageUpload"
        className="border-2 border-dashed border-blue-400 rounded-2xl p-10 flex flex-col items-center justify-center cursor-pointer hover:bg-blue-50 transition"
      >
        <FaCloudUploadAlt className="text-6xl text-blue-600 mb-4" />

        <h3 className="text-xl font-semibold">
          Click to Upload Images
        </h3>

        <p className="text-gray-500 mt-2">
          JPG, JPEG, PNG
        </p>
      </label>

      <input
        id="imageUpload"
        type="file"
        multiple
        accept="image/*"
        className="hidden"
        onChange={handleImageChange}
      />

      <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-4">
        {previews.length === 0 ? (
          <p className="text-gray-500">
            No images selected.
          </p>
        ) : (
          previews.map((image, index) => (
            <div
              key={index}
              className="border rounded-xl overflow-hidden"
            >
              <img
                src={image}
                alt={`Preview ${index + 1}`}
                className="h-28 w-full object-cover"
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default UploadImages;