import { Link } from "react-router-dom";
import {
  FaRoad,
  FaTrash,
  FaTint,
  FaLightbulb,
  FaWater,
  FaFaucet,
  FaArrowRight,
} from "react-icons/fa";

const Categories = () => {
  const categories = [
    {
      icon: <FaRoad size={45} />,
      title: "Road Damage",
      description: "Report potholes, damaged roads and broken pavements.",
    },
    {
      icon: <FaTrash size={45} />,
      title: "Garbage",
      description: "Report garbage collection and illegal dumping.",
    },
    {
      icon: <FaTint size={45} />,
      title: "Water Leakage",
      description: "Report leaking pipelines and water wastage.",
    },
    {
      icon: <FaLightbulb size={45} />,
      title: "Street Lights",
      description: "Report non-working or damaged street lights.",
    },
    {
      icon: <FaWater size={45} />,
      title: "Drainage",
      description: "Report drainage overflow and blocked drains.",
    },
    {
      icon: <FaFaucet size={45} />,
      title: "Water Supply",
      description: "Report drinking water supply issues.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          Complaint Categories
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Select any category to quickly lodge your grievance with intelligent AI routing.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">

          {categories.map((category, index) => (
            <Link
              to={`/submit-complaint?category=${encodeURIComponent(category.title)}`}
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300 block group border border-slate-100"
            >

              <div className="text-blue-700 group-hover:scale-110 transition duration-200">
                {category.icon}
              </div>

              <h3 className="text-2xl font-semibold mt-5 text-slate-800 group-hover:text-blue-600 transition">
                {category.title}
              </h3>

              <p className="text-gray-600 mt-4 text-sm leading-relaxed">
                {category.description}
              </p>

              <div className="mt-5 flex items-center gap-2 text-sm font-bold text-blue-600 group-hover:text-blue-800">
                <span>File in this Category</span>
                <FaArrowRight className="text-xs group-hover:translate-x-1 transition" />
              </div>

            </Link>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Categories;