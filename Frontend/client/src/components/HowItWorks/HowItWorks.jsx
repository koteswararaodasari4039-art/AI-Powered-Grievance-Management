import {
  FaUserPlus,
  FaFileUpload,
  FaRobot,
  FaUserCheck,
  FaCheckCircle,
} from "react-icons/fa";

const steps = [
  {
    icon: <FaUserPlus size={40} />,
    title: "Register",
    description: "Create your account and log in securely.",
  },
  {
    icon: <FaFileUpload size={40} />,
    title: "Submit Complaint",
    description: "Upload images, videos, and describe the issue.",
  },
  {
    icon: <FaRobot size={40} />,
    title: "AI Analysis",
    description: "AI identifies the category and priority automatically.",
  },
  {
    icon: <FaUserCheck size={40} />,
    title: "Officer Assigned",
    description: "Complaint is forwarded to the responsible department.",
  },
  {
    icon: <FaCheckCircle size={40} />,
    title: "Issue Resolved",
    description: "Officer updates the complaint after resolving it.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          How It Works
        </h2>

        <p className="text-center text-gray-600 mt-4">
          A simple and transparent complaint resolution process.
        </p>

        <div className="grid md:grid-cols-5 gap-8 mt-14">

          {steps.map((step, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300"
            >
              <div className="flex justify-center text-blue-700">
                {step.icon}
              </div>

              <h3 className="text-xl font-semibold mt-4">
                {step.title}
              </h3>

              <p className="text-gray-600 mt-3 text-sm">
                {step.description}
              </p>

              <div className="mt-4 w-10 h-10 bg-blue-700 text-white rounded-full flex items-center justify-center mx-auto font-bold">
                {index + 1}
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default HowItWorks;