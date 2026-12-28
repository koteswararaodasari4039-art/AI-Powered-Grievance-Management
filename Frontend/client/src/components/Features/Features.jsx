import {
  FaRobot,
  FaMapMarkedAlt,
  FaCamera,
  FaChartLine,
} from "react-icons/fa";

const Features = () => {
  const features = [
    {
      icon: <FaRobot size={45} />,
      title: "AI Complaint Detection",
      description:
        "Automatically identifies complaint category using Artificial Intelligence.",
    },
    {
      icon: <FaMapMarkedAlt size={45} />,
      title: "Live GPS Tracking",
      description:
        "Capture the exact location of the reported issue using GPS.",
    },
    {
      icon: <FaCamera size={45} />,
      title: "Image Upload",
      description:
        "Upload photos of roads, garbage, drainage, and water leakage.",
    },
    {
      icon: <FaChartLine size={45} />,
      title: "Real-Time Status",
      description:
        "Track complaint progress from submission to resolution.",
    },
  ];

  return (
    <section className="py-20 bg-gray-100">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          Why Choose Our Platform?
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Smart AI-powered solutions for faster and more transparent grievance resolution.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">

          {features.map((feature, index) => (

            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300 text-center"
            >

              <div className="text-blue-700 flex justify-center">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-semibold mt-6">
                {feature.title}
              </h3>

              <p className="text-gray-600 mt-4">
                {feature.description}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Features;