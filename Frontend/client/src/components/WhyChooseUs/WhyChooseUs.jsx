import {
  FaRobot,
  FaClock,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaBell,
  FaChartPie,
} from "react-icons/fa";

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: <FaRobot size={40} />,
      title: "AI Smart Analysis",
      description:
        "Automatically identifies complaint category and assigns the correct department.",
    },
    {
      icon: <FaClock size={40} />,
      title: "Quick Resolution",
      description:
        "Complaints are prioritized based on urgency for faster action.",
    },
    {
      icon: <FaMapMarkerAlt size={40} />,
      title: "Live GPS Tracking",
      description:
        "Capture the exact location of the reported issue.",
    },
    {
      icon: <FaShieldAlt size={40} />,
      title: "Secure Platform",
      description:
        "User information and complaints are securely stored and protected.",
    },
    {
      icon: <FaBell size={40} />,
      title: "Instant Notifications",
      description:
        "Receive updates whenever your complaint status changes.",
    },
    {
      icon: <FaChartPie size={40} />,
      title: "Transparent Reports",
      description:
        "Government officials can monitor complaint analytics in real time.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-blue-700">
            Why Choose Our Platform?
          </h2>

          <p className="text-gray-600 mt-4">
            Smart technology that makes public grievance resolution faster,
            transparent, and more efficient.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">

          {reasons.map((item, index) => (

            <div
              key={index}
              className="group bg-blue-50 p-8 rounded-xl hover:bg-blue-700 hover:text-white transition-all duration-300 shadow-lg"
            >

              <div className="text-blue-700 group-hover:text-white">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mt-5">
                {item.title}
              </h3>

              <p className="mt-4 text-gray-600 group-hover:text-white">
                {item.description}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;