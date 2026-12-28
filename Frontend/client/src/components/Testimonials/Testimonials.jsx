import { FaStar } from "react-icons/fa";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Ramesh Kumar",
      role: "Citizen",
      feedback:
        "The AI system identified my road damage complaint and it was resolved within 3 days.",
    },
    {
      name: "Priya Sharma",
      role: "Citizen",
      feedback:
        "Tracking the complaint status in real time gave me confidence that my issue was being handled.",
    },
    {
      name: "Municipal Officer",
      role: "Officer",
      feedback:
        "AI categorization reduced manual work and helped us respond to complaints much faster.",
    },
  ];

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          What People Say
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Feedback from citizens and government officers.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-14">

          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition duration-300"
            >

              <div className="flex text-yellow-500 mb-4">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              <p className="text-gray-600 italic">
                "{item.feedback}"
              </p>

              <h3 className="text-xl font-bold mt-6">
                {item.name}
              </h3>

              <p className="text-blue-700">
                {item.role}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Testimonials;