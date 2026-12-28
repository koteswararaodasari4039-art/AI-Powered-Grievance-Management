import { Link } from "react-router-dom";
import {
  FaRobot,
  FaShieldAlt,
  FaMapMarkerAlt,
  FaBolt,
  FaCheckCircle,
  FaUsers,
  FaClock,
  FaBuilding,
  FaChartLine,
  FaArrowRight,
  FaHandsHelping,
} from "react-icons/fa";

const About = () => {
  const pillars = [
    {
      icon: <FaRobot className="text-3xl text-blue-600" />,
      title: "AI-Powered Triage & Hazard Detection",
      description:
        "Leveraging Google Gemini models to automatically categorize complaints, estimate severity, and detect life-threatening hazards like live wire breakdowns and gas leaks in real time.",
    },
    {
      icon: <FaBolt className="text-3xl text-amber-500" />,
      title: "Instant Emergency Escalation",
      description:
        "Critical public safety hazards bypass standard queues and automatically move to the very top of officer and admin priority dashboards for immediate dispatch.",
    },
    {
      icon: <FaMapMarkerAlt className="text-3xl text-emerald-500" />,
      title: "Geotagged & Media Verification",
      description:
        "GPS coordinates and photo/video evidence guarantee authenticity, preventing duplicate submissions and pinpointing exact civic repair locations for municipal field teams.",
    },
    {
      icon: <FaShieldAlt className="text-3xl text-indigo-600" />,
      title: "Transparent SLA Governance",
      description:
        "Enforcing strict Service Level Agreements (SLAs). Every grievance is tracked with real-time status updates from initial lodging to verified visual resolution.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "File with AI Assistance",
      description:
        "Submit your issue in seconds. Our conversational AI assistant and smart triage classify the department and assess priority automatically.",
    },
    {
      number: "02",
      title: "Emergency Hazard Check",
      description:
        "Dangerous situations such as hanging electrical cables or open manholes trigger urgent red flags and immediate notification alerts.",
    },
    {
      number: "03",
      title: "Direct Officer Dispatch",
      description:
        "The grievance is assigned to the designated zonal officer with strict resolution timelines and GPS-guided navigation.",
    },
    {
      number: "04",
      title: "Verified Resolution",
      description:
        "Officers upload post-repair visual evidence, and citizens can review, rate the redressal, or escalate if unresolved.",
    },
  ];

  const stats = [
    { label: "Grievances Resolved", value: "12,450+" },
    { label: "Avg Emergency Response", value: "< 2 Hours" },
    { label: "Citizen Satisfaction", value: "98.2%" },
    { label: "Participating Departments", value: "45+" },
  ];

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 text-white py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.15),transparent_50%)] pointer-events-none" />
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <span className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs sm:text-sm font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full mb-6">
            🇮🇳 Smart Governance Initiative
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Empowering Citizens Through <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-200">
              Transparent, AI-Driven Governance
            </span>
          </h1>
          <p className="mt-6 text-blue-100 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            The Public Grievance Redressal System bridges the communication divide between citizens and municipal authorities. 
            By uniting artificial intelligence, automated hazard prioritization, and GPS geotagging, we turn citizen feedback into rapid civic action.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/login"
              className="bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-bold px-8 py-3.5 rounded-xl shadow-lg transition duration-200 hover:scale-105 active:scale-95 inline-flex items-center gap-2"
            >
              Raise a Grievance <FaArrowRight className="text-sm" />
            </Link>
            <Link
              to="/login"
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-8 py-3.5 rounded-xl transition duration-200 backdrop-blur-sm"
            >
              Track Existing Complaint
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Counter Bar */}
      <section className="max-w-6xl mx-auto px-6 -mt-10 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((item, index) => (
            <div key={index} className="p-2">
              <h3 className="text-3xl lg:text-4xl font-black text-blue-600">{item.value}</h3>
              <p className="text-slate-500 text-sm font-medium mt-1">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-blue-600 font-bold uppercase tracking-wider text-xs">Our Purpose</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 leading-tight">
              A responsive government at the fingertips of every citizen
            </h2>
            <p className="text-slate-600 mt-5 leading-relaxed">
              Civic problems like potholes, overflowing drains, broken streetlights, and hazardous live wires shouldn't require endless bureaucratic paperwork. Our mission is to democratize civic accountability with effortless digital access.
            </p>
            <p className="text-slate-600 mt-4 leading-relaxed">
              Every complaint filed receives an authenticated tracking ticket, automated department routing, and an SLA clock. When hazards threaten lives, our ML models bump them to the absolute forefront of emergency response teams.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3">
                <FaCheckCircle className="text-emerald-500 text-xl mt-0.5 shrink-0" />
                <p className="text-slate-700 text-sm font-medium">
                  <strong>Zero Lost Complaints:</strong> Immutable MongoDB records with automatic citizen SMS & in-app alerts.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <FaCheckCircle className="text-emerald-500 text-xl mt-0.5 shrink-0" />
                <p className="text-slate-700 text-sm font-medium">
                  <strong>Department Accountability:</strong> Performance analytics comparing resolution rates across municipal divisions.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <FaCheckCircle className="text-emerald-500 text-xl mt-0.5 shrink-0" />
                <p className="text-slate-700 text-sm font-medium">
                  <strong>Citizen AI Assistant:</strong> Built-in Gemini 2.5/3.6 Flash guidance to draft clear complaints and understand municipal bylaws.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
              <FaHandsHelping className="text-5xl text-yellow-400 mb-6" />
              <h3 className="text-2xl font-bold mb-4">Civic Partnership & Trust</h3>
              <p className="text-blue-100 text-sm leading-relaxed mb-6">
                "Effective governance is a two-way street. When citizens take ownership of their neighborhoods and authorities respond with speed and empathy, urban spaces thrive."
              </p>
              <div className="border-t border-white/20 pt-4 flex items-center justify-between text-xs text-blue-200">
                <span>Smart Cities Mission</span>
                <span className="font-semibold text-white">Public Redressal Division</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technological Pillars */}
      <section className="bg-slate-100 py-20 px-6 border-y border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-blue-600 font-bold uppercase tracking-wider text-xs">Innovation</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              Technology That Drives Rapid Redressal
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base">
              Combining modern AI reasoning with field-proven municipal workflows.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-7 shadow-sm border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="p-3 bg-slate-50 rounded-xl w-fit mb-5">
                    {pillar.icon}
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">{pillar.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{pillar.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Resolution Workflow */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-blue-600 font-bold uppercase tracking-wider text-xs">Workflow</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            How a Complaint Becomes a Solution
          </h2>
          <p className="text-slate-600 mt-3 text-sm sm:text-base">
            From submission to resolution verification, every step is trackable.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 relative group hover:border-blue-500 transition"
            >
              <span className="text-4xl font-black text-slate-200 group-hover:text-blue-600 transition block mb-4">
                {step.number}
              </span>
              <h3 className="text-lg font-bold text-slate-800 mb-2">{step.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-900 rounded-3xl p-10 md:p-14 text-white text-center shadow-xl relative overflow-hidden">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Notice a civic issue in your neighborhood?
          </h2>
          <p className="text-blue-100 max-w-2xl mx-auto mb-8 text-base md:text-lg">
            Don't wait. Report potholes, power wire breakdowns, garbage dumping, or sewage leaks today. Our automated AI triage ensures it reaches the right officer immediately.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/login"
              className="bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-lg transition duration-200 hover:scale-105"
            >
              Submit Complaint Now
            </Link>
            <Link
              to="/contact"
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-8 py-4 rounded-xl transition duration-200"
            >
              Contact Support Helpline
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;