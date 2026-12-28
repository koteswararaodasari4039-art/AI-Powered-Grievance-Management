import {
  FaUsers,
  FaClipboardCheck,
  FaBuilding,
  FaSmile,
} from "react-icons/fa";

const Stats = () => {
  const stats = [
    {
      icon: <FaUsers size={45} />,
      number: "50,000+",
      title: "Citizens",
    },
    {
      icon: <FaClipboardCheck size={45} />,
      number: "12,500+",
      title: "Complaints Resolved",
    },
    {
      icon: <FaBuilding size={45} />,
      number: "100+",
      title: "Government Departments",
    },
    {
      icon: <FaSmile size={45} />,
      number: "98%",
      title: "Citizen Satisfaction",
    },
  ];

  return (
    <section className="bg-blue-700 py-20 text-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          Our Impact
        </h2>

        <p className="text-center mt-4 text-blue-100">
          Building transparent governance through technology.
        </p>

        <div className="grid md:grid-cols-4 gap-8 mt-14">

          {stats.map((item, index) => (

            <div
              key={index}
              className="bg-white text-blue-700 rounded-xl p-8 text-center shadow-lg hover:scale-105 transition duration-300"
            >

              <div className="flex justify-center">
                {item.icon}
              </div>

              <h3 className="text-4xl font-bold mt-6">
                {item.number}
              </h3>

              <p className="mt-3 font-medium">
                {item.title}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Stats;