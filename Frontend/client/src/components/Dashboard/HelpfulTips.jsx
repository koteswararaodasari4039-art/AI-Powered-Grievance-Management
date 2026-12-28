import { FaLightbulb, FaCamera, FaPhoneAlt, FaRobot } from "react-icons/fa";

const tips = [
  {
    icon: <FaCamera className="text-blue-600 text-lg" />,
    title: "Capture Clear Photos",
    desc: "Close-up and wide-angle pictures help field officers inspect and locate issues faster.",
  },
  {
    icon: <FaRobot className="text-indigo-600 text-lg" />,
    title: "Consult Gemini Assistant",
    desc: "Unsure which department to contact? Ask the AI Grievance Assistant for instant guidance.",
  },
  {
    icon: <FaLightbulb className="text-amber-600 text-lg" />,
    title: "Precise Landmarks",
    desc: "Mention nearby landmarks or street numbers to accelerate on-site municipal dispatch.",
  },
  {
    icon: <FaPhoneAlt className="text-emerald-600 text-lg" />,
    title: "Emergency Helplines",
    desc: "National Emergency: 112 | Electricity: 1912 | Water Board: 1916 | Women Helpline: 1091",
  },
];

const HelpfulTips = () => {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 border border-slate-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-amber-100 p-3 rounded-2xl text-amber-600">
          <FaLightbulb className="text-xl" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Civic Redressal Tips
          </h2>
          <p className="text-xs text-slate-400">
            Best practices for faster resolution
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {tips.map((item, index) => (
          <div
            key={index}
            className="flex items-start gap-4 p-3 rounded-2xl hover:bg-slate-50 transition border border-transparent hover:border-slate-100"
          >
            <div className="p-2.5 rounded-xl bg-slate-100 shrink-0">
              {item.icon}
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-800">
                {item.title}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HelpfulTips;

