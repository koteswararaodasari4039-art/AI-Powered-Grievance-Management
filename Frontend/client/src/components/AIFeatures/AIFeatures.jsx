import {
  FaRobot,
  FaBrain,
  FaImage,
  FaMicrophone,
  FaSearch,
  FaMapMarkedAlt,
} from "react-icons/fa";

const AIFeatures = () => {
  const aiFeatures = [
    {
      icon: <FaRobot size={40} />,
      title: "AI Complaint Classification",
      description:
        "Automatically classifies complaints into the correct government department.",
    },
    {
      icon: <FaBrain size={40} />,
      title: "Priority Prediction",
      description:
        "AI predicts complaint priority based on severity and urgency.",
    },
    {
      icon: <FaImage size={40} />,
      title: "Image Analysis",
      description:
        "Analyze uploaded images to detect potholes, garbage, drainage issues, and more.",
    },
    {
      icon: <FaMicrophone size={40} />,
      title: "Voice Complaint",
      description:
        "Citizens can submit complaints using voice instead of typing.",
    },
    {
      icon: <FaSearch size={40} />,
      title: "Duplicate Detection",
      description:
        "Detects duplicate complaints in the same location to reduce redundancy.",
    },
    {
      icon: <FaMapMarkedAlt size={40} />,
      title: "Smart Location Detection",
      description:
        "Uses GPS to automatically capture the complaint location.",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-blue-700 to-indigo-800 text-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold">
            AI-Powered Features
          </h2>

          <p className="mt-4 text-blue-100">
            Intelligent technologies that make grievance resolution faster,
            smarter, and more accurate.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">

          {aiFeatures.map((feature, index) => (
            <div
              key={index}
              className="bg-white text-blue-700 rounded-xl p-8 shadow-lg hover:scale-105 transition duration-300"
            >
              <div className="flex justify-center">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold text-center mt-5">
                {feature.title}
              </h3>

              <p className="text-center text-gray-600 mt-4">
                {feature.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default AIFeatures;